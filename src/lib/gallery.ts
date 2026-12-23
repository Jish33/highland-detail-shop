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
  { photo: "g-chevy-c10", caption: "Two-tone Chevrolet C10", tags: ["classics", "trucks"] },
  { photo: "g-harley-grey", caption: "Grey Harley-Davidson", tags: ["trucks"] },
  { photo: "g-porsche-911-black", caption: "Black Porsche 911", tags: ["sports"] },
  { photo: "truck-cab-before", caption: "Work truck cab, before", tags: ["before-after"] },
  { photo: "truck-cab-after", caption: "Work truck cab, after", tags: ["before-after"] },
  { photo: "tow-truck-side", caption: "Classic tow truck, finished", tags: ["classics", "projects", "trucks"] },
  { photo: "g-g-wagon", caption: "Matte Mercedes G-Class", tags: ["trucks"] },
  { photo: "raptor-before", caption: "Ford Velociraptor, before", tags: ["trucks", "projects", "before-after"] },
  { photo: "raptor-rear", caption: "Ford Velociraptor, after", tags: ["trucks", "projects", "before-after"] },
  { photo: "g-challenger", caption: "Grey Dodge Challenger", tags: ["sports"] },
  { photo: "tow-truck-rear", caption: "Classic tow truck, rear", tags: ["projects", "trucks"] },
  { photo: "gallery-blue-classic", caption: "Blue classic, mirror finish", tags: ["classics"] },
  { photo: "gallery-dodge-super-bee", caption: "Orange Dodge Super Bee", tags: ["classics"] },
  { photo: "gallery-jeep-gladiator", caption: "White Jeep Gladiator", tags: ["trucks"] },
  { photo: "detail-gmc-at4", caption: "Gray GMC Sierra AT4 HD", tags: ["trucks"] },
  { photo: "gallery-bmw-x5m", caption: "Black BMW X5 M Competition", tags: ["sports", "trucks"] },
  { photo: "gallery-mustang-convertible", caption: "Blue Ford Mustang GT convertible", tags: ["sports"] },
  { photo: "gallery-ford-raptor", caption: "Grey Ford F-150 Raptor", tags: ["trucks"] },
  { photo: "gallery-chrysler-engine-before", caption: "Chrysler engine bay, before", tags: ["before-after"] },
  { photo: "gallery-chrysler-engine-after", caption: "Chrysler engine bay, after", tags: ["before-after"] },
  { photo: "ceramic-black-mclaren", caption: "Black McLaren with raised doors", tags: ["sports"] },
  { photo: "gallery-ram-trx", caption: "Black Ram 1500 TRX", tags: ["trucks"] },
  { photo: "gallery-challenger-hellcat", caption: "Gray Dodge Challenger Hellcat Widebody", tags: ["sports"] },
  { photo: "gallery-camaro-zl1", caption: "Black Chevrolet Camaro ZL1", tags: ["sports"] },
  { photo: "gallery-red-super-duty", caption: "Red Ford Super Duty King Ranch", tags: ["trucks"] },
  { photo: "gallery-orange-corvette", caption: "Orange Chevrolet Corvette Z06", tags: ["sports"] },
  { photo: "gallery-blue-super-duty-dually", caption: "Dark blue Ford Super Duty dually", tags: ["trucks"] },
  { photo: "gallery-porsche-gt4rs", caption: "Gray Porsche 718 Cayman GT4 RS", tags: ["sports"] },
  { photo: "gallery-blue-mclaren-gt", caption: "Blue McLaren GT", tags: ["sports"] },
];

export function isGalleryFilter(value: unknown): value is GalleryFilter {
  return GALLERY_FILTERS.some((filter) => filter.id === value);
}

export function filterGallery(filter: GalleryFilter): readonly GalleryItem[] {
  if (filter === "all") return galleryItems;
  return galleryItems.filter((item) => item.tags.includes(filter));
}
