export type CourseGroup = 'engineering-requirements' | 'common-electrical' | 'mechatronics';

export interface CourseContent {
  titleEn: string;
  titleAr: string;
  books: { label: string; url: string; coverUrl?: string; isArabic?: boolean; isSolution?: boolean }[];
  summaries: (
    | { label: string; url: string }
    | { label: string; type: 'folder'; items: { label: string; url: string }[] }
  )[];
  videos?: { label: string; url: string }[];
  quizzes?: (
    | { label: string; url: string }
    | { label: string; type: 'folder'; items: { label: string; url: string }[] }
  )[];
  testBanks?: (
    | { label: string; url: string }
    | { label: string; type: 'folder'; items: { label: string; url: string }[] }
  )[];
  mid: { label: string; url: string }[];
  final: { label: string; url: string }[];
  credits: number;
  group: CourseGroup;
}

export interface Course {
  coords: { x: number; y: number; w: number; h: number };
  content: CourseContent;
}
