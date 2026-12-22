import { photoSizes } from "./photo-sizes";

export type PhotoName = keyof typeof photoSizes;

export interface PhotoInfo {
  src: string;
  width: number;
  height: number;
}

// Each photo lives on the CDN; its pointer file in src/assets/photos holds the address.
const pointers = import.meta.glob<{ url: string }>("../assets/photos/*.asset.json", {
  eager: true,
  import: "default",
});

const urls = new Map<string, string>();
for (const [path, pointer] of Object.entries(pointers)) {
  const file = path.split("/").pop() ?? "";
  urls.set(file.replace(/\.(jpg|png)\.asset\.json$/, ""), pointer.url);
}

export function photo(name: PhotoName): PhotoInfo {
  const [width, height] = photoSizes[name];
  return { src: urls.get(name) ?? "", width, height };
}
