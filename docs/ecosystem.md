# Sunasty Ecosystem & Registries

The Sunasty Labs open-source ecosystem provides zero-dependency MIT libraries, Manifest V3 browser extensions, developer documentation, and agent skills powering [sunasty.com](https://sunasty.com/).

---

## Package Registries

All core mathematical, forensic, parsing, redaction, and barcode engines are open-sourced under the MIT license under [`github.com/sunasty-labs`](https://github.com/sunasty-labs):

| Platform | Package Identifier | Direct Link | Notes / Docs |
| :--- | :--- | :--- | :--- |
| **npm / JSR (EN 16931 / Factur-X)** | `en16931-parser` · `@sunasty/einvoice-parser` | [npmjs.com/package/en16931-parser](https://www.npmjs.com/package/en16931-parser) · [jsr.io/@sunasty/einvoice-parser](https://jsr.io/@sunasty/einvoice-parser) | [API Reference](packages/javascript-en16931-parser.md) · [Technical Note](https://bsulyan.github.io/notes/en16931-factur-x-ubl-xml-parsing/) · [Web Tool](https://sunasty.com/einvoice-viewer/) |
| **npm / JSR (PII Scrubber)** | `pii-scrub` · `@sunasty/pii-redactor` | [npmjs.com/package/pii-scrub](https://www.npmjs.com/package/pii-scrub) · [jsr.io/@sunasty/pii-redactor](https://jsr.io/@sunasty/pii-redactor) | [API Reference](packages/javascript-pii-scrub.md) · [Technical Note](https://bsulyan.github.io/notes/reversible-gdpr-pii-redaction-browser/) · [Web Tool](https://sunasty.com/pii-redactor/) |
| **npm / JSR (Email Forensics)** | `email-header-forensics` · `@sunasty/email-headers` | [npmjs.com/package/email-header-forensics](https://www.npmjs.com/package/email-header-forensics) · [jsr.io/@sunasty/email-headers](https://jsr.io/@sunasty/email-headers) | [API Reference](packages/javascript-email-header-forensics.md) · [Technical Note](https://bsulyan.github.io/notes/rfc5322-email-header-forensics-javascript/) · [Web Tool](https://sunasty.com/email-header-analyzer/) |
| **npm / JSR (ASN.1 & PKI)** | `asn1-pki` · `@sunasty/asn1-pki` | [npmjs.com/package/asn1-pki](https://www.npmjs.com/package/asn1-pki) · [jsr.io/@sunasty/asn1-pki](https://jsr.io/@sunasty/asn1-pki) | [API Reference](packages/javascript-asn1-pki.md) · [Technical Note](https://bsulyan.github.io/notes/zero-dependency-asn1-der-x509-csr-typescript/) · [Web Tool](https://sunasty.com/csr-decoder/) |
| **npm / JSR (HAR Sanitizer)** | `har-clean` · `@sunasty/har-sanitizer` | [npmjs.com/package/har-clean](https://www.npmjs.com/package/har-clean) · [jsr.io/@sunasty/har-sanitizer](https://jsr.io/@sunasty/har-sanitizer) | [API Reference](packages/javascript-har-sanitizer.md) · [Technical Note](https://bsulyan.github.io/notes/client-side-har-sanitization/) |
| **npm / JSR (Tournament Math)** | `swiss-math` · `@sunasty/tournament-math` | [npmjs.com/package/swiss-math](https://www.npmjs.com/package/swiss-math) · [jsr.io/@sunasty/tournament-math](https://jsr.io/@sunasty/tournament-math) | [API Reference](packages/javascript-tournament-math.md) · [Technical Note](https://bsulyan.github.io/notes/swiss-tournament-tiebreak-math/) |
| **npm / JSR (Code 128 SVG)** | `barcode128-svg` · `@sunasty/code128-svg` | [npmjs.com/package/barcode128-svg](https://www.npmjs.com/package/barcode128-svg) · [jsr.io/@sunasty/code128-svg](https://jsr.io/@sunasty/code128-svg) | [API Reference](packages/javascript-code128-svg.md) · [Technical Note](https://bsulyan.github.io/notes/code128-vector-svg-encoding/) |
| **npm / JSR (Color Math)** | `oklch-wcag` · `@sunasty/color-math` | [npmjs.com/package/oklch-wcag](https://www.npmjs.com/package/oklch-wcag) · [jsr.io/@sunasty/color-math](https://jsr.io/@sunasty/color-math) | [API Reference](packages/javascript-color-math.md) · [Web Tool](https://sunasty.com/color-picker/) |
| **npm / JSR (QR Payloads)** | `qr-payload-parser` · `@sunasty/qr-payload` | [npmjs.com/package/qr-payload-parser](https://www.npmjs.com/package/qr-payload-parser) · [jsr.io/@sunasty/qr-payload](https://jsr.io/@sunasty/qr-payload) | [API Reference](packages/javascript-qr-payload.md) · [Web Tool](https://sunasty.com/qr-scan/) |
| **pub.dev (Dart / Flutter)** | `sunasty_color_math` | [pub.dev/packages/sunasty_color_math](https://pub.dev/packages/sunasty_color_math) | [Dart Guide](packages/dart-color-math.md) |
| **PyPI (Python)** | `sunasty-color-math` | [pypi.org/project/sunasty-color-math/](https://pypi.org/project/sunasty-color-math/) | [Python Guide](packages/python-color-math.md) |
| **crates.io (Rust)** | `sunasty-color-math` | [crates.io/crates/sunasty-color-math](https://crates.io/crates/sunasty-color-math) | [docs.rs/sunasty-color-math](https://docs.rs/sunasty-color-math/latest/sunasty_color_math/) |
| **Go Modules** | `github.com/sunasty-labs/color-math-go` | [pkg.go.dev/github.com/sunasty-labs/color-math-go](https://pkg.go.dev/github.com/sunasty-labs/color-math-go) | [Go Guide](packages/go-color-math.md) |
| **Packagist (PHP)** | `sunasty/color-math` | [packagist.org/packages/sunasty/color-math](https://packagist.org/packages/sunasty/color-math) | [PHP Guide](packages/php-color-math.md) |
| **Agent Skills (`agentskills.io`)** | `sunasty-labs/skills` | [github.com/sunasty-labs/skills](https://github.com/sunasty-labs/skills) | `npx skills add sunasty-labs/skills` |
| **Read the Docs** | `sunasty-docs` | [sunasty-docs.readthedocs.io/en/latest/](https://sunasty-docs.readthedocs.io/en/latest/) | [llms.txt](https://sunasty-docs.readthedocs.io/en/latest/llms.txt) |

---

## Browser Extensions (Manifest V3)

Engineered for Chrome, Firefox, and Edge with zero external network requests:

- **[Sunasty QR Code Scanner & Generator](https://github.com/sunasty-labs/qr-scanner)**: Capture visible tabs, scan multi-QR codes with overlapping canvas tiles, and generate vector codes:
  - [Chrome Web Store](https://chromewebstore.google.com/detail/sunasty-qr-code-scanner-g/fbiighpklpogdbnhdapbiijcadhlijcb)
  - [Firefox Add-ons (AMO)](https://addons.mozilla.org/en-US/firefox/addon/sunasty-qr-code-scanner-genera/) ([FR](https://addons.mozilla.org/fr/firefox/addon/sunasty-qr-code-scanner-genera/))
  - [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/sunasty-qr-code-scanner-generator/npbppaegpbeefpfaffjgphjecmgbngab)
- **[Sunasty Color Picker & OKLCH Eyedropper](https://github.com/sunasty-labs/color-picker)**: Pick screen pixels, convert sRGB to OKLCH, and test WCAG 2.1 contrast live:
  - [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/jcjfhbbmbnehefadhmhhegoccbdcfkgm)

---

## Authorship & Governance

Developed and maintained by **Bastien Sulyan** at **[Ulysan Studio](https://ulysan.fr/)** (Strasbourg, France). Engineering notes are published at [bsulyan.github.io](https://bsulyan.github.io/) and [dev.to/bsulyan](https://dev.to/bsulyan).

Governance templates (`CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`) live in [sunasty-labs/.github](https://github.com/sunasty-labs/.github).
