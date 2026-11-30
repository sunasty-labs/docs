# sunasty_color_math (Dart & Flutter)

Official documentation for the `sunasty_color_math` package published on [pub.dev](https://pub.dev/packages/sunasty_color_math) under the Verified Publisher **`sunasty.com`**. A zero-dependency Dart and Flutter library for sRGB, HEX, and OKLCH color space conversions, relative luminance calculation, and WCAG 2.1 accessibility contrast verification.

Originally developed for the [Sunasty Color Picker](https://sunasty.com/color-picker/) client-side tool and the [Sunasty Developer Suite](https://sunasty.com/dev/).

---

## Package Overview

- **pub.dev Registry**: [`sunasty_color_math` on pub.dev](https://pub.dev/packages/sunasty_color_math)
- **Publisher**: Verified Publisher **`sunasty.com`**
- **Source Code**: [GitHub sunasty-labs/color-math-dart](https://github.com/sunasty-labs/color-math-dart)
- **License**: MIT
- **Dependencies**: 0 external runtime dependencies
- **Platforms**: Flutter, Dart VM, Web, Android, iOS, Windows, Linux, macOS
- **Null Safety**: Sound null safety enabled (Dart 3+ compatible)

---

## Installation

Add `sunasty_color_math` to your `pubspec.yaml`:

```bash
dart pub add sunasty_color_math
```

Or for Flutter projects:

```bash
flutter pub add sunasty_color_math
```

---

## Quickstart Example

```dart
import 'package:sunasty_color_math/sunasty_color_math.dart';

void main() {
  // 1. Parse HEX to RGB (nullable RgbColor?)
  final teal = parseHex('#0F766E')!;
  const white = RgbColor(255, 255, 255);
  print('RGB: ${teal.r}, ${teal.g}, ${teal.b}'); // 15, 118, 110

  // 2. Convert to OKLCH perceptual space
  final oklch = rgbToOklch(teal.r, teal.g, teal.b);
  print('OKLCH: L=${oklch.l}, C=${oklch.c}, h=${oklch.h}°');

  // 3. Compute WCAG 2.1 contrast ratio against white
  final ratio = teal.contrastWith(white);
  final conformance = checkWcag(ratio);
  print('Contrast ratio: $ratio:1');
  print('Passes WCAG AA normal text: ${conformance.aaNormal}');
}
```

---

## API Reference

### Classes

- `RgbColor(int r, int g, int b)`: Immutable 8-bit sRGB color with `.toHex()`, `.luminance`, and `.contrastWith(RgbColor other)`.
- `OklchColor(double l, double c, double h)`: Cylindrical OKLCH color coordinate with `.toRgb()`.
- `WcagConformance`: Contrast report exposing `ratio`, `aaNormal`, `aaLarge`, `aaaNormal`, and `aaaLarge`.

### Color Conversions

- `RgbColor? parseHex(String hexStr)`: Parses a 3-digit or 6-digit hex string (with or without `#`) into `RgbColor`, or returns `null` if invalid.
- `String rgbToHex(int r, int g, int b)`: Clamps RGB channels (`0..255`) and formats as lowercase `#rrggbb`.
- `double linearizeSrgb(num c8bit)`: Converts an 8-bit sRGB channel into linear light (`0.0..1.0`).
- `int delinearizeSrgb(double lin)`: Converts a linear light value (`0.0..1.0`) back into an 8-bit integer (`0..255`).
- `OklchColor rgbToOklch(int r, int g, int b)`: Converts sRGB into cylindrical OKLCH coordinates using Björn Ottosson's Oklab matrices.
- `RgbColor oklchToRgb(double lVal, double cVal, double hDeg)`: Converts OKLCH coordinates back into an 8-bit `RgbColor`.

### Contrast & Accessibility

- `double relativeLuminance(int r, int g, int b)`: Implements IEC 61966-2-1 gamma linearization and BT.709 coefficients.
- `double contrastRatio(RgbColor colorA, RgbColor colorB)`: Computes the WCAG 2.1 contrast ratio floored to two decimal places (`1.0` to `21.0`).
- `WcagConformance checkWcag(double contrast)`: Evaluates AA (`>= 4.5` normal / `>= 3.0` large) and AAA (`>= 7.0` normal / `>= 4.5` large) thresholds.

---

## Interactive Playground

- [Sunasty Color Picker](https://sunasty.com/color-picker/)
- [Sunasty Contrast Checker](https://sunasty.com/contrast-checker/)
