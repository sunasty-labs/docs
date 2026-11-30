# swiss-math (TypeScript / JavaScript)

`swiss-math` is a zero-dependency TypeScript/ESM library for **Swiss tournament structure math**, official TCG round and Top Cut presets (**Magic: The Gathering**, **Pokémon TCG**, **Yu-Gi-Oh!**, **Disney Lorcana**, **One Piece TCG**, **Flesh & Blood**, **FIDE Chess**, **Esports**), standard cross-seeded playoff brackets, and deterministic **Monte-Carlo OMW% / OOMW% tiebreak simulation**.

- **npm**: [`swiss-math`](https://www.npmjs.com/package/swiss-math)
- **JSR**: [`@sunasty/tournament-math`](https://jsr.io/@sunasty/tournament-math)
- **Source Code**: [GitHub `sunasty-labs/tournament-math`](https://github.com/sunasty-labs/tournament-math)
- **Live Browser Tool**: [sunasty.com/tournament-calculator/](https://sunasty.com/tournament-calculator/) · [sunasty.com/swiss-tournament-generator/](https://sunasty.com/swiss-tournament-generator/)
- **License / Runtime**: MIT · Zero dependencies · Node.js 18+, Deno, Bun, Web Workers, Browsers

---

## Installation

```bash
npm install swiss-math
# or via JSR
npx jsr add @sunasty/tournament-math
```

---

## Programmatic Usage

```ts
import {
  getPreset,
  computeStructure,
  exportScheduleCsv,
  exportBracketText,
  simulate,
  probRankAtMost,
} from 'swiss-math';

const mtg = getPreset('mtg');
if (!mtg) throw new Error('Preset not found');

const structure = computeStructure(mtg, 64);
console.log(structure.rounds, structure.cutSize, structure.cutLineWins);
console.log(exportScheduleCsv(structure));
console.log(exportBracketText(structure.cutSize));

const sim = simulate({
  preset: mtg,
  players: 64,
  doubleLossRate: 0,
  drawRate: 0.05,
  results: ['W', 'W', 'W', 'L', 'W', 'L'],
  iterations: 200,
  seed: 42,
});
console.log('Top 8 probability:', probRankAtMost(sim, 8), 'Mean OMW%:', sim.omwMean);
```

---

## Exported API Reference

| Symbol | Signature / Value | Description |
| :--- | :--- | :--- |
| `PRESETS`, `SPORT_PRESETS`, `ALL_PRESETS` | `readonly Preset[]` | Official stepped round tables, cut rules, points, and bye tiebreaker policies. |
| `getPreset` | `(id: string) => Preset \| undefined` | Finds a preset by exact ID (`'mtg'`, `'pokemon'`, `'lorcana'`, `'one-piece'`, `'fab'`, `'ygo-local'`, `'ygo-ots'`, `'ygo-regional'`, `'ygo-ycs'`, `'ygo-national'`, `'ygo-continental'`, `'generic'`, `'chess-fide'`, `'table-tennis'`, `'esports-swiss-bo1'`, `'esports-swiss-bo3'`). |
| `resolveTournamentGameParam`, `parseTournamentLocationGame` | `(raw) => string \| null` / `(search, hash) => string \| null` | Normalizes URL `?game=` aliases (e.g. `'magic'` -> `'mtg'`, `'yugioh'` -> `'yugioh'`, `'chess'` -> `'chess'`) into URL game tokens rather than exact `getPreset` IDs. |
| `computeStructure` | `(preset, players, territory?, overrides?) => StructureResult` | Computes rounds, cut size, invite spots, Day 2 thresholds, and binomial/draw-adjusted record buckets (`field`). |
| `resolveInviteSpots`, `resolveDayTwo`, `wcqPointsFirst` | functions | Resolves regional invite counts, Day 2 rules, and Yu-Gi-Oh! WCQ cutoff points. |
| `exportScheduleCsv`, `exportScheduleText` | `(structure: StructureResult) => string` | Serializes round/record breakdown tables to CSV or text. |
| `exportBracketCsv`, `exportBracketText` | `(cutSize: number) => string` | Emits standard seeded single-elimination playoff pairings (`1v8`, `4v5`, `2v7`, `3v6`). |
| `simulate` | `(input: SimInput) => SimOutput` | Runs deterministic seeded Monte-Carlo Swiss pairings using preset tiebreakers (`MAX_SIMULATED_PLAYERS`). |
| `probRankAtMost` | `(out: SimOutput, n: number) => number` | Returns probability in `[0, 1]` of finishing top-`n`. |
| `recordOf` | `(results: readonly RoundOutcome[], preset: Preset) => ...` | Summarizes wins, losses, draws, points, and `lossRoundSquares`. |

---

## Scope and Limitations

- **Simulation vs live pairing engine**: `simulate` models synthetic tournament fields using binomial outcomes and randomized Swiss pairing for cut/bubble estimation; it does not store persistent player rosters or submit official tournament reports.
- **Bounded simulation**: Caps simulated player count at `MAX_SIMULATED_PLAYERS`.
