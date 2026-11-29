# pii-scrub (TypeScript / JavaScript)

`pii-scrub` is a zero-dependency TypeScript/ESM library and CLI for deterministic, reversible PII (Personally Identifiable Information) detection, tokenization, and GDPR redaction across plain text, JSON, CSV, and bounding boxes.

- **npm**: [`pii-scrub`](https://www.npmjs.com/package/pii-scrub)
- **JSR**: [`@sunasty/pii-redactor`](https://jsr.io/@sunasty/pii-redactor)
- **Source Code**: [GitHub `sunasty-labs/pii-scrub`](https://github.com/sunasty-labs/pii-scrub)
- **Agent Skill (`agentskills.io`)**: `npx skills add sunasty-labs/skills --skill pii-scrub`
- **Live Browser Tool**: [sunasty.com/pii-redactor/](https://sunasty.com/pii-redactor/)
- **License / Runtime**: MIT · Zero dependencies · Node.js 18+, Deno, Bun, Web Workers, Browsers

---

## Installation

```bash
npm install pii-scrub
# or via JSR
npx jsr add @sunasty/pii-redactor
```

---

## Programmatic Usage

```ts
import {
  redactPiiText,
  restorePiiTokens,
  redactStructuredDataPii,
  detectRegionalIds,
} from 'pii-scrub'; // or '@sunasty/pii-redactor' on JSR

const prompt = 'Refund alice@example.com on IBAN FR76 3000 6000 0112 3456 7890 189.';
const { redactedText, tokenMap, countsByCategory } = redactPiiText(prompt, {
  customTerms: ['Acme Corp'],
});

console.log(redactedText);
// "Refund [EMAIL_1] on IBAN [IBAN_1]."

const restored = restorePiiTokens('Approved transfer to [EMAIL_1] ([IBAN_1]).', tokenMap);
console.log(restored, countsByCategory);

const csvResult = redactStructuredDataPii('name,email\nAlice,alice@example.com', 'csv', {
  sensitiveFields: ['name'],
});
console.log(csvResult.redacted);

const nationalIds = detectRegionalIds('Steuer-ID: 86095742719', ['DE_STEUER_ID']);
```

---

## CLI Usage

Scrubbing via stdin/stdout keeps sensitive text out of shell history and LLM contexts:

```bash
npx pii-scrub prompt.txt
npx pii-scrub prompt.txt --style redacted --regional --json
npx pii-scrub data.csv --format csv --categories EMAIL,IBAN,CARD
npx pii-scrub --stdin < secret.txt > clean.txt
npx pii-scrub --stdin --format csv < records.csv > clean-records.csv
```

Options: `--style token|redacted`, `--format text|csv|json`, `--categories EMAIL,IBAN,CARD,IPV4,PHONE,SSN`, `--regional`, `--json`, `--stdin` (or `-`).

---

## Exported API Reference

### Core Functions & Constants

| Symbol | Signature / Value | Description |
| :--- | :--- | :--- |
| `redactPiiText` | `(text: string, options?: PiiRedactionOptions) => PiiRedactionResult` | Detects and replaces selected categories and literal `customTerms` with `[CATEGORY_N]` / `[TERM_N]` or `[REDACTED]`; throws `RangeError` if input exceeds `PII_MAX_TEXT_BYTES`. |
| `restorePiiTokens` | `(text: string, tokenMap: Readonly<Record<string, string>>) => string` | Reverses `[EMAIL_N]`, `[IBAN_N]`, `[CARD_N]`, `[IPV4_N]`, `[PHONE_N]`, `[SSN_N]`, `[FIELD_N]`, and `[TERM_N]` placeholders back to original values from `tokenMap`. |
| `redactStructuredDataPii` | `(content: string, format: 'json' \| 'csv', options?: PiiRedactionOptions & { sensitiveFields?: readonly string[] }) => StructuredPiiResult` | Scrubs JSON string leaves and CSV cells without breaking escaping or structure; throws `RangeError` above `PII_MAX_TEXT_BYTES`. |
| `detectRegionalIds` | `(text: string, regions?: readonly RegionalIdKind[]) => RegionalIdMatch[]` | Detects and checksum-validates `FR_NIR`, `UK_NINO`, `ES_DNI`, `DE_STEUER_ID`, and `CA_SIN`. |
| `isValidLuhn` | `(digits: string) => boolean` | Payment card Luhn checksum validator. |
| `isValidIbanMod97` | `(iban: string) => boolean` | ISO 13616 / Mod-97-10 IBAN validator. |
| `isValidIpv4Address` | `(ip: string) => boolean` | Strict IPv4 validator rejecting leading zeros and out-of-range octets. |
| `validateEsDniNie`, `validateDeSteuerId`, `validateCaSin` | `(val: string) => boolean` | National ID checksum validators. |
| `maskSensitiveString`, `maskIdValue` | `(val: string, visibleTail?: number) => string` | Masks identifiers leaving trailing characters visible (`maskIdValue` preserves 3). |
| `maskBoundingBox` | `(box: BoundingBox, imageWidth: number, imageHeight: number) => ClampedBoundingBox` | Clamps coordinate rectangles for image/Canvas redaction workflows. |
| `PII_CATEGORIES`, `REGIONAL_ID_KINDS`, `PII_PATTERN_SOURCES` | constants | Default entity categories (`EMAIL`, `IBAN`, `CARD`, `IPV4`, `PHONE`, `SSN`), regional IDs, and regex sources. |
| `PII_MAX_TEXT_BYTES` | `10485760` (`10 MiB`) | Upper byte limit per call enforced via `RangeError`. |

### Key Interfaces

- `PiiRedactionOptions`: `{ categories?: readonly PiiCategory[]; maskStyle?: 'token' | 'redacted'; customTerms?: readonly string[] }`
- `PiiRedactionResult`: `{ redactedText: string; tokenMap: Record<string, string>; entries: PiiTokenEntry[]; totalRedactions: number; countsByCategory: Record<PiiCategory, number> }`
- `StructuredPiiResult`: `{ redacted: string; totalRedactions: number; tokenMap: Record<string, string>; entries: PiiTokenEntry[]; countsByCategory: Record<PiiCategory, number> }`

---

## Scope and Limitations

- **Pattern & checksum driven (not NER)**: Relies on structural patterns and Mod-10/Mod-97/national checksums rather than ML named-entity recognition; unconstrained free-text person names or postal addresses require literal `customTerms?: readonly string[]`.
- **Zero network / zero persistence**: Token maps live strictly in memory (`tokenMap`) and are never logged or transmitted.
