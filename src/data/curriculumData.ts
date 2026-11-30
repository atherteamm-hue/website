// src/data/curriculumData.ts

import { PDF_RELEASE_ASSETS, PDF_RELEASE_BASE } from './pdfReleaseMap.ts';
import { assetUrl } from '../utils/assetUrl.ts';
import type { Course } from './curriculum/types.ts';
import { engineeringRequirementsCourses } from './curriculum/engineeringRequirements.ts';
import { commonElectricalCourses } from './curriculum/commonElectrical.ts';
import { mechatronicsCourses } from './curriculum/mechatronics.ts';

export type { Course, CourseContent } from './curriculum/types.ts';

// Data is split into the three curriculum groups.
export const curriculumData: Record<string, Course> = {
  ...engineeringRequirementsCourses,
  ...commonElectricalCourses,
  ...mechatronicsCourses,
};

// The library PDFs are published as GitHub release assets rather than
// bundled with the site. Swap the site-relative paths for their public URLs
// once, at module load, so every consumer keeps using `url` unchanged.
// Everything else that is stored as a site-root path (covers, DOCX templates,
// photos) is resolved against the Vite base so project subpath deploys work.
const rewriteAssetUrls = (value: unknown): void => {
  if (Array.isArray(value)) {
    value.forEach(rewriteAssetUrls);
    return;
  }
  if (!value || typeof value !== 'object') return;

  const record = value as Record<string, unknown>;
  if (typeof record.url === 'string') {
    const asset = PDF_RELEASE_ASSETS[record.url];
    record.url = asset
      ? `${PDF_RELEASE_BASE}/${asset}`
      : assetUrl(record.url);
  }
  if (typeof record.coverUrl === 'string') {
    record.coverUrl = assetUrl(record.coverUrl);
  }

  Object.values(record).forEach(rewriteAssetUrls);
};

rewriteAssetUrls(curriculumData);
