import { useAudioPlayer } from "expo-audio";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CameraScreen from "@/components/CameraScreen";
import ClassDropdown from "@/components/ClassDropdown";
import PointsBar from "@/components/PointsBar";
import StatRow from "@/components/StatRow";
import SummaryModal from "@/components/SummaryModal";
import {
  addStats,
  BASE_STATS,
  EMPTY_STATS,
  HeroClass,
  STAT_KEYS,
  StatKey,
  Stats,
  sumStats,
  TOTAL_POINTS,
} from "@/models/hero";
import { loadProfile, saveProfile } from "@/storage/profileStorage";

import clickSound from "@/assets/sounds/click.wav";

export default function MainScreen() {
  const [name, setName] = useState("");
  const [heroClass, setHeroClass] = useState<HeroClass>("Wojownik");
  const [added, setAdded] = useState<Stats>(EMPTY_STATS);
  const [image, setImage] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [savedImage, setSavedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const player = useAudioPlayer(clickSound);

  const pointsLeft = TOTAL_POINTS - sumStats(added);
  const finalStats = addStats(BASE_STATS[heroClass], added);
  const canGenerate = pointsLeft === 0 && name.trim() !== "" && !saving;

  useEffect(() => {
    loadProfile().then((result) => {
      if (result.status === "loaded") {
        const { profile } = result;
        setName(profile.name);
        setHeroClass(profile.heroClass);
        setAdded(profile.added);
        setImage(profile.photoUri);
        setSavedImage(profile.photoUri);
        if (result.photoMissing) {
          Alert.alert("Brak zdjęcia", "Nie znaleziono zapisanego zdjęcia. Dodaj nowe.");
        }
      } else if (result.status === "corrupted") {
        Alert.alert("Błąd", "Nie udało się odczytać zapisanego bohatera. Utwórz go ponownie.");
      }
      setLoading(false);
    });
  }, []);

  async function playSound() {
    await player.seekTo(0);
    player.play();
  }

  function vibrate() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  }

  function vibrateError() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(
      () => {},
    );
  }

  function increaseStat(stat: StatKey) {
    if (pointsLeft === 0) {
      vibrateError();
      return;
    }
    setAdded((prev) => ({ ...prev, [stat]: prev[stat] + 1 }));
    vibrate();
  }

  function decreaseStat(stat: StatKey) {
    if (added[stat] === 0) {
      vibrateError();
      return;
    }
    setAdded((prev) => ({ ...prev, [stat]: prev[stat] - 1 }));
    vibrate();
  }

  function onClassChange(newClass: HeroClass) {
    setHeroClass(newClass);
    setAdded(EMPTY_STATS);
    playSound();
  }

  function choosePhotoSource() {
    Alert.alert(
      "Zdjęcie bohatera",
      "Skąd chcesz dodać zdjęcie?",
      [
        { text: "Anuluj", style: "cancel" },
        { text: "Galeria", onPress: pickImageAsync },
        { text: "Aparat", onPress: () => setCameraOpen(true) },
      ],
      { cancelable: true },
    );
  }

  // Android 13+ grants this without a dialog: its photo picker needs no permission.
  async function requestGalleryAccess(): Promise<boolean> {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.granted) return true;

    if (permission.canAskAgain) {
      Alert.alert("Brak dostępu do galerii", "Zezwól na dostęp, aby wybrać zdjęcie bohatera.");
    } else {
      Alert.alert(
        "Brak dostępu do galerii",
        "Dostęp jest zablokowany. Włącz go w ustawieniach telefonu.",
        [
          { text: "Anuluj", style: "cancel" },
          { text: "Otwórz ustawienia", onPress: () => Linking.openSettings() },
        ],
      );
    }
    return false;
  }

  async function pickImageAsync() {
    try {
      if (!(await requestGalleryAccess())) return;
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      });
      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      console.warn("Could not pick a photo:", error);
      Alert.alert("Błąd", "Nie udało się wybrać zdjęcia z galerii.");
    }
  }

  async function onPressGenerate() {
    if (!canGenerate) return;
    setSaving(true);
    try {
      const profile = await saveProfile({ name, heroClass, added, photoUri: image }, savedImage);
      setName(profile.name);
      setImage(profile.photoUri);
      setSavedImage(profile.photoUri);
      setModalVisible(true);
    } catch (error) {
      console.warn("Could not save the hero:", error);
      Alert.alert("Błąd", "Nie udało się zapisać bohatera. Spróbuj ponownie.");
    } finally {
      setSaving(false);
    }
  }

  function closeModal() {
    setModalVisible(false);
  }

  if (loading) {
    return (
      <SafeAreaView style={[styles.safeArea, styles.loading]}>
        <ActivityIndicator size="large" color="#941a1a" />
      </SafeAreaView>
    );
  }

  // Rendered from here, so the typed name and points survive a visit to the camera.
  if (cameraOpen) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <CameraScreen
          onClose={() => setCameraOpen(false)}
          onPhoto={(uri) => {
            setImage(uri);
            setCameraOpen(false);
          }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.keyboard} behavior="padding">
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Stwóż bohatera</Text>

          <View style={styles.firstCont}>
            <Pressable
              onPressIn={playSound}
              onHoverIn={playSound}
              onPress={choosePhotoSource}
            >
              {image ? (
                <Image source={{ uri: image }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.avatarPlaceholder]}>
                  <Text style={styles.placeholderText}>Wybierz{"\n"}obrazek</Text>
                </View>
              )}
            </Pressable>
            <View style={styles.field}>
              <Text style={styles.text}>Imię:</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                onFocus={playSound}
                placeholder="np. Calcifer"
                placeholderTextColor="#7a5c3a"
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.text}>Klasa bohatera:</Text>
            <ClassDropdown
              value={heroClass}
              onChange={onClassChange}
              onSound={playSound}
            />
          </View>

          <View style={styles.stats}>
            {STAT_KEYS.map((key) => (
              <StatRow
                key={key}
                label={key}
                base={BASE_STATS[heroClass][key]}
                added={added[key]}
                onInc={() => increaseStat(key)}
                onDec={() => decreaseStat(key)}
                onSound={playSound}
              />
            ))}
          </View>

          <PointsBar left={pointsLeft} total={TOTAL_POINTS} />

          <Pressable
            disabled={!canGenerate}
            onPressIn={playSound}
            onHoverIn={playSound}
            onPress={onPressGenerate}
            style={[styles.generate, !canGenerate && styles.generateDisabled]}
          >
            <Text style={styles.generateText}>Generuj!</Text>
          </Pressable>
          {!canGenerate && !saving && (
            <Text style={styles.hint}>
              {name.trim() === "" ? "Wpisz imię bohatera. " : ""}
              {pointsLeft > 0 ? `Rozdaj jeszcze ${pointsLeft} pkt.` : ""}
            </Text>
          )}

          <SummaryModal
            visible={modalVisible}
            onClose={closeModal}
            name={name}
            heroClass={heroClass}
            stats={finalStats}
            image={image}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000000",
  },
  loading: {
    justifyContent: "center",
  },
  keyboard: {
    flex: 1,
  },
  scroll: {
    backgroundColor: "#000000",
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingVertical: 30,
    paddingHorizontal: 16,
  },
  firstCont: {
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    flexDirection: "row",
    width: 200,
  },
  title: {
    fontFamily: "Jaro",
    fontSize: 40,
    color: "#941a1a",
    marginBottom: 22,
  },
  text: {
    fontFamily: "Jaro",
    fontSize: 20,
    color: "#941a1a",
    marginBottom: 4,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: "50%",
    borderWidth: 1,
    marginBottom: 16,
  },
  avatarPlaceholder: {
    borderWidth: 1,
    borderColor: '#941a1a',
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: {
    fontFamily: "Jaro",
    color: "burlywood",
    textAlign: "center",
  },
  field: {
    width: "90%",
    marginBottom: 12,
  },
  input: {
    fontFamily: "Jaro",
    fontSize: 18,
    color: "burlywood",
    borderColor: "#941a1a",
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  stats: {
    marginTop: 8,
    marginBottom: 20,
  },
  generate: {
    marginTop: 8,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    backgroundColor: "#941a1a",
    borderWidth: 2,
    borderColor: "burlywood",
  },
  generateDisabled: {
    backgroundColor: "#555",
    borderColor: "#777",
    opacity: 0.6,
  },
  generateText: {
    fontFamily: "Jaro",
    color: "#fff",
    fontSize: 22,
  },
  hint: {
    fontFamily: "Jaro",
    marginTop: 8,
    color: "#aaa",
  },
});
