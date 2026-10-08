/**
 * ARTIST INFORMATION — replace the bracketed placeholders with real details.
 * Links become clickable automatically once a value no longer starts with "[".
 */
export const artist = {
  name: "[ARTIST NAME]",
  role: "Visual Artist",
  disciplines: "Painting · Drawing · Digital Art",
  bio: "[SHORT BIOGRAPHY — three or four short lines.]",
  specialties: "[ARTISTIC SPECIALTIES]",
  media: ["Traditional Painting", "Traditional Drawing", "Digital Painting", "Digital Art"],
  /** Only list software you confirm, e.g. ["Photoshop"]. Hidden while empty. */
  software: [] as string[],
  email: "[EMAIL]",
  portfolioUrl: "[PORTFOLIO URL]",
  profileLabel: "[INSTAGRAM OR PROFESSIONAL PROFILE]",
  profileUrl: "",
};

export const isPlaceholder = (v: string) => !v || v.trim().startsWith("[");
