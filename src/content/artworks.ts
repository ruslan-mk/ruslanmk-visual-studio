/**
 * ARTWORK DATA — the single place to add, remove, reorder or update artwork.
 *
 * - Order in this array = order in the gallery (curated sequence).
 * - `width` / `height` are the original pixel dimensions (used to keep proportions
 *   and prevent layout shift). Update them when replacing an image.
 * - `title` uses owner-confirmed Spanish names with English translations in
 *   parentheses. Only fill `technique` and `year` with confirmed information.
 *   Empty fields are simply not shown.
 * - `category` was inferred from the original filenames. Set to null if unsure.
 *
 * To add an artwork: upload the image, create its pointer in src/assets/art/,
 * import it below and add an entry to the array.
 */
import expresionista from "@/assets/art/01_pintura_expresionista_creativa.jpg.asset.json";
import plumilla from "@/assets/art/02_dibujo_plumilla.jpg.asset.json";
import retratoDigital from "@/assets/art/Retrato_digital_2.jpg.asset.json";
import combinacion from "@/assets/art/trascender_hacia_la_luz.jpg.asset.json";
import instrumento from "@/assets/art/instrumento_espiritual.jpg.asset.json";
import tecnica2 from "@/assets/art/pintura_tecnica_creativa_2.jpg.asset.json";
import tecnica4 from "@/assets/art/pintura_tecnica_creativa_4.jpg.asset.json";
import arteDigital2d from "@/assets/art/arte_digital_2d.jpg.asset.json";
import estiloCreativo from "@/assets/art/pintura_con_estilo_creativo.jpg.asset.json";
import surrealista from "@/assets/art/pintura_surrealista.jpg.asset.json";
import tecnica from "@/assets/art/pintura_tecnica_creativa.jpg.asset.json";
import tecnica5 from "@/assets/art/pintura_tecnica_creativa_5.jpg.asset.json";
import tecnica6 from "@/assets/art/pintura_tecnica_creativa_6.jpg.asset.json";
import ratio3x2 from "@/assets/art/digital_art_ratio_3x2.jpg.asset.json";

export type Category =
  | "Traditional Painting"
  | "Traditional Drawing"
  | "Digital Painting"
  | "Digital Illustration"
  | "Digital Art"
  | "Figure Study"
  | "3D Sculpting"
  | "Concept Art";

export type Artwork = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title?: string;
  categories: Category[];
  technique?: string;
  /** Optional medium, e.g. "Oil on canvas". Fill in only if confirmed. */
  media?: string;
  /** Optional short description. Fill in only if confirmed. */
  description?: string;
  year?: string;
  /** Original filename, kept for reference. */
  file: string;
};

