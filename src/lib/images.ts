import type { ImageMetadata } from 'astro';

// Content files refer to photos by key (file name without extension).
// Client photos: drop them in src/assets/ and change the key in the content entry.
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{jpg,jpeg,png,webp,avif}', { eager: true });

const byKey = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace(/\.[^.]+$/, ''), mod.default]),
);

export function photo(key?: string | null): ImageMetadata | undefined {
  return key ? byKey[key] : undefined;
}
