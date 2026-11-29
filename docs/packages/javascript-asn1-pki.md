# asn1-pki (TypeScript / JavaScript)

`asn1-pki` is a zero-dependency TypeScript/ESM library and CLI for decoding and encoding **ASN.1 DER**, inspecting **X.509 certificates** and **PKCS#10 CSRs** (PEM/DER), running **CA/Browser Forum** baseline lint checks, matching SPKI keys, and generating CSRs via standard **WebCrypto** (`SubtleCrypto`).

- **npm**: [`asn1-pki`](https://www.npmjs.com/package/asn1-pki)
- **JSR**: [`@sunasty/asn1-pki`](https://jsr.io/@sunasty/asn1-pki)
- **Source Code**: [GitHub `sunasty-labs/asn1-pki`](https://github.com/sunasty-labs/asn1-pki)
- **Agent Skill (`agentskills.io`)**: `npx skills add sunasty-labs/skills --skill asn1-pki`
- **Live Browser Tool**: [sunasty.com/csr-decoder/](https://sunasty.com/csr-decoder/)
- **License / Runtime**: MIT · Zero dependencies · Node.js 18+, Deno, Bun, Web Workers, Browsers

---

## Installation

```bash
npm install asn1-pki
# or via JSR
npx jsr add @sunasty/asn1-pki
```

---

## Programmatic Usage

### Decode X.509 Certificates and PKCS#10 CSRs

```ts
import {
  SAMPLE_CERT_PEM,
  SAMPLE_CSR_PEM,
  decodePkiInput,
  computeFingerprints,
  matchPkiArtifacts,
} from 'asn1-pki';

const [cert] = decodePkiInput(SAMPLE_CERT_PEM);
console.log(cert.kind, cert.subject.formatted, cert.sans);
console.log('CA/B Forum warnings:', cert.warnings);

const fp = await computeFingerprints(cert.derBytes, cert.publicKey.spkiDerBytes);
console.log(fp.sha256Hex, fp.spkiSha256Hex);

const [csr] = decodePkiInput(SAMPLE_CSR_PEM);
const match = await matchPkiArtifacts([
  { label: 'Certificate', pemOrDer: SAMPLE_CERT_PEM },
  { label: 'CSR', pemOrDer: SAMPLE_CSR_PEM },
]);
console.log(csr.publicKey, match);
```

### Generate a PKCS#10 CSR with WebCrypto

```ts
import { generateCsrWithWebCrypto } from 'asn1-pki';

const generated = await generateCsrWithWebCrypto({
  commonName: 'api.example.com',
  sans: ['api.example.com', '*.example.com'],
  organization: 'Example Corp',
  organizationalUnit: 'Platform',
  locality: 'Paris',
  state: 'IDF',
  country: 'FR',
  algorithm: 'ECDSA-P256', // 'RSA-2048' | 'RSA-4096' | 'ECDSA-P256' | 'ECDSA-P384'
});

console.log(generated.csrPem);
console.log(generated.openSslCommand);
```

---

## CLI Usage

```bash
npx asn1-pki certificate.pem
npx asn1-pki certificate.der --json
npx asn1-pki --sample csr --json
npx asn1-pki --sample cert --json
cat request.csr | npx asn1-pki --stdin --json
```

---

## Exported API Reference

### PKI Inspector, Linter & CSR Builder

| Function | Signature | Description |
| :--- | :--- | :--- |
| `decodePkiInput` | `(input: string \| Uint8Array, nowMs?: number) => DecodedPkiArtifact[]` | Auto-detects one or more PEM blocks or DER binary artifacts (`certificate` or `csr`) and runs CA/B Forum checks. |
| `lintPkiArtifact` | `(kind, subject, sans, publicKey, signatureAlgorithm, validityDaysTotal) => CabLintWarning[]` | Reports `RSA_KEY_TOO_SMALL`, `DEPRECATED_SHA1`, `CN_MISSING_FROM_SAN`, and `VALIDITY_TOO_LONG`. |
| `generateCsrWithWebCrypto` | `(input: CsrGenerateInput, subtle?: SubtleCrypto) => Promise<{ csrPem, csrDer, privateKeyPem, publicKeySpkiDer, openSslCommand }>` | Generates a PKCS#8 private key and signed PKCS#10 CSR via WebCrypto. |
| `computeFingerprints` | `(derBytes: Uint8Array, spkiDerBytes: Uint8Array, subtle?: SubtleCrypto) => Promise<PkiFingerprints>` | Computes `sha256Hex`, `sha1Hex`, and `spkiSha256Hex`. |
| `extractSpkiBytesFromPemOrDer` | `(input: string \| Uint8Array) => Uint8Array` | Extracts SubjectPublicKeyInfo DER bytes from CSRs, X.509 certificates, or raw SPKI keys. |
| `matchPkiArtifacts` | `(items: ReadonlyArray<{ label: string; pemOrDer: string \| Uint8Array }>, subtle?) => Promise<{ allMatch: boolean; entries }>` | Compares SPKI SHA-256 hashes across certificates, CSRs, public keys, and unencrypted private keys. |
| `buildOpenSslReqCommand` | `(input: CsrGenerateInput) => string` | Builds the equivalent `openssl req` shell command for a CSR config. |

### Low-Level ASN.1 DER Primitives & PEM Helpers

- Decoding: `parseDerTree`, `parseDerNode`, `decodeOid`, `resolveOidName`, `decodeAsn1Time`, `OID_DICTIONARY`, `extractPemBlocks`, `autoDetectPemOrDer`
- Encoding: `encodeDerTlv`, `encodeDerLength`, `encodeDerSequence`, `encodeDerSet`, `encodeDerInteger`, `encodeDerBitString`, `encodeDerOctetString`, `encodeDerNull`, `encodeDerOid`, `encodeDerUtf8String`, `encodeDerPrintableString`, `encodeDerIa5String`, `encodeDerUtcTime`, `encodeDerContextTag`, `encodeOid`, `encodePemBlock`, `rawEcdsaSignatureToDer`

---

## Scope and Limitations

- **Certificate chain trust & revocation**: Decodes X.509 fields, SANs, Key Usage, and CA/B Forum lints; does **not** perform network OCSP/CRL fetches or OS root-store chain verification.
- **Encrypted PKCS#8 keys**: Does not decrypt passphrase-protected `ENCRYPTED PRIVATE KEY` PEM blocks.
- **WebCrypto requirement**: `generateCsrWithWebCrypto` and `computeFingerprints` require standard WebCrypto (`globalThis.crypto.subtle`, available in Node.js 18+ and modern browsers).
