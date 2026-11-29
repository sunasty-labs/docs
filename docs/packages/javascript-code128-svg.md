# barcode128-svg (TypeScript / JavaScript)

`barcode128-svg` is a zero-dependency TypeScript/ESM library for encoding 1D barcodes and generating standalone vector SVG markup for **Code 128** (automatic Subset B + dense numeric Subset C), **EAN-13**, **UPC-A**, **Code 39**, and **ITF-14** with GS1 Mod-10/Mod-103 check digits.

- **npm**: [`barcode128-svg`](https://www.npmjs.com/package/barcode128-svg)
- **JSR**: [`@sunasty/code128-svg`](https://jsr.io/@sunasty/code128-svg)
- **Source Code**: [GitHub `sunasty-labs/code128-svg`](https://github.com/sunasty-labs/code128-svg)
- **Live Browser Tool**: [sunasty.com/barcode-generator/](https://sunasty.com/barcode-generator/)
- **License / Runtime**: MIT · Zero dependencies · Node.js 18+, Deno, Bun, Web Workers, Browsers

---

## Installation

```bash
npm install barcode128-svg
# or via JSR
npx jsr add @sunasty/code128-svg
```

---

## Programmatic Usage

```ts
import {
  renderBarcodeSvg,
  parseEan13Input,
  parseBulkBarcodeText,
  buildBulkBarcodeZipEntries,
} from 'barcode128-svg';

const layout = renderBarcodeSvg('code128', 'ORD-2026-0042', {
  moduleWidth: 2,
  barHeight: 90,
  quietZone: 10,
  showText: true,
});
console.log(layout.svgWidth, layout.svgHeight);
console.log(layout.markup);

const ean = parseEan13Input('400638133393');
console.log(ean.status, ean.correctedCode); // 'valid_payload', '4006381333931'

const bulk = parseBulkBarcodeText('4006381333931\nSKU-9981', 'code128');
const svgMap = buildBulkBarcodeZipEntries(bulk);
```

---

## Exported API Reference

| Function | Signature | Description |
| :--- | :--- | :--- |
| `renderBarcodeSvg` | `(symbology: BarcodeSymbology, rawInput: string, options?: BarcodeSvgOptions) => BarcodeSvgLayout` | Encodes `'ean13' \| 'upca' \| 'code128' \| 'code39' \| 'itf14'` and renders standalone SVG markup + dimensions. |
| `encodeSymbologyItem` | `(symbology: BarcodeSymbology, code: string) => { text: string; modules: string }` | Returns normalized code text and binary bar/space run string. |
| `computeBarcodeGeometry`, `buildBarcodeSvg` | geometry & SVG builders | Produces exact bar coordinates (`bars`), optional ITF-14 `bearerRect`, and text label placement before string serialization. |
| `parseEan13Input`, `parseUpcaInput`, `parseItf14Input` | `(input: string) => ParsedNumericBarcode` | Validates or completes GS1 Mod-10 check digits (`valid_payload`, `valid_full`, `mismatch_full`, `invalid`). |
| `buildEan13`, `buildUpca`, `buildItf14` | `(payload: string) => string` | Appends computed Mod-10 check digits. |
| `computeEan13CheckDigit`, `computeUpcaCheckDigit`, `computeItf14CheckDigit`, `computeCode128Checksum`, `calculateMod10CheckDigit` | numeric check-digit helpers | Computes GS1 Mod-10 and Code 128 Mod-103 checksums. |
| `parseBulkBarcodeText`, `validateBarcodeItem`, `buildBulkBarcodeZipEntries` | batch CSV/newline helpers | Parses line-delimited codes and builds filename-to-SVG record maps. |

---

## Scope and Limitations

- **1D symbologies only**: Generates Code 128, EAN-13, UPC-A, Code 39, and ITF-14 vector SVGs (`qrcode` / DataMatrix / PDF417 are separate tools).
- **Pure SVG output**: Does not rasterize PNG/Canvas directly; renders crisp standalone `<svg>` strings usable in SSR, CLI, Node, or DOM.
