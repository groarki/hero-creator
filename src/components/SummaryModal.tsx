import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { HeroClass, STAT_KEYS, Stats } from '@/models/hero';

type Props = {
  visible: boolean;
  onClose: () => void;
  name: string;
  heroClass: HeroClass;
  stats: Stats;
  image: string | null;
};

export default function SummaryModal({ visible, onClose, name, heroClass, stats, image }: Props) {
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>Twój bohater</Text>

          {image ? (
            <Image source={{ uri: image }} style={styles.image} />
          ) : (
            <View style={[styles.image, styles.placeholder]}>
              <Text style={styles.placeholderText}>brak obrazka</Text>
            </View>
          )}

          <Text style={styles.name}>{name}</Text>
          <Text style={styles.cls}>Klasa: {heroClass}</Text>

          {STAT_KEYS.map((key) => (
            <View key={key} style={styles.statRow}>
              <Text style={styles.statLabel}>{key}</Text>
              <Text style={styles.statValue}>{stats[key]}</Text>
            </View>
          ))}

          <Pressable style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeText}>Zamknij</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '85%',
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#3b2a1a',
    borderWidth: 2,
    borderColor: 'burlywood',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Jaro',
    fontSize: 24,
    color: 'burlywood',
    marginBottom: 12,
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 8,
    marginBottom: 12,
  },
  placeholder: {
    backgroundColor: '#555',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    fontFamily: 'Jaro',
    color: '#ccc',
  },
  name: {
    fontFamily: 'Jaro',
    fontSize: 22,
    color: '#fff',
  },
  cls: {
    fontFamily: 'Jaro',
    fontSize: 18,
    color: '#ddd',
    marginBottom: 10,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '70%',
  },
  statLabel: {
    fontFamily: 'Jaro',
    fontSize: 18,
    color: '#fff',
  },
  statValue: {
    fontFamily: 'Jaro',
    fontSize: 18,
    color: 'burlywood',
  },
  closeBtn: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 8,
    backgroundColor: '#941a1a',
  },
  closeText: {
    fontFamily: 'Jaro',
    color: '#fff',
    fontSize: 18,
  },
});
