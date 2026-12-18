/** Page order. Each id is the anchor, and `<id>.title` / `nav.<id>` are its i18n keys. */
export const SECTIONS = ['projects', 'career', 'skills', 'contact'] as const;
export type SectionId = typeof SECTIONS[number];
