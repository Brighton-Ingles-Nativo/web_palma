export const palettes = [
  {
    id: "palma",
    name: "Palma original",
    description: "Cabecera morada y acciones naranjas.",
  },
  {
    id: "violeta",
    name: "Violeta protagonista",
    description: "Cabecera violeta y secciones moradas.",
  },
  {
    id: "clara",
    name: "Clara con acentos",
    description: "Cabecera clara, acciones violetas y cierre naranja.",
  },
  {
    id: "naranja",
    name: "Naranja protagonista",
    description: "Cabecera naranja, acciones moradas y contacto claro.",
  },
  {
    id: "editorial",
    name: "Morada editorial",
    description: "Acciones claras, bloques morados y avances violetas.",
  },
] as const;

export type PaletteId = (typeof palettes)[number]["id"];

export const defaultPalette: PaletteId = "palma";
export const paletteStorageKey = "palma-color-palette";

export function isPaletteId(value: unknown): value is PaletteId {
  return palettes.some((palette) => palette.id === value);
}

// Las variantes distribuyen la misma paleta por función; no definen otros colores.
// Los identificadores retirados se descartan y recuperan la aplicación original.
export const paletteInitScript = `(() => {
  try {
    const saved = localStorage.getItem(${JSON.stringify(paletteStorageKey)});
    const allowed = ${JSON.stringify(palettes.map((palette) => palette.id))};
    document.documentElement.dataset.palette = allowed.includes(saved)
      ? saved
      : ${JSON.stringify(defaultPalette)};
  } catch {
    document.documentElement.dataset.palette = ${JSON.stringify(defaultPalette)};
  }
})();`;
