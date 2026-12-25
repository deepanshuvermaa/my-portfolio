// Monogram tiles for projects without an app icon yet, picked by slug so each keeps its colour.
// Plain CSS values so the site and the generated Open Graph images draw the same tile.
const gradients = [
  "linear-gradient(145deg, #3b3b3f, #121214)",
  "linear-gradient(145deg, #ff8a4c, #e2481f)",
  "linear-gradient(145deg, #5b8cff, #2f4fd8)",
  "linear-gradient(145deg, #34c58a, #12855a)",
  "linear-gradient(145deg, #a77bff, #6a3fe0)",
  "linear-gradient(145deg, #ffbf3c, #e58a00)",
];

// shortcut: multiplier 36 is the smallest that gives today's six monogram projects distinct colours; recheck when one is added.
export const monogramIndex = (slug: string) => [...slug].reduce((h, c) => (h * 36 + c.charCodeAt(0)) % 1000003, 0) % gradients.length;

export const monogram = (p: { slug: string; name: string }) => ({
  background: gradients[monogramIndex(p.slug)],
  letter: p.name.replace(/^the\s+/i, "")[0],
});
