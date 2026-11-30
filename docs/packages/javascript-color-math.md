# oklch-wcag (`@sunasty/color-math` on JSR)

Official documentation for the `oklch-wcag` npm package (also published on JSR as `@sunasty/color-math`). A zero-dependency, tree-shakeable utility library for sRGB, HSL, and OKLCH color space conversions, relative luminance, automated accessible palette generation, and WCAG 2.1 contrast calculations.

Originally developed for the [Sunasty Color Picker](https://sunasty.com/color-picker/) client-side tool and the [Sunasty Developer Suite](https://sunasty.com/dev/).

---

## Package Overview

- **npm Registry**: [`oklch-wcag` on npmjs.com](https://www.npmjs.com/package/oklch-wcag)
- **JSR Registry**: [`@sunasty/color-math` on jsr.io](https://jsr.io/@sunasty/color-math)
- **CDN (ESM)**: `https://cdn.jsdelivr.net/npm/oklch-wcag@1.0.3/+esm`
- **Source Code**: [GitHub sunasty-labs/color-math](https://github.com/sunasty-labs/color-math)
- **License**: MIT
- **Bundle Size**: Zero external dependencies (< 4 kB minified + gzipped)
- **TypeScript**: First-class type definitions included (`index.d.ts`)

---

## Installation

```bash
# npm
npm install oklch-wcag

# pnpm
pnpm add oklch-wcag

# yarn
yarn add oklch-wcag

# bun
bun add oklch-wcag
```

### Direct Browser Import (ESM CDN)

```html
<script type="module">
  import { hexToRgb, computeContrastRatio } from 'https://cdn.jsdelivr.net/npm/oklch-wcag@1.0.3/+esm';
  
  const contrast = computeContrastRatio('#0F766E', '#FFFFFF');
  console.log(`Contrast ratio: ${contrast.ratio}:1`);
</script>
```

---

## Complete API Reference

### 1. Color Parsing & Normalization

#### `clamp(val: number, min: number, max: number): number`
Clamps a numeric value to the inclusive range `[min, max]`.

#### `hexToRgb(hex: string): RgbColor | null`
Parses a 3-character (`#fff`) or 6-character (`#ffffff`) hexadecimal color string. Tolerates leading whitespace and optional leading `#`. Returns `{ r: number, g: number, b: number }` with values between `0` and `255`, or `null` if invalid.

```typescript
import { hexToRgb } from 'oklch-wcag';

const rgb = hexToRgb('#0F766E');
// => { r: 15, g: 118, b: 110 }
```

#### `rgbToHex(r: number, g: number, b: number): string`
Converts 8-bit RGB integers to an uppercase 6-digit hex string with `#`. Automatically clamps values to `[0, 255]`.

```typescript
import { rgbToHex } from 'oklch-wcag';

const hex = rgbToHex(15, 118, 110);
// => "#0F766E"
```

#### `parseColorInput(input: string): ParsedColor | null`
Flexible parser supporting multiple color string notations:
- Hex: `#0F766E`, `0f766e`, `#fff`
- Functional RGB: `rgb(15, 118, 110)`
- Functional HSL: `hsl(175, 77%, 26%)`
- Functional OKLCH: `oklch(0.51 0.09 186)`

#### `formatAllColorNotations(r: number, g: number, b: number): ColorNotations`
Computes `{ r, g, b, hex, rgbStr, hsl, hslStr, oklch, oklchStr, tailwind }` in one call for 8-bit sRGB channels.

---

### 2. Color Space Conversions

#### `rgbToOklch(r: number, g: number, b: number): OklchColor`
Transforms an 8-bit sRGB color into the cylindrical OKLCH perceptual space using Björn Ottosson's Oklab matrices.

Returns:
- `L`: Perceived lightness in $[0.0, 1.0]$ (rounded to 2 decimals).
- `C`: Chroma (saturation) in $[0.0, \approx 0.4]$ (rounded to 2 decimals).
- `h`: Hue angle in degrees in $[0.0, 360.0)$ (rounded to integer degrees).

```typescript
import { rgbToOklch } from 'oklch-wcag';

const oklch = rgbToOklch(15, 118, 110);
console.log(`L=${oklch.L}, C=${oklch.C}, h=${oklch.h}°`);
// => L=0.51, C=0.09, h=186°
```

#### `oklchToRgb(L: number, C: number, h: number): RgbColor`
Converts cylindrical OKLCH coordinates back into sRGB `{ r, g, b }` integers. Output channels are clamped to standard `0-255` display gamut.

#### `rgbToHsl(r: number, g: number, b: number): HslColor`
Converts 8-bit RGB to `{ h: 0..360, s: 0..100, l: 0..100 }`.

#### `hslToRgb(h: number, s: number, l: number): RgbColor`
Converts HSL back into 8-bit RGB channels.

---

### 3. Accessibility & WCAG 2.1 Contrast

#### `relativeLuminance(r: number, g: number, b: number): number`
Computes the WCAG 2.1 relative luminance $L \in [0.0, 1.0]$ using IEC 61966-2-1 inverse sRGB transfer functions and ITU-R BT.709 coefficients:

$$L = 0.2126 \cdot R_{\text{lin}} + 0.7152 \cdot G_{\text{lin}} + 0.0722 \cdot B_{\text{lin}}$$

```typescript
import { relativeLuminance } from 'oklch-wcag';

const lum = relativeLuminance(15, 118, 110);
console.log(`Luminance: ${lum.toFixed(4)}`);
```

#### `computeContrastRatio(fgHex: string, bgHex: string): ContrastResult`
Calculates the contrast ratio floored to two decimals between two hex colors and evaluates WCAG AA and AAA conformance against the exact unrounded ratio.

```typescript
import { computeContrastRatio } from 'oklch-wcag';

const result = computeContrastRatio('#0F766E', '#FFFFFF');
console.log(result);
// => {
//   ratio: 5.47,
//   aaNormal: true,  (>= 4.5)
//   aaLarge: true,   (>= 3.0)
//   aaaNormal: false, (>= 7.0)
//   aaaLarge: true   (>= 4.5)
// }
```

#### `autoFixContrastForAA(fgHex: string, bgHex: string, targetRatio: number = 4.5): string`
Steps foreground HSL lightness (preserving HSL hue and saturation) toward black or white until it achieves the required contrast ratio against the background.

```typescript
import { autoFixContrastForAA } from 'oklch-wcag';

// Automatically darken cyan on white to guarantee 4.5:1
const fixedColor = autoFixContrastForAA('#38BDF8', '#FFFFFF', 4.5);
console.log(`Accessible foreground: ${fixedColor}`);
// => "#067EB1"
```

---

### 4. Palette Generation & Tailwind Matching

#### `generateShadesScale(r: number, g: number, b: number): ShadeStop[]`
Generates a 9-step HSL lightness shade scale (`50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `900`) preserving the hue and saturation of the input color.

```typescript
import { generateShadesScale } from 'oklch-wcag';

const scale = generateShadesScale(15, 118, 110);
scale.forEach(s => console.log(`${s.step}: ${s.hex}`));
```

#### `findClosestTailwindShade(r: number, g: number, b: number): TailwindMatch`
Computes the minimum weighted sRGB distance ($0.3 \Delta R^2 + 0.59 \Delta G^2 + 0.11 \Delta B^2$) to find the closest match in the built-in Tailwind CSS reference palette:

```typescript
import { findClosestTailwindShade } from 'oklch-wcag';

const match = findClosestTailwindShade(15, 118, 110);
console.log(`Closest Tailwind class: ${match.name} (${match.hex})`);
// => "emerald-700 (#047857)"
```

#### `generateHarmonies(r: number, g: number, b: number): ColorHarmonies`
Generates color wheel harmonies (complementary $180^\circ$, analogous $\pm 30^\circ$, triadic $\pm 120^\circ$) by rotating HSL hue:

```typescript
import { generateHarmonies } from 'oklch-wcag';

const harmonies = generateHarmonies(15, 118, 110);
console.log(`Complementary: ${harmonies.complementary}`);
// => "#750F18"
```

---

### 5. RGBA Palette Quantization & Export

#### `extractDominantPaletteFromRgba(data: Uint8ClampedArray | Uint8Array, width: number, height: number, maxColors: number = 12): PaletteSwatch[]`
Samples an RGBA pixel buffer (up to 16,000 pixels, ignoring pixels with alpha `< 128`), quantizes channels in 16-unit buckets, merges swatches closer than Euclidean RGB distance `24`, and returns `{ hex, count, percentage }[]`.

#### `exportPaletteToCssVars(colors: Array<string | { hex: string }>): string`
Formats extracted palette swatches or hex strings into `:root { --color-1: #...; }` CSS custom properties.

#### `exportPaletteToJson(colors: unknown[]): string`
Serializes extracted palette swatches to pretty-printed JSON (`JSON.stringify(colors ?? [], null, 2)`).

---

## Interactive Playground

Test all functions interactively in your browser:
- [Sunasty Color Picker & Palette Extractor](https://sunasty.com/color-picker/)
- [Sunasty Contrast Checker](https://sunasty.com/contrast-checker/)
- [Sunasty Developer Utilities](https://sunasty.com/dev/)
- [Sunasty Color Picker Chrome Extension](https://github.com/sunasty-labs/color-picker)
