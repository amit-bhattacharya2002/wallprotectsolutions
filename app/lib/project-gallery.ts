import type { PublicProject as Project } from "@/app/lib/project-display";
import { getProjectGallery } from "@/app/data/galleries";
import type { ProjectGalleryData } from "@/app/data/galleries/types";

/** Fallback description for project photos without a gallery entry. */
export function projectPhotoAlt(project: Project, index: number, total: number) {
  return `${project.title} — ${project.facilityType.toLowerCase()}, installation photo ${index + 1} of ${total}`;
}

export function projectHasMedia(project: Project): boolean {
  if (project.photos.cover) return true;
  if (getProjectGallery(project.slug)) return true;
  return project.photos.gallery.length > 0;
}

export function resolveProjectGallery(project: Project): ProjectGalleryData {
  const blobGallery = getProjectGallery(project.slug);
  const sources = blobGallery
    ? blobGallery.images.map((image) => image.src)
    : project.photos.gallery.length > 0
      ? project.photos.gallery
      : project.photos.cover
        ? [project.photos.cover]
        : [];

  return {
    cover: blobGallery?.cover ?? project.photos.cover,
    images: blobGallery?.images ?? sources.map((src, index) => ({ src, alt: projectPhotoAlt(project, index, sources.length) })),
  };
}

/** Alt text for a project's lead/cover image: the gallery's coverAlt when set, else title and facility type. */
export function projectCoverAlt(project: Project): string {
  return getProjectGallery(project.slug)?.coverAlt ?? `${project.title} — ${project.facilityType.toLowerCase()}`;
}

export function getProjectCoverImage(project: Project): string {
  return getProjectGallery(project.slug)?.cover ?? project.photos.cover ?? "";
}
