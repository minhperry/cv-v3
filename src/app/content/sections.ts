export const SECTIONS = ['projects', 'career', 'skills', 'contact'] as const;
export type SectionId = typeof SECTIONS[number];
