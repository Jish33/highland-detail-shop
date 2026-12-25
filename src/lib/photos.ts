import { photoFiles } from "./photo-files";
import { photoSizes } from "./photo-sizes";

export type PhotoName = keyof typeof photoSizes;

export interface PhotoInfo {
  src: string;
  width: number;
  height: number;
}

export function photo(name: PhotoName): PhotoInfo {
  const [width, height] = photoSizes[name];
  return { src: photoFiles[name] ?? "", width, height };
}
