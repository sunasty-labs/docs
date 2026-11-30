# email-header-forensics (TypeScript / JavaScript)

`email-header-forensics` is a zero-dependency TypeScript/ESM library and CLI for **RFC 5322** email header parsing, **RFC 2047** Q/B encoded-word decoding, `Received` hop latency waterfalls, relay IP classification, **From / Reply-To / Return-Path** mismatch detection, and **SPF / DKIM / DMARC** header diagnostics.

- **npm**: [`email-header-forensics`](https://www.npmjs.com/package/email-header-forensics)
- **JSR**: [`@sunasty/email-headers`](https://jsr.io/@sunasty/email-headers)
- **Source Code**: [GitHub `sunasty-labs/email-header-forensics`](https://github.com/sunasty-labs/email-header-forensics)
- **Agent Skill (`agentskills.io`)**: `npx skills add sunasty-labs/skills --skill email-header-forensics`
- **Live Browser Tool**: [sunasty.com/email-header-analyzer/](https://sunasty.com/email-header-analyzer/)
- **License / Runtime**: MIT · Zero dependencies · Node.js 18+, Deno, Bun, Web Workers, Browsers

---

## Installation

```bash
npm install email-header-forensics
# or via JSR
npx jsr add @sunasty/email-headers
```

---

## Programmatic Usage

```ts
import {
  SAMPLE_EMAIL_HEADER_PASS,
  analyzeEmailHeaders,
  extractRelayIps,
  parseEmailHeaders,
} from 'email-header-forensics';

const report = analyzeEmailHeaders(SAMPLE_EMAIL_HEADER_PASS);
console.log(report.auth); // { spf, dkim, dmarc }
console.log(report.addresses.fromReturnPathMismatch);
console.log(report.waterfall?.totalTransitMs, report.waterfall?.hops);
console.log(report.alignment?.dmarcStatus);

const relays = extractRelayIps(SAMPLE_EMAIL_HEADER_PASS);
console.log(relays); // [{ ip: '...', type: 'public' | 'private' | ... }]

// Strict RFC 5322/2047 bounded parser
const strict = parseEmailHeaders(SAMPLE_EMAIL_HEADER_PASS, 'constrained');
console.log(strict.fields.length, strict.warnings);
```

---

## CLI Usage

```bash
npx email-header-forensics message.eml --json
npx email-header-forensics message.eml --json --rfc
cat message.eml | npx email-header-forensics --stdin --json
```

---

## Exported API Reference

### Forensic & Alignment Functions

| Function | Signature | Description |
| :--- | :--- | :--- |
| `analyzeEmailHeaders` | `(raw: string) => EmailHeaderAnalysis` | Parses unfolded headers, reverses `Received:` chain chronologically, computes hop delays, strips RFC 5322 comments before extracting `Authentication-Results`, compares addresses, and evaluates DMARC alignment. |
| `parseHeaders` | `(raw: string) => HeaderField[]` | Unfolds RFC 5322 continuation lines and stops at the first blank line before body content. |
| `buildReceivedChain` | `(fields: HeaderField[]) => ReceivedChainHop[]` | Parses `Received` headers oldest-first and computes `delayMs` per hop. |
| `computeHopWaterfall` | `(chain: ReceivedChainHop[]) => HopWaterfallSummary` | Computes total transit time, percentages, and bottleneck hop index. |
| `extractAuthResults` | `(fields: HeaderField[]) => AuthResults` | Extracts `spf`, `dkim`, and `dmarc` outcomes after stripping balanced `(...)` comments to prevent comment spoofing. |
| `compareAddresses` | `(fields: HeaderField[]) => AddressComparison` | Compares `From`, `Reply-To`, and `Return-Path` domains using angle-bracket address precedence (`extractAddress`). |
| `evaluateDmarcAlignment` | `(input: DmarcAlignmentInput) => DmarcAlignmentResult` | Computes relaxed/strict SPF and DKIM domain alignment. |
| `extractRelayIps` | `(text: string) => Array<{ ip: string; type: RelayIpType }>` | Extracts deduplicated IPv4/IPv6 relay addresses from header blocks and classifies each IP. |
| `classifyRelayIp` | `(ip: string) => RelayIpType` | Classifies a single IPv4/IPv6 address as `public`, `private`, `loopback`, `link-local`, `cgnat`, or `unknown`. |
| `parseEmailHeaders` | `(input: string, profile?: 'standard' \| 'constrained') => ParsedEmailHeaders` | Strict RFC 5322/2047 linter throwing `EmailHeaderError` on control chars, orphan folds, or size bounds (`EMAIL_HEADER_LIMITS`). |
| `decodeEncodedWords` | `(value: string) => DecodedEncodedWords` | Decodes RFC 2047 Q and Base64 (`B`) encoded words. |

---

## Scope and Limitations

- **Inspects declared headers only**: Performs **zero DNS lookups** and **no cryptographic DKIM RSA/Ed25519 signature verification**. An `"auth.dkim === 'pass'"` result reflects what `Authentication-Results` headers declare, not independent cryptographic proof.
- **Unbounded vs bounded mode**: Use `parseEmailHeaders(raw, 'constrained')` when processing untrusted inputs with strict byte, line-length, and header-count limits (`EMAIL_HEADER_LIMITS`).
