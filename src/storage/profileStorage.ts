import AsyncStorage from '@react-native-async-storage/async-storage';
import { HERO_CLASSES, HeroClass, STAT_KEYS, Stats, sumStats, TOTAL_POINTS } from '@/models/hero';
import { deleteOtherPhotos, findStoredPhoto, storePhoto } from './photoStorage';

const STORAGE_KEY = 'hero-profile.v2';

export type HeroProfile = {
  name: string;
  heroClass: HeroClass;
  added: Stats;
  photoUri: string | null;
};

export type LoadResult =
  | { status: 'empty' | 'corrupted' }
  | { status: 'loaded'; profile: HeroProfile; photoMissing: boolean };

function isStats(data: unknown): data is Stats {
  if (typeof data !== 'object' || data === null) return false;
  const stats = data as Stats;
  return (
    STAT_KEYS.every((key) => Number.isInteger(stats[key]) && stats[key] >= 0) &&
    sumStats(stats) <= TOTAL_POINTS
  );
}

function isHeroProfile(data: unknown): data is HeroProfile {
  if (typeof data !== 'object' || data === null) return false;
  const profile = data as Partial<HeroProfile>;
  return (
    typeof profile.name === 'string' &&
    profile.name.trim() !== '' &&
    HERO_CLASSES.some((heroClass) => heroClass === profile.heroClass) &&
    isStats(profile.added) &&
    (profile.photoUri === null || typeof profile.photoUri === 'string')
  );
}

export async function loadProfile(): Promise<LoadResult> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw === null) return { status: 'empty' };

    const data: unknown = JSON.parse(raw);
    if (!isHeroProfile(data)) return { status: 'corrupted' };

    const photoUri = data.photoUri === null ? null : findStoredPhoto(data.photoUri);
    return {
      status: 'loaded',
      profile: { ...data, photoUri },
      photoMissing: data.photoUri !== null && photoUri === null,
    };
  } catch (error) {
    console.warn('Could not load the profile:', error);
    return { status: 'corrupted' };
  }
}

/**
 * Saves the profile. The previous photo is deleted only after the new profile is written,
 * so a failed save leaves the old profile intact.
 */
export async function saveProfile(
  draft: HeroProfile,
  savedPhotoUri: string | null,
): Promise<HeroProfile> {
  const photoIsNew = draft.photoUri !== null && draft.photoUri !== savedPhotoUri;
  const photoUri = photoIsNew ? await storePhoto(draft.photoUri!) : draft.photoUri;
  const profile = { ...draft, name: draft.name.trim(), photoUri };

  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch (error) {
    if (photoIsNew) deleteOtherPhotos(savedPhotoUri);
    throw error;
  }

  deleteOtherPhotos(photoUri);
  return profile;
}
