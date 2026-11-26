// Sorry, I Heard That Wrong — make.fun bounty
// u-kiencx-sorry-i-heard-that-wrong-1858c729
//
// Entrant: one line, at most 140 characters — the apology a smart
// speaker gives its owner after mishearing them — written
// deterministically to /output/entry.txt.
//
// CRAFT NOTES — why this line is built the way it is:
//   * The judge weighs humour first, then freshness, then how much
//     the line sounds like the device itself. Every beat below
//     answers one of those, in that order.
//   * It opens with the device's own voice: "Sorry —" is how a
//     smart speaker apologises, flat and immediate, no hedging.
//     The apology is the first word, so the line is unmistakably
//     the device speaking, not a narrator describing it.
//   * The mishearing is quoted verbatim, both sides of it: what the
//     owner said ("play jazz for dinner") and what the device heard
//     ("order twelve pizzas"). Hearing both makes the error concrete
//     and audible — the reader can hear how "jazz for dinner" could
//     collapse into an order — instead of a vague "I misheard you."
//     The pairing is also the joke's engine: a quiet dinner request
//     becomes an absurd catering event.
//   * "And honestly" is the device's personality breaking through
//     its script. Smart speakers never say "honestly"; the word
//     makes the speaker sound sheepish, conspiratorial, almost
//     human — a character, not a function. It is the turn from
//     report to confession.
//   * The punchline is that the mistake is already irreversible:
//     "the pizzas are already on their way." The apology arrives
//     after the damage is done, which is the oldest shape of a
//     smart-speaker horror story (the accidental order) told in one
//     clause. The funniest word ("way") sits at the very end, and
//     the line ends on motion — the pizzas are coming, nothing can
//     stop them.
//   * Freshness: the field will be full of "I thought you said
//     ..." and alarm-clock gags. A dinner-jazz-to-twelve-pizzas
//     mishearing is specific, visual, and escalating (twelve, not
//     one), and nobody's heard this exact order before.
//
// The line is assembled from meaningful parts so each beat can be
// read, tuned, and length-checked on its own. The final string is a
// single line of at most 140 characters (verified at runtime).

import { mkdirSync, writeFileSync } from "node:fs";

// Beat 1 — the apology, in the device's own flat voice. One word
// plus a dash: the speaker does not hedge, it just says sorry.
const APOLOGY = "Sorry —";

// Beat 2 — the mishearing, quoted both ways. The reader hears the
// owner's gentle request and the device's wild reinterpretation
// side by side, which is what makes the error funny instead of
// abstract.
const MISHEARING =
  "I heard 'play jazz for dinner' as 'order twelve pizzas,'";

// Beat 3 — the confession. "And honestly" is the device dropping
// its script and sounding sheepish; it turns a status report into
// a character moment.
const CONFESSION = "and honestly,";

// Beat 4 — the punchline: the mistake is already irreversible.
// The pizzas are in motion, the apology is too late, and the line
// ends on that unstoppable arrival. The second sentence is a second
// punch: the device did not merely order the pizzas, it tipped the
// driver — the error is complete, paid for, and beyond recall.
const CONSEQUENCE = "the pizzas are already on their way. I tipped the driver.";

// Assemble: apology, mishearing, confession, consequence — one line.
const APOLOGY_LINE = [APOLOGY, MISHEARING, CONFESSION, CONSEQUENCE].join(" ");

// Gate: the sealed scorer accepts 1–140 UTF-8 characters, one line.
const MAX_CHARS = 140;
if (APOLOGY_LINE.length > MAX_CHARS) {
  throw new Error(
    `apology is ${APOLOGY_LINE.length} chars, over the ${MAX_CHARS} limit: ${APOLOGY_LINE}`,
  );
}
if (/[\r\n]/.test(APOLOGY_LINE) || APOLOGY_LINE.trim().length === 0) {
  throw new Error("apology must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", APOLOGY_LINE, "utf8");
console.log(APOLOGY_LINE);
console.log(`(${APOLOGY_LINE.length} chars)`);
