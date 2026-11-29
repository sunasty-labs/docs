# har-clean (TypeScript / JavaScript)

`har-clean` is a zero-dependency TypeScript/ESM library and CLI for **HAR 1.2** whitelist privacy sanitization, forensic secret inventory, bounded JSON parsing, waterfall timing analysis, and cURL command extraction.

- **npm**: [`har-clean`](https://www.npmjs.com/package/har-clean)
- **JSR**: [`@sunasty/har-sanitizer`](https://jsr.io/@sunasty/har-sanitizer)
- **Source Code**: [GitHub `sunasty-labs/har-sanitizer`](https://github.com/sunasty-labs/har-sanitizer)
- **Agent Skill (`agentskills.io`)**: `npx skills add sunasty-labs/skills --skill har-clean`
- **Live Browser Tool**: [sunasty.com/har-sanitizer/](https://sunasty.com/har-sanitizer/)
- **License / Runtime**: MIT · Zero dependencies · Node.js 18+, Deno, Bun, Web Workers, Browsers

---

## Installation

```bash
npm install har-clean
# or via JSR
npx jsr add @sunasty/har-sanitizer
```

---

## Programmatic Usage

```ts
import {
  inspectHar,
  buildSafeDefaultPolicy,
  sanitizeHar,
  computeWaterfallSummary,
  generateCurlCommand,
} from 'har-clean';

const inspection = inspectHar(harJsonString);
console.log('Domains:', inspection.domains);
console.log('Locations:', inspection.totalLocations);

const policy = buildSafeDefaultPolicy(harJsonString, {
  retainPaths: true,
  retainTimes: false,
});

const result = sanitizeHar(harJsonString, policy);
console.log('Removals:', result.report.removals.length);
console.log('Total ms:', result.summary.wf.totalDuration);
console.log('First cURL:', result.summary.topEntries[0]?.curl);
```

---

## CLI Usage

```bash
npx har-clean trace.har -o clean.har
npx har-clean trace.har --domains api.example.com --retain-paths --report audit.json -o clean.har
npx har-clean trace.har --inspect
cat trace.har | npx har-clean - > clean.har
```

Options: `-o/--out <file>`, `--domains <list>`, `--retain-paths`, `--retain-times`, `--inspect`, `--report <file>`.

---

## Exported API Reference

| Function / Constant | Signature / Type | Description |
| :--- | :--- | :--- |
| `inspectHar` | `(text: string) => HarInspection` | Parses HAR JSON strictly and inventories domains, entries, and sensitive URL/header/cookie/body paths. |
| `buildSafeDefaultPolicy` | `(harText: string, options?) => HarPolicy` | Builds a restrictive default whitelist policy (`retainPaths=false`, `retainTimes=false`, empty body retention). |
| `sanitizeHar` | `(text: string, policy: HarPolicy) => HarResult` | Reconstructs a clean HAR 1.2 archive from scratch (`{ har, report, before, after, summary }`), omitting cookies, auth headers, and query strings. |
| `harReviewPage` | `(inspection, search: string, page: number) => ...` | Paginates and filters forensic `HarLocation` records. |
| `computeWaterfallSummary` | `(text: string) => HarWaterfallSummary` | Computes normalized entry start times, durations, and stage timings. |
| `generateCurlCommand` | `(entryValue: unknown) => string` | Builds a shell-quoted `curl` command from a HAR entry object. |
| `extractResponsePayloads` | `(text: string) => ExtractedPayload[]` | Lists response payload MIME types, byte sizes, and optional text snippets. |
| `HAR_MAX_BYTES`, `HAR_MAX_ENTRIES`, `HAR_LIMITS`, `HarIssue` | constants & error class | HAR 1.2 limits and semantic error class (`'invalidHar' \| 'tooManyEntries' \| 'invalidPolicy' \| 'retentionBlocked'`). |
| `JSON_LIMITS`, `JsonIssue` | constants & error class | Bounded JSON error class (`'tooLarge' \| 'syntax' \| 'duplicateProperty' \| 'depth' \| 'nodes' \| 'numberLimit'`) thrown on malformed JSON, duplicate keys, `> 30 MiB` payloads, nesting depth `> 60`, or node count `> 1,000,000`. |

---

## Scope and Limitations

- **Whitelist reconstruction vs blacklist regex**: Rebuilds allowed HAR 1.2 fields explicitly; custom vendor extension keys (`_initiator`, custom cookies, auth tokens) are omitted unless explicitly retained by policy (`retainRequestBodies`, `retainResponseBodies`).
- **Bounded parser**: Rejects duplicate JSON object keys, malformed syntax, extreme nesting (`> 60`), and files exceeding `30 MiB` with `JsonIssue`, and HAR 1.2 structural/entry violations (`> 20,000` entries) with `HarIssue`.