export const artworks: Artwork[] = [
  {
    id: "expresionista",
    title: "En mi burbuja de sabiduría (In My Bubble of Wisdom)",
    src: expresionista.url,
    width: 1980,
    height: 1483,
    alt: "Painting of a bearded infant curled inside a blue bubble, surrounded by bearded faces",
    categories: ["Traditional Painting"],
    file: "01_pintura_expresionista_creativa.jpg",
  },
  {
    id: "tecnica-2",
    title: "Donde nace la fuerza (Where Strength Is Born)",
    src: tecnica2.url,
    width: 1449,
    height: 2000,
    alt: "Painting of a woman with cracked skin and a green fist rising from her head",
    categories: ["Traditional Painting"],
    file: "pintura_tecnica_creativa_2.jpg",
  },
  {
    id: "plumilla",
    title: "Conexión entre las antípodas (Connection Between the Antipodes)",
    src: plumilla.url,
    width: 1398,
    height: 1920,
    alt: "Pen and ink drawing of a floating cratered sphere with trees growing from it",
    categories: ["Traditional Drawing"],
    file: "02_dibujo_plumilla.jpg",
  },
  {
    id: "retrato-digital",
    title: "Emoción pura 01 (Pure Emotion 01)",
    src: retratoDigital.url,
    width: 1920,
    height: 1286,
    alt: "Digital portrait of a smiling child with warm painterly textures",
    categories: ["Digital Painting"],
    file: "Retrato_digital-2.jpg",
  },
  {
    id: "surrealista",
    title: "Portal de acceso hacia lo prometido (Gateway to What Was Promised)",
    src: surrealista.url,
    width: 1920,
    height: 1449,
    alt: "Painting of a rusted nail triangle framing a sunset above a stormy sea of clouds",
    categories: ["Traditional Painting"],
    file: "pintura_surrealista.jpg",
  },
  {
    id: "instrumento",
    title: "Instrumento espiritual (Spiritual Instrument)",
    src: instrumento.url,
    width: 1273,
    height: 1959,
    alt: "Golden ornamented cross that ends in a fork, on green marble",
    categories: ["Digital Art"],
    file: "instrumento_espiritual.jpg",
  },
  {
    id: "tecnica-6",
    title: "Romperse es liberar la propia esencia (To Break Is to Release One’s Essence)",
    src: tecnica6.url,
    width: 2000,
    height: 1590,
    alt: "Painting of a cracked woman seated in grass beside a translucent blue figure",
    categories: ["Traditional Painting"],
    file: "pintura_tecnica_creativa_6.jpg",
  },
  {
    id: "combinacion",
    title: "Trascender hacia la luz (Transcending Toward the Light)",
    src: combinacion.url,
    width: 1920,
    height: 1536,
    alt: "Crawling cracked figure with one rainbow wing rising from his back over a sepia landscape",
    categories: ["Traditional Painting", "Digital Art"],
    file: "trascender_hacia_la_luz.jpg",
  },
  {
    id: "estilo-creativo",
    title: "Los turistas verdes (The Green Tourists)",
    src: estiloCreativo.url,
    width: 1077,
    height: 847,
    alt: "Textured painting of two green aliens in casual clothes in a field with palm trees",
    categories: ["Traditional Painting"],
    file: "pintura_con_estilo_creativo.jpg",
  },
  {
    id: "tecnica",
    title: "Cada pedazo menos es un pedazo más (Each Piece Less Is a Piece More)",
    src: tecnica.url,
    width: 1280,
    height: 2000,
    alt: "Painting of a cracked bust whose open head reveals a giant turquoise eye",
    categories: ["Traditional Painting"],
    file: "pintura_tecnica_creativa.jpg",
  },
  {
    id: "tecnica-5",
    title: "Erupción de sentimientos reprimidos (Eruption of Repressed Feelings)",
    src: tecnica5.url,
    width: 2000,
    height: 1421,
    alt: "Painting of a curled cracked figure dissolving into a stream of blue cloud",
    categories: ["Traditional Painting"],
    file: "pintura_tecnica_creativa_5.jpg",
  },
  {
    id: "arte-digital-2d",
    title: "Ni patria ni muerte (Neither Homeland nor Death)",
    src: arteDigital2d.url,
    width: 1920,
    height: 1187,
    alt: "Digital artwork of a small figure on a ladder painting the star of a cracked flag",
    categories: ["Digital Art"],
    file: "arte_digital_2d.jpg",
  },
  {
    id: "tecnica-4",
    title: "Corazón fragmentado (Fragmented Heart)",
    src: tecnica4.url,
    width: 1087,
    height: 700,
    alt: "Painting of entwined cracked figures in a starry void framed by torn handwritten papers",
    categories: ["Traditional Painting"],
    file: "pintura_tecnica_creativa_4.jpg",
  },
  {
    id: "ratio-3x2",
    title: "Pudor adulterado (Adulterated Modesty)",
    src: ratio3x2.url,
    width: 2000,
    height: 1333,
    alt: "Digital artwork of a woman floating through a starry nebula, reaching toward a figure emerging from red smoke",
    categories: ["Digital Art"],
    file: "01_ratio 3 x 2_10630 px × 7087 px.jpg",
  },
];

/** Artwork used on the opening screen. */
export const heroArtwork = artworks[0]!;
/** Artwork used as the closing visual in Contact. */
export const closingArtwork = artworks.find((a) => a.id === "tecnica") ?? heroArtwork;

/** Filter groups shown above the gallery. */
export const filters: { label: string; match: (a: Artwork) => boolean }[] = [
  { label: "All", match: () => true },
  { label: "Painting", match: (a) => a.categories.includes("Traditional Painting") },
  { label: "Drawing", match: (a) => a.categories.includes("Traditional Drawing") },
  {
    label: "Digital",
    match: (a) =>
      a.categories.some((c) =>
        ["Digital Painting", "Digital Illustration", "Digital Art"].includes(c),
      ),
  },
];

/**
 * GALLERY PAGES — one page per entry at /works/<slug>.
 * A page only appears when at least one artwork matches it.
 */
export const galleries: { slug: string; label: string; categories: Category[] }[] = [
  { slug: "painting", label: "Traditional Painting", categories: ["Traditional Painting"] },
  { slug: "drawing", label: "Drawing and Illustration", categories: ["Traditional Drawing", "Digital Illustration", "Figure Study"] },
  { slug: "digital", label: "Digital Painting and Digital Art", categories: ["Digital Painting", "Digital Art"] },
  { slug: "3d-concept", label: "3D Sculpting and Concept Art", categories: ["3D Sculpting", "Concept Art"] },
];

export const worksIn = (slug: string) => {
  const g = galleries.find((x) => x.slug === slug);
  return g ? artworks.filter((a) => a.categories.some((c) => g.categories.includes(c))) : [];
};

export const activeGalleries = galleries.filter((g) => worksIn(g.slug).length > 0);
