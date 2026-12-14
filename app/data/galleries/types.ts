export interface ProjectGalleryImage {
  src: string;
  alt: string;
}

export interface ProjectGalleryData {
  cover: string;
  /** Optional alt text describing the lead/cover installation photo. */
  coverAlt?: string;
  images: ProjectGalleryImage[];
}
