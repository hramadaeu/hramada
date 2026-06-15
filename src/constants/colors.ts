const PARTICLES = {
  mustard:    { hex: "#D2AA3C", r: 210, g: 170, b: 60  },
  terracotta: { hex: "#C87C5E", r: 200, g: 124, b: 94  },
  sage:       { hex: "#417D5F", r: 65,  g: 125, b: 95  },
  slate:      { hex: "#6B7B8D", r: 107, g: 123, b: 141 },
} as const;

export const COLORS = [
  PARTICLES.mustard.hex,
  PARTICLES.terracotta.hex,
  PARTICLES.sage.hex,
  PARTICLES.slate.hex,
] as const;

export const INK_COLORS: { r: number; g: number; b: number }[] = Object.values(
  PARTICLES,
).map((c) => ({ r: c.r, g: c.g, b: c.b }));

export const ACCENT = {
  text:       "#1C1B1E",
  mustard:    "#D2AA3C",
  terracotta: "#C87C5E",
  sage:       "#417D5F",
  slate:      "#6B7B8D",
  surface:    "#EFECE4",
  border:     "#D4CFC8",
} as const;
