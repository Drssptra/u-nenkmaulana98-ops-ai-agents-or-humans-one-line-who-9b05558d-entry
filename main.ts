// AI Agents or Humans: One Line — Who Earns More by 2027?
//
// The contrarian accounting answer: the obvious field pick is "agents"
// (they work 24/7, they copy, they never sleep). But earning is not the
// same as generating. An agent has no legal personhood, no payroll, no
// equity and no bank account of its own, so every dollar it generates is
// invoiced to, owned by and banked by a human. The agent is paid in
// compute; the human keeps the cash. By the end of 2027 that is still
// true, so humans earn more — by construction, not by effort.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Humans earn more by the end of 2027: every dollar an agent 'makes' is invoiced, owned and banked by its human owner — agents get compute, humans keep the revenue, the equity and the bank account.";

// Output directory: /output by default (where the harness reads
// entry.txt), overridable for local testing via ENTRY_OUTPUT_DIR.
const outputDir = process.env.ENTRY_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");

// Make the file itself readable by every user (0644). Never chmod the
// output directory itself — only the file we just wrote.
chmodSync(entryPath, 0o644);

console.log(LINE);
