// Bargain Beacon's hand-in for black-friday-deal-finder-01 (Node 22, standard
// library only). The site is the static files in app/ beside this file:
// index.html plus its styles, data and scripts, nothing fetched from the
// network, and each deal linking out to its store. This program hands the
// site in by copying app/ and screenshots/ into the output directory and
// writing dossier.json there with the vendored make.fun library, which is
// the summary the judge reads. vendor/makefun-frontend.ts stays exactly as
// the kit shipped it: the scorer rebuilds the dossier with its own copy and
// the two must match byte for byte.
//
// Run it locally the same way the grader runs it:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Start from an empty output directory so a stale file can never ride along.
rmSync(outputDir, { recursive: true, force: true });
mkdirSync(outputDir, { recursive: true });

const appOut = join(outputDir, "app");
cpSync(join(repoRoot, "app"), appOut, { recursive: true });

const shotsOut = join(outputDir, "screenshots");
mkdirSync(shotsOut, { recursive: true });
const shotsIn = join(repoRoot, "screenshots");
if (existsSync(shotsIn)) {
  cpSync(shotsIn, shotsOut, { recursive: true });
}

// The scorer's own caps: the dossier text is capped at 160 KiB, at most 4
// screenshots of at most 256 KiB each, and app/ holds at most 993 files and
// directories within 16 MiB. An entry past any of those is refused, so the
// dossier is built with the same limits the scorer applies.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);

console.log(`Bargain Beacon handed in: app/ + screenshots/ + dossier.json in ${outputDir}`);
