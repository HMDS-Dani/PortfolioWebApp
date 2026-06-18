import type { Project } from '@/types';

/** Normalizes legacy `imageUrl` and new `imageUrls` from Firestore. */
export function getProjectImages(project: Pick<Project, 'imageUrl' | 'imageUrls'>): string[] {
  const fromList = (project.imageUrls ?? []).map((url) => url.trim()).filter(Boolean);
  if (fromList.length > 0) return fromList;

  const legacy = project.imageUrl?.trim();
  return legacy ? [legacy] : [];
}

export function getProjectCoverImage(project: Pick<Project, 'imageUrl' | 'imageUrls'>): string {
  return getProjectImages(project)[0] ?? '';
}
