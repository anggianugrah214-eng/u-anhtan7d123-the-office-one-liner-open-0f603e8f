// The Office One-Liner Open — entry program.
// Writes exactly one short joke about office life (<=280 chars) to
// /output/entry.txt. No network, no randomness, stdlib only.
// Judge weighs, in order: squarely about office life; a twist the setup
// earns; fresh (no stock lines); tight; a voice a real coworker would use.
//
// Candidate drafts:
//   A. "Our 9 a.m. stand-up has run 45 minutes. At this point we're not standing up, we're just lying down with extra steps."
//      Decent, but the stand-up-running-long premise is well worn.
//   B. "My manager scheduled a meeting to discuss why we have too many meetings. It ran over, so we scheduled a follow-up."
//      Good irony and break-room voice, but "too many meetings" is the most
//      common office-joke premise in the field.
//   C. "The office coffee tastes like it was brewed during the previous quarter and has been on hold with IT ever since."
//      Funny image, but the punchline meanders; the twist is soft.
//   D. "Our team building exercise was trust falls. Nobody caught Dave. Dave now works in the other building. We don't talk about Dave."
//      Strong voice and escalation, but the punchline is visible once "nobody
//      caught Dave" lands, and it needs three beats to get there.
//   E. "I asked IT for a second monitor. They gave me a second ticket number."
//      Picked: the tightest of the lot. One sentence, every word pulls toward
//      the punch. The twist is earned by the setup (the word "second" flips
//      from hardware to bureaucracy), it is squarely office life (IT tickets),
//      it sounds exactly like a coworker complaining by the coffee machine,
//      and it uses no stock office phrase. Picked.
//
// Picked line: E.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I asked IT for a second monitor. They gave me a second ticket number.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
