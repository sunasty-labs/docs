# pii-scrub (TypeScript / JavaScript)

`pii-scrub` is a zero-dependency TypeScript/ESM library and CLI for deterministic, reversible PII (Personally Identifiable Information) detection, tokenization, and GDPR redaction across plain text, JSON, CSV, and bounding boxes.

- **npm**: [`pii-scrub`](https://www.npmjs.com/package/pii-scrub)
- **Source Code**: [GitHub `sunasty-labs/pii-scrub`](https://github.com/sunasty-labs/pii-scrub)
- **Agent Skill (`agentskills.io`)**: `npx skills add sunasty-labs/skills --skill pii-scrub`
- **Live Browser Tool**: [sunasty.com/pii-redactor/](https://sunasty.com/pii-redactor/)
- **License / Runtime**: MIT · Zero dependencies · Node.js 18+, Deno, Bun, Web Workers, Browsers

---

## Installation

```bash
npm install pii-scrub
```

---

## Programmatic Usage

```ts
import {
  redactPiiText,
  restorePiiTokens,
  redactStructuredDataPii,
  detectRegionalIds,
} from 'pii-scrub';

const prompt = 'Refund alice@example.com on IBAN FR76 3000 6000 0112 3456 7890 189.';
const { redactedText, tokenMap, countsByCategory } = redactPiiText(prompt);

console.log(redactedText);
// "Refund [EMAIL_1] on IBAN [IBAN_1]."

const restored = restorePiiTokens('Approved transfer to [EMAIL_1] ([IBAN_1]).', tokenMap);
console.log(restored, countsByCategory);

const csvResult = redactStructuredDataPii('name,email\nAlice,alice@example.com', 'csv');
console.log(csvResult.redactedContent);

const nationalIds = detectRegionalIds('Steuer-ID: 12345678903', ['DE_STEUER_ID']);
```

---

## CLI Usage

Scrubbing via stdin/stdout keeps sensitive text out of shell history and LLM contexts:

```bash
npx pii-scrub prompt.txt
npx pii-scrub prompt.txt --style redacted --regional --json
npx pii-scrub data.csv --format csv --categories EMAIL,IBAN,CARD
pii-scrub < secret.txt > clean.txt
```

Options: `--style token|redacted`, `--format text|csv|json`, `--categories EMAIL,IBAN,CARD,IPV4,PHONE,SSN`, `--regional`, `--json`, `--stdin`.

---

## Exported API Reference

### Core Functions & Constants

| Symbol | Signature / Value | Description |
| :--- | :--- | :--- |
| `redactPiiText` | `(text: string, options?: PiiRedactionOptions) => PiiRedactionResult` | Detects and replaces selected categories with `[CATEGORY_N]` or `[REDACTED]`; rejects/clamps above `PII_MAX_TEXT_BYTES`. |
| `restorePiiTokens` | `(text: string, tokenMap: Readonly<Record<string, string>>) => string` | Reverses `[CATEGORY_N]` placeholders back to original values from `tokenMap`. |
| `redactStructuredDataPii` | `(content: string, format: 'json' \| 'csv', options?: PiiRedactionOptions & { delimiter?: string }) => StructuredPiiResult` | Scrubs JSON string leaves and CSV cells without breaking escaping or structure. |
| `detectRegionalIds` | `(text: string, regions?: readonly RegionalIdKind[]) => RegionalIdMatch[]` | Detects and checksum-validates `FR_NIR`, `UK_NINO`, `ES_DNI`, `DE_STEUER_ID`, and `CA_SIN`. |
| `isValidLuhn` | `(digits: string) => boolean` | Payment card Luhn checksum validator. |
| `isValidIbanMod97` | `(iban: string) => boolean` | ISO 13616 / Mod-97-10 IBAN validator. |
| `isValidIpv4Address` | `(ip: string) => boolean` | Strict IPv4 validator rejecting leading zeros and out-of-range octets. |
| `validateEsDniNie`, `validateDeSteuerId`, `validateCaSin` | `(val: string) => boolean` | National ID checksum validators. |
| `maskIdValue` | `(val: string) => string` | Masks an identifier while keeping only minimal trailing/edge characters. |
| `maskBoundingBox` | `(box: BoundingBox, imageWidth: number, imageHeight: number) => ClampedBoundingBox` | Clamps coordinate rectangles for image/Canvas redaction workflows. |
| `PII_CATEGORIES` | `['EMAIL', 'IBAN', 'CARD', 'IPV4', 'PHONE', 'SSN']` | Default built-in entity categories. |
| `PII_MAX_TEXT_BYTES` | `number` | Upper input guard per call (`redactPiiText` returns `clamped: true` if exceeded). |

### Key Interfaces

- `PiiRedactionOptions`: `{ categories?: readonly PiiCategory[]; customPatterns?: readonly string[]; maskStyle?: 'token' | 'redacted'; seedOffset?: number }`
- `PiiRedactionResult`: `{ redactedText: string; tokenMap: Record<string, string>; tokens: PiiTokenEntry[]; countsByCategory: Record<string, number>; totalRedacted: number; inputBytes: number; clamped: boolean }`

---

## Scope and Limitations

- **Pattern & checksum driven (not NER)**: Relies on structural patterns and Mod-10/Mod-97/national checksums rather than ML named-entity recognition; unconstrained free-text person names or postal addresses require `customPatterns`.
- **Zero network / zero persistence**: Token maps live strictly in memory (`tokenMap`) and are never logged or transmitted.
