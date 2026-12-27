import colors from './colors';

// WCAG contrast ratio between two hex colours.
const luminance = (hex: string): number => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string): number => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// Each text colour on the background it is drawn on.
const pairs: [string, string, string][] = [
  ['white text on green', '#FFFFFF', colors.primary.green],
  ['gray labels and tab icons on green', colors.gray[100], colors.primary.green],
  ['pale links on green', colors.secondary.pale, colors.primary.green],
  ['yellow active tab on green', colors.primary.yellow, colors.primary.green],
  ['error text on green', colors.error.onGreen, colors.primary.green],
  ['green button text on yellow', colors.primary.green, colors.primary.yellow],
  ['placeholder in a field', colors.gray[200], colors.black[100]],
  ['dark text on light gray', colors.highlight.darkGray, colors.highlight.lightGray],
  ['dark chip text on pale', colors.highlight.darkGray, colors.secondary.pale],
  ['error text on light gray', colors.error.onLight, colors.highlight.lightGray],
];

// The edge of each control on the background it is drawn on: 3:1 is enough to see it.
const edges: [string, string, string][] = [
  ['email field edge on green', colors.gray[100], colors.primary.green],
  ['email field edge with an error on green', colors.error.onGreen, colors.primary.green],
  ['bar under the selected tab on green', colors.primary.yellow, colors.primary.green],
];

describe('colour contrast', () => {
  it.each(pairs)('%s reaches 4.5:1', (_, text, background) => {
    expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(edges)('%s reaches 3:1', (_, edge, background) => {
    expect(contrast(edge, background)).toBeGreaterThanOrEqual(3);
  });
});
