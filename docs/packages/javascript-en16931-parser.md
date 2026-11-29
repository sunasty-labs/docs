# en16931-parser (TypeScript / JavaScript)

`en16931-parser` is a zero-dependency TypeScript/ESM library and CLI for parsing and arithmetically validating **EN 16931**, **Factur-X**, **ZUGFeRD** (UN/CEFACT CII `CrossIndustryInvoice`), and **XRechnung / Peppol** (OASIS UBL 2.1 `Invoice` and `CreditNote`) electronic invoices.

- **npm**: [`en16931-parser`](https://www.npmjs.com/package/en16931-parser)
- **JSR**: [`@sunasty/einvoice-parser`](https://jsr.io/@sunasty/einvoice-parser)
- **Source Code**: [GitHub `sunasty-labs/en16931-parser`](https://github.com/sunasty-labs/en16931-parser)
- **Agent Skill (`agentskills.io`)**: `npx skills add sunasty-labs/skills --skill en16931-parser`
- **Live Browser Tool**: [sunasty.com/einvoice-viewer/](https://sunasty.com/einvoice-viewer/)
- **License / Runtime**: MIT · Zero dependencies · Node.js 18+, Deno, Bun, Web Workers, Browsers

---

## Installation

```bash
npm install en16931-parser
# or via JSR
npx jsr add @sunasty/einvoice-parser
```

---

## Programmatic Usage

```ts
import {
  SAMPLE_FACTURX_CII_XML,
  parseEinvoiceXml,
  einvoiceLinesToCsv,
  einvoiceToJson,
} from 'en16931-parser';

const result = parseEinvoiceXml(SAMPLE_FACTURX_CII_XML);
if (!result.ok) {
  throw new Error(`${result.errorCode}: ${result.reason}`);
}

const { invoice } = result;
console.log(invoice.standard, invoice.documentKind, invoice.profileLabel);
console.log(invoice.totals.lineTotalAmount, invoice.totals.taxTotal, invoice.totals.grandTotal);
console.log('Arithmetic valid:', invoice.arithmeticCheck.passed);
console.log('IBAN valid:', invoice.payment.ibanValid);

const csv = einvoiceLinesToCsv(invoice, true); // includes UTF-8 BOM for Excel
const json = einvoiceToJson(invoice);
```

### Selecting Embedded XML from a PDF Container

```ts
import { pickEmbeddedEinvoiceXmlAttachment, parseEinvoiceXml } from 'en16931-parser';

// `attachments` can be a Map (e.g. pdfjs-dist `getAttachments()`) or plain record
const embedded = pickEmbeddedEinvoiceXmlAttachment(attachments);
if (embedded) {
  const parsed = parseEinvoiceXml(embedded.xml);
}
```

---

## CLI Usage

```bash
npx en16931-parser invoice.xml
npx en16931-parser --sample cii --json
npx en16931-parser --sample ubl --csv --bom > lines.csv
cat invoice.xml | npx en16931-parser --stdin --json
```

---

## Exported API Reference

### Primary Functions

| Function | Signature | Description |
| :--- | :--- | :--- |
| `parseEinvoiceXml` | `(rawXml: string) => EinvoiceParseResult` | Rejects XXE declarations (`<!DOCTYPE>`, `<!ENTITY>`), detects CII vs UBL 2.1, extracts parties, payment, lines, totals, and runs arithmetic & IBAN Mod-97 checks. |
| `pickEmbeddedEinvoiceXmlAttachment` | `(attachments: PdfAttachmentCollection \| null \| undefined) => { filename: string; xml: string } \| null` | Picks and UTF-8 decodes Factur-X / ZUGFeRD / XRechnung `.xml` attachments from PDF attachment maps. |
| `selectEmbeddedXmlAttachmentCandidate` | `(attachments: PdfAttachmentCollection \| null \| undefined) => { key: string; filename: string; content: Uint8Array \| null } \| null` | Selects the preferred `.xml` candidate before decoding bytes. |
| `decodeEmbeddedXmlBytes` | `(bytes: Uint8Array) => string` | Decodes UTF-8 XML bytes and strips a leading BOM if present. |
| `einvoiceLinesToCsv` | `(invoice: ParsedEinvoice, includeBom?: boolean) => string` | Formats line items as RFC 4180 CSV with optional UTF-8 BOM. |
| `einvoiceToJson` | `(invoice: ParsedEinvoice) => string` | Pretty-prints a `ParsedEinvoice` object as JSON. |
| `normalizeEinvoiceDate` | `(raw: string) => string` | Normalizes `YYYYMMDD` or `YYYY-MM-DD` strings to `YYYY-MM-DD`. |
| `formatIbanDisplay` | `(rawIban: string) => string` | Formats IBAN strings into 4-character groups. |

### Error Codes (`EinvoiceErrorCode`)

- `EMPTY_INPUT`: Input string is empty or whitespace.
- `XXE_BLOCKED`: Document contains `<!DOCTYPE` or `<!ENTITY` declarations (blocked before parsing).
- `INVALID_XML`: Malformed or mismatched XML tag structure.
- `UNSUPPORTED_SCHEMA`: Root element is neither UN/CEFACT `CrossIndustryInvoice` nor OASIS UBL 2.1 `Invoice` / `CreditNote`.

### Return Types

- `EinvoiceParseResult`: Discriminated union:
  - Success: `{ ok: true; invoice: ParsedEinvoice; formattedXml: string }`
  - Failure: `{ ok: false; errorCode: EinvoiceErrorCode; reason: string }`
- `arithmeticCheck`: `{ hasLines, linesSum, expectedTaxBasis, taxBasisDelta, linesMatchTaxBasis, expectedGrandTotal, grandTotalDelta, taxPlusBasisMatchGrandTotal, passed }` (rounding tolerance `0.02`).

---

## Scope and Limitations

- **Zero external XML parser or network access**: Does not expand DTD entities, fetch external schemas, or execute EN 16931 Schematron rules.
- **PDF parsing**: Does not bundle a PDF binary parser; pass attachment maps from `pdfjs-dist` or `pdf-lib` into `pickEmbeddedEinvoiceXmlAttachment`.
- **ESM only**: Exposes named ESM exports (`"type": "module"`).
