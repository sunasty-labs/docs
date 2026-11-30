# Sunasty Labs Developer Documentation

Welcome to the official developer documentation and technical architecture reference for **Sunasty Labs** zero-dependency open-source libraries, client-side algorithms, and 246 browser-local tools across 32 languages.

## The Zero-Knowledge Client-Side Philosophy

Sunasty is designed around a strict architectural invariant: **all computation is performed entirely on the client's device**.

Whether parsing Factur-X/UBL electronic invoices, scrubbing GDPR PII, inspecting email headers, decoding ASN.1/DER X.509 certificates, stripping EXIF/C2PA/HAR secrets, rendering vector barcodes, or computing OKLCH contrast ratios, zero bytes of user data leave the browser or server process.

## Open-Source Packages Overview

All core parsing, validation, sanitization, and mathematical engines are published under the **MIT license** across npm, JSR, PyPI, crates.io, pub.dev, Packagist, and Go Modules:

| Package | Focus | Registries & Source | Reference |
| :--- | :--- | :--- | :--- |
| **`en16931-parser`** | Factur-X / ZUGFeRD / XRechnung CII & UBL 2.1 XML parser, XXE guard, math check, CLI | [npm](https://www.npmjs.com/package/en16931-parser) · [JSR](https://jsr.io/@sunasty/einvoice-parser) · [GitHub](https://github.com/sunasty-labs/en16931-parser) | [Docs](packages/javascript-en16931-parser.md) |
| **`pii-scrub`** | Reversible GDPR PII redactor (IBAN, Luhn cards, IPv4, emails, phones, regional IDs) & CSV/JSON scrubber | [npm](https://www.npmjs.com/package/pii-scrub) · [JSR](https://jsr.io/@sunasty/pii-redactor) · [GitHub](https://github.com/sunasty-labs/pii-scrub) | [Docs](packages/javascript-pii-scrub.md) |
| **`email-header-forensics`** | RFC 5322/2047 header parser, `Received` hop latency waterfall, SPF/DKIM/DMARC & CLI | [npm](https://www.npmjs.com/package/email-header-forensics) · [JSR](https://jsr.io/@sunasty/email-headers) · [GitHub](https://github.com/sunasty-labs/email-header-forensics) | [Docs](packages/javascript-email-header-forensics.md) |
| **`asn1-pki`** | ASN.1/DER parser & encoder, X.509 & PKCS#10 CSR inspector, CA/B Forum linter, WebCrypto CSR | [npm](https://www.npmjs.com/package/asn1-pki) · [JSR](https://jsr.io/@sunasty/asn1-pki) · [GitHub](https://github.com/sunasty-labs/asn1-pki) | [Docs](packages/javascript-asn1-pki.md) |
| **`har-clean`** | Whitelist HAR 1.2 privacy sanitizer, forensic inspector, waterfall & cURL generator | [npm](https://www.npmjs.com/package/har-clean) · [JSR](https://jsr.io/@sunasty/har-sanitizer) · [GitHub](https://github.com/sunasty-labs/har-sanitizer) | [Docs](packages/javascript-har-sanitizer.md) |
| **`swiss-math`** | Swiss tournament rounds, TCG cut presets & Monte-Carlo tiebreak simulator | [npm](https://www.npmjs.com/package/swiss-math) · [JSR](https://jsr.io/@sunasty/tournament-math) · [GitHub](https://github.com/sunasty-labs/tournament-math) | [Docs](packages/javascript-tournament-math.md) |
| **`barcode128-svg`** | 1D barcode encoder & SVG generator (Code 128 B/C, EAN-13, UPC-A, Code 39, ITF-14) | [npm](https://www.npmjs.com/package/barcode128-svg) · [JSR](https://jsr.io/@sunasty/code128-svg) · [GitHub](https://github.com/sunasty-labs/code128-svg) | [Docs](packages/javascript-code128-svg.md) |
| **`oklch-wcag`** | sRGB, HEX, HSL & OKLCH color conversions + WCAG 2.1 contrast & quantization | [npm](https://www.npmjs.com/package/oklch-wcag) · [JSR](https://jsr.io/@sunasty/color-math) · [GitHub](https://github.com/sunasty-labs/color-math) | [Docs](packages/javascript-color-math.md) |
| **`qr-payload-parser`** | Wi-Fi, vCard & RFC 6238 TOTP QR payload parser + WebCrypto generator | [npm](https://www.npmjs.com/package/qr-payload-parser) · [JSR](https://jsr.io/@sunasty/qr-payload) · [GitHub](https://github.com/sunasty-labs/qr-payload) | [Docs](packages/javascript-qr-payload.md) |
| **`sunasty-color-math`** | Python 3.8+ sRGB, OKLCH & WCAG 2.1 contrast math | [PyPI](https://pypi.org/project/sunasty-color-math/) | [Docs](packages/python-color-math.md) |
| **`sunasty-color-math`** | Rust 2021 sRGB, OKLCH & WCAG 2.1 contrast math | [crates.io](https://crates.io/crates/sunasty-color-math) · [docs.rs](https://docs.rs/sunasty-color-math/latest/sunasty_color_math/) · [GitHub](https://github.com/sunasty-labs/color-math-rs) | [Docs](packages/rust-color-math.md) |
| **`sunasty_color_math`** | Dart 3 / Flutter sRGB, OKLCH & WCAG 2.1 contrast | [pub.dev](https://pub.dev/packages/sunasty_color_math) · [GitHub](https://github.com/sunasty-labs/color-math-dart) | [Docs](packages/dart-color-math.md) |
| **`sunasty-labs/color-math-go`** | Go 1.21+ sRGB, OKLCH & WCAG 2.1 contrast | [pkg.go.dev](https://pkg.go.dev/github.com/sunasty-labs/color-math-go) · [GitHub](https://github.com/sunasty-labs/color-math-go) | [Docs](packages/go-color-math.md) |
| **`sunasty/color-math`** | PHP 8.1+ Composer sRGB, OKLCH & WCAG 2.1 contrast | [Packagist](https://packagist.org/packages/sunasty/color-math) · [GitHub](https://github.com/sunasty-labs/color-math-php) | [Docs](packages/php-color-math.md) |

## Agent Skills & Machine-Readable Documentation

- **Declarative Agent Skills (`agentskills.io`)**: [`sunasty-labs/skills`](https://github.com/sunasty-labs/skills) (`npx skills add sunasty-labs/skills`)
- **Documentation Indexes**: [`llms.txt`](https://sunasty-docs.readthedocs.io/en/latest/llms.txt) · [`llms-full.txt`](https://sunasty-docs.readthedocs.io/en/latest/llms-full.txt)

## Interactive Web Suites

The engines documented here power client-side utilities at [sunasty.com](https://sunasty.com/):

- **[E-Invoice Viewer (Factur-X / ZUGFeRD / XRechnung)](https://sunasty.com/einvoice-viewer/)**
- **[PII Redactor](https://sunasty.com/pii-redactor/)**
- **[Email Header Analyzer](https://sunasty.com/email-header-analyzer/)**
- **[SSL/TLS CSR & X.509 Decoder](https://sunasty.com/csr-decoder/)**
- **[HAR Sanitizer](https://sunasty.com/har-sanitizer/)**
- **[Tournament Calculator](https://sunasty.com/tournament-calculator/)** & **[Swiss Tournament Generator](https://sunasty.com/swiss-tournament-generator/)**
- **[Barcode Generator](https://sunasty.com/barcode-generator/)**
- **[Color Picker](https://sunasty.com/color-picker/)** & **[Contrast Checker](https://sunasty.com/contrast-checker/)**
- **[QR Code Scanner](https://sunasty.com/qr-scan/)** & **[QR Generator](https://sunasty.com/qr-code/)**
