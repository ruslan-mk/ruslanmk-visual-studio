/**
 * ARTIST INFORMATION — replace the bracketed placeholders with real details.
 * Links become clickable automatically once a value no longer starts with "[".
 */
export const artist = {
  name: "RUSLAN MK",
  role: "Visual Artist",
  disciplines: "Painting · Drawing · Digital Art",
  bio: "Visual artist with over 20 years of experience in traditional and digital art. Specialized in painting, illustration, and sculpture, combining strong technical skills with a deep understanding of color, light, form, and composition. His work is imbued with a conceptual approach rooted in a different perspective – not merely that of the artist, but also that of the psychologist, as he possesses training in both fields.\u00a0\n\n",
  specialties: "ARTISTIC SPECIALTIES\u00a0\u00a0\n\n\nTRADITIONAL AND DIGITAL PAINTING, DRAWING, ILLUSTRATION, DIGITAL ART, 3D SCULPTING, CONCEPT ART, CHARACTER DESIGN, COLOR THEORY, LIGHT AND SHADOW, FORM AND VOLUME, VISUAL COMPOSITION, AND DIGITAL IMAGE CREATION.",
  media: ["Traditional Painting", "Traditional Drawing", "Digital Painting", "Digital Art"],
  /** Only list software you confirm, e.g. ["Photoshop"]. Hidden while empty. */
  software: [] as string[],
  email: "lanradarte@gmail.com",
  whatsapp: "+55 11 94059-3016",
  whatsappUrl: "https://wa.me/5511940593016",
  portfolioUrl: "https://ruslanmk.crevado.com/",
  profileLabel: "https://www.instagram.com/ruslanmartinez",
  profileUrl: "https://www.instagram.com/ruslanmartinez",
};

export const isPlaceholder = (v: string) => !v || v.trim().startsWith("[");
