/**
 * ARTWORK DATA — the single place to add, remove, reorder or update artwork.
 *
 * - Order in this array = order in the gallery (curated sequence).
 * - `width` / `height` are the original pixel dimensions (used to keep proportions
 *   and prevent layout shift). Update them when replacing an image.
 * - `title`, `technique`, `year` are left empty on purpose: fill them in only with
 *   confirmed information. Empty fields are simply not shown.
 * - `category` was inferred from the original filenames. Set to null if unsure.
 *
 * To add an artwork: upload the image, create its pointer in src/assets/art/,
 * import it below and add an entry to the array.
 */
import expresionista from "@/assets/art/01_pintura_expresionista_creativa.jpg.asset.json";
import plumilla from "@/assets/art/02_dibujo_plumilla.jpg.asset.json";
import retratoDigital from "@/assets/art/Retrato_digital.jpg.asset.json";
import combinacion from "@/assets/art/combinacion_pintura_y_arte_digital.jpg.asset.json";
import dibujoRetrato from "@/assets/art/dibujo_retrato.jpg.asset.json";
import instrumento from "@/assets/art/instrumento_espiritual.jpg.asset.json";
import hiperrealismo from "@/assets/art/pintura_academica_hiperrealismo_retrato.jpg.asset.json";
import tecnica2 from "@/assets/art/pintura_tecnica_creativa_2.jpg.asset.json";
import tecnica4 from "@/assets/art/pintura_tecnica_creativa_4.jpg.asset.json";

export type Category =
  | "Traditional Painting"
  | "Traditional Drawing"
  | "Digital Painting"
  | "Digital Illustration"
  | "Digital Art"
  | "Figure Study";

export type Artwork = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title?: string;
  categories: Category[];
  technique?: string;
  year?: string;
  /** Original filename, kept for reference. */
  file: string;
};

export const artworks: Artwork[] = [
  {
    id: "expresionista",
    src: expresionista.url,
    width: 1980,
    height: 1483,
    alt: "Painting of a bearded infant curled inside a blue bubble, surrounded by bearded faces",
    categories: ["Traditional Painting"],
    file: "01_pintura_expresionista_creativa.jpg",
  },
  {
    id: "hiperrealismo",
    src: hiperrealismo.url,
    width: 1920,
    height: 1423,
    alt: "Realist portrait painting of a couple in burgundy against a blue sky",
    categories: ["Traditional Painting"],
    file: "pintura_academica_hiperrealismo_retrato.jpg",
  },
  {
    id: "plumilla",
    src: plumilla.url,
    width: 1398,
    height: 1920,
    alt: "Pen and ink drawing of a floating cratered sphere with trees growing from it",
    categories: ["Traditional Drawing"],
    file: "02_dibujo_plumilla.jpg",
  },
  {
    id: "tecnica-2",
    src: tecnica2.url,
    width: 1449,
    height: 2000,
    alt: "Painting of a woman with cracked skin and a green fist rising from her head",
    categories: ["Traditional Painting"],
    file: "pintura_tecnica_creativa_2.jpg",
  },
  {
    id: "retrato-digital",
    src: retratoDigital.url,
    width: 1920,
    height: 1286,
    alt: "Digital portrait of a smiling child with warm painterly textures",
    categories: ["Digital Painting"],
    file: "Retrato_digital.jpg",
  },
  {
    id: "dibujo-retrato",
    src: dibujoRetrato.url,
    width: 1241,
    height: 924,
    alt: "Graphite portrait drawing of a boy in profile looking at a tablet",
    categories: ["Traditional Drawing"],
    file: "dibujo_retrato.jpg",
  },
  {
    id: "instrumento",
    src: instrumento.url,
    width: 1273,
    height: 1959,
    alt: "Golden ornamented cross that ends in a fork, on green marble",
    categories: ["Digital Art"],
    file: "instrumento_espiritual.jpg",
  },
  {
    id: "combinacion",
    src: combinacion.url,
    width: 1134,
    height: 810,
    alt: "Kneeling cracked figure with colorful wings on a sepia landscape",
    categories: ["Traditional Painting", "Digital Art"],
    file: "combinacion_pintura_y_arte_digital.jpg",
  },
  {
    id: "tecnica-4",
    src: tecnica4.url,
    width: 1087,
    height: 700,
    alt: "Painting of entwined cracked figures in a starry void framed by torn handwritten papers",
    categories: ["Traditional Painting"],
    file: "pintura_tecnica_creativa_4.jpg",
  },
];

/** Artwork used on the opening screen. */
export const heroArtwork = artworks[0]!;
/** Artwork used as the closing visual in Contact. */
export const closingArtwork = artworks.find((a) => a.id === "tecnica-2")!;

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
