/** Four colours per page for the moving art: deep, mid, bright, highlight. */
export type Palette = [string, string, string, string];

export const palettes = {
  home: ["#2a0c05", "#b8321a", "#ff6a3d", "#ffd9c4"],
  work: ["#241105", "#a4481a", "#f08a3c", "#ffe3c6"],
  services: ["#140c2b", "#4d36c4", "#9b85ff", "#ece6ff"],
  about: ["#22140c", "#7c4f32", "#d29a70", "#f6e2d0"],
  contact: ["#2a0c05", "#c13c1e", "#ff7a4f", "#ffe0cf"],
  relay: ["#0d0b30", "#3a33c4", "#7f7aff", "#e4e3ff"],
  ledgerlens: ["#03070d", "#0b3a2d", "#13b981", "#cbf5e4"],
  marketflow: ["#05170e", "#1f7a4d", "#63c690", "#e3f6d8"],
} satisfies Record<string, Palette>;

