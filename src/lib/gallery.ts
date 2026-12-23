import type { PhotoName } from "./photos";

export const GALLERY_FILTERS = [
  { id: "all", label: "All work" },
  { id: "sports", label: "Sports & exotics" },
  { id: "classics", label: "Classics" },
  { id: "trucks", label: "Trucks & bikes" },
  { id: "before-after", label: "Before & after" },
  { id: "projects", label: "Featured projects" },
] as const;

export type GalleryFilter = (typeof GALLERY_FILTERS)[number]["id"];

export interface GalleryItem {
  photo: PhotoName;
  caption: string;
  tags: readonly Exclude<GalleryFilter, "all">[];
}

export const galleryItems: readonly GalleryItem[] = [
  { photo: "g-mclaren", caption: "Black McLaren in the bay", tags: ["sports"] },
  { photo: "vette63-side", caption: "1963 Corvette, driver's side", tags: ["classics", "projects"] },
  { photo: "g-porsche-gt4", caption: "Grey Porsche Cayman GT4", tags: ["sports"] },
  { photo: "tow-truck-front", caption: "Classic Chevrolet tow truck", tags: ["classics", "projects", "trucks"] },
  { photo: "raptor-front", caption: "Ford Velociraptor, finished", tags: ["trucks", "projects"] },
  { photo: "g-porsche-356", caption: "Blue Porsche 356", tags: ["classics", "sports"] },
  { photo: "g-chevy-c10", caption: "Two-tone Chevrolet C10", tags: ["classics", "trucks"] },
  { photo: "vette63-rear", caption: "1963 Corvette split window", tags: ["classics", "projects"] },
  { photo: "g-harley-grey", caption: "Grey Harley-Davidson", tags: ["trucks"] },
  { photo: "g-porsche-911-black", caption: "Black Porsche 911", tags: ["sports"] },
  { photo: "truck-cab-before", caption: "Work truck cab, before", tags: ["before-after"] },
  { photo: "truck-cab-after", caption: "Work truck cab, after", tags: ["before-after"] },
  { photo: "g-bel-air", caption: "Chevrolet Bel Air", tags: ["classics"] },
  { photo: "tow-truck-side", caption: "Classic tow truck, finished", tags: ["classics", "projects", "trucks"] },
  { photo: "g-g-wagon", caption: "Matte Mercedes G-Class", tags: ["trucks"] },
  { photo: "g-bmw-e9", caption: "Silver BMW coupe", tags: ["classics"] },
  { photo: "raptor-before", caption: "Ford Velociraptor, before", tags: ["trucks", "projects", "before-after"] },
  { photo: "raptor-rear", caption: "Ford Velociraptor, after", tags: ["trucks", "projects", "before-after"] },
  { photo: "g-chevy-squarebody", caption: "Yellow Chevrolet pickup", tags: ["classics", "trucks"] },
  { photo: "vette63-front", caption: "1963 Corvette, nose on", tags: ["classics", "projects"] },
  { photo: "g-challenger", caption: "Grey Dodge Challenger", tags: ["sports"] },
  { photo: "g-porsche-911-silver", caption: "Porsche 911", tags: ["sports"] },
  { photo: "tow-truck-rear", caption: "Classic tow truck, rear", tags: ["projects", "trucks"] },
];

export function isGalleryFilter(value: unknown): value is GalleryFilter {
  return GALLERY_FILTERS.some((filter) => filter.id === value);
}

export function filterGallery(filter: GalleryFilter): readonly GalleryItem[] {
  if (filter === "all") return galleryItems;
  return galleryItems.filter((item) => item.tags.includes(filter));
}
