import { Directory, File, Paths } from 'expo-file-system';

function photosDirectory(): Directory {
  return new Directory(Paths.document, 'avatars');
}

/** Copies a temporary photo (camera or gallery cache) to permanent storage and returns its new uri. */
export async function storePhoto(temporaryUri: string): Promise<string> {
  const directory = photosDirectory();
  directory.create({ intermediates: true, idempotent: true });

  const source = new File(temporaryUri);
  const target = new File(directory, `avatar-${Date.now()}${source.extension || '.jpg'}`);
  await source.copy(target);
  return target.uri;
}

/**
 * Returns the current uri of a stored photo, or null if the file is gone.
 * iOS can move the app's document directory after an update, so only the file name is trusted.
 */
export function findStoredPhoto(savedUri: string): string | null {
  const fileName = savedUri.split('/').pop();
  if (!fileName) return null;
  const file = new File(photosDirectory(), fileName);
  return file.exists ? file.uri : null;
}

/** Removes every stored photo except the given one. A failure here must not break saving. */
export function deleteOtherPhotos(keepUri: string | null): void {
  try {
    const directory = photosDirectory();
    if (!directory.exists) return;
    const keepName = keepUri?.split('/').pop();
    for (const entry of directory.list()) {
      if (entry instanceof File && entry.name !== keepName) entry.delete();
    }
  } catch (error) {
    console.warn('Could not delete old photos:', error);
  }
}
