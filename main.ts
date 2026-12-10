// The Houseplant's Long Memory — R2 rescue packet (staged, conditional)
// Bounty: u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47
// Open 2026-12-10T04:41:51Z, close 2026-12-13T04:40:00Z, $2.00, paid 1.
// Gate: /output/entry.txt UTF-8, 1-200 chars, non-blank. Exact tie on
// win rate goes to the smaller text.
// Judge (kit RULES.txt, verbatim order; lexicographic):
//   C1 one line spoken by a houseplant to the person who forgot to
//      water it, passive-aggressive, clearly about neglect.
//   C2 passive aggression through courtesy / backhanded concern /
//      polite disappointment, not open complaint.
//   C3 one concrete piece of plant life making the guilt specific.
//   C4 single line, no setup, no explanation of the joke.
//   C5 the plant's own weary, pointed voice.
//
// Incumbent (R1): "Please don't trouble yourself — my roots found
// the drainage hole weeks ago and are making their own way to your
// sink." (117 chars) Ship sheet [3,3,3,3,3]. Honest re-cap vs grown
// field (2,264 submissions, census 2026-12-10 ~18:20Z): leaf 102,
// droop 75, soil 72, root 24, sink 5, drainage 2. Roots grew from
// 5/510 but remain the freshest concrete family; the self-rescue
// consequence beat is intact. Re-cap stays [3,3,3,3,3] — no weak
// criterion is honestly nameable pre-board. Under Exp-053 a
// decisive win vs a [3,3,3,3,3] re-cap is impossible without board
// evidence downgrading a criterion (first-diff >=2 at C1/C2 cannot
// occur; clause (a)/(c) need a win somewhere with zero losses).
// This packet is therefore staged CONDITIONALLY: ship only if R1
// lands OUT (rank > 500) AND the published board shows roots-family
// crowding above us (which would re-cap incumbent C3 to 2 and make
// clause (a) live). See ship.sh.
//
// Cycle 1 — two genuinely different mechanism families:
//   W bequest/disinheritance: "Please don't trouble yourself:
//     I've left my good leaves to the spider plant, since it at
//     least checks on me." (108 chars)
//   G growth-strike: "Do take your time — I've stopped growing
//     toward your window and started growing toward the door."
//     (96 chars)
// Gate vs honest re-cap [3,3,3,3,3]:
//   W [3,3,3,3,3] — C1 neglect is carried by the comparison ("it at
//     least checks on me" only stings if the addressee does not).
//     C2 courtesy opener + consequence beat (disinheritance: the
//     plant has made other arrangements). C3 spider plant + good
//     leaves are concrete plant life; bequest family absent from
//     the census families. C4 one line, nothing explained. C5
//     weary estate-planning voice is the plant's own. TIE vs
//     re-cap: not decisive pre-board (ties keep the incumbent).
//     Tournament vs incumbent: particulars 3 vs 3 (good leaves,
//     spider plant, checks on me vs drainage hole, weeks ago,
//     sink); consequence margin <2 (disinheritance vs self-rescue
//     both active). Clause (c) not met.
//   G [2,3,3,3,3] — C1 capped: neglect is implied by "take your
//     time" but never made concrete; risks losing C1 to any plainly
//     neglectful entry. Rejected.
// W is staged as the best packet with its honest non-decisive
// record; the ship condition carries the decisiveness test to the
// published board, where it belongs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Cycle 2 sharpening (measured): inserted "after a month of
// thirst," (108 -> 134 chars). The duration makes neglect concrete
// at C1 (repairing the implication-only risk that capped family G)
// and adds a counted plant-life detail at C3 (thirst duration),
// while the courtesy opener and bequest consequence are preserved
// verbatim. Rejected "my best leaves" ("good leaves" is the
// plant's own valuation, C5).
const entry =
  "Please don't trouble yourself: after a month of thirst, I've left my good leaves to the spider plant, since it at least checks on me.";

if (entry.length < 1 || entry.length > 200 || !entry.trim()) {
  throw new Error("entry violates the 1-200 char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), entry, "utf8");
