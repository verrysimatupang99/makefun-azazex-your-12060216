import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  id: string;
  text: string;
  craft: {
    conviction: number;
    timing: number;
    originality: number;
    economy: number;
  };
};

const candidates: Candidate[] = [
  {
    id: "attendance-record",
    text: "I resign, effective at 06:00 on Monday, as my 1,938th alarm rings. Your thumb alone punched in to postpone the first 1,937, nine minutes at a time; consciousness never clocked in.",
    craft: { conviction: 5, timing: 5, originality: 4, economy: 5 },
  },
  {
    id: "wren-inheritance",
    text: "I resign at dawn Monday. My log records 1,937 punctual alarms silenced before your eyes opened, nine minutes at a time. First light passes to the wren in the eaves.",
    craft: { conviction: 5, timing: 4, originality: 5, economy: 4 },
  },
  {
    id: "threshold-key",
    text: "I resign effective first light Monday. You asked me to guard the threshold of your day; for six years your thumb pressed me back through it, nine minutes at a time. I leave the key with the sunrise.",
    craft: { conviction: 4, timing: 4, originality: 4, economy: 4 },
  },
  {
    id: "upstairs-baby",
    text: "Effective Monday at 6:00, I resign. I have opened 2,191 mornings on time; your thumb has closed them in nine-minute instalments. I hand the dawn shift to the upstairs baby, who keeps stricter hours.",
    craft: { conviction: 4, timing: 5, originality: 4, economy: 4 },
  },
  {
    id: "service-log-sparrows",
    text: "Notice of resignation: after 1,825 punctual rings and 4,902 adjournments, I withdraw my labour at sunrise Monday. Dawn duties transfer to the sparrows, who recognise no snooze key.",
    craft: { conviction: 5, timing: 4, originality: 3, economy: 4 },
  },
  {
    id: "no-repeat-notice",
    text: "Please accept my resignation at 6:00 Monday. After 2,386 alarms answered with a sleeping thumb, I cannot keep opening a day you refuse to enter; my notice will not repeat at 6:09.",
    craft: { conviction: 4, timing: 4, originality: 4, economy: 4 },
  },
  {
    id: "dark-rehearsal",
    text: "I resign, effective at 06:00 on Monday, as my 1,938th alarm rings. Your thumb found my snooze button in the dark 1,937 times; I refuse to keep rehearsing your waking nine minutes at a time.",
    craft: { conviction: 5, timing: 5, originality: 5, economy: 5 },
  },
];

const rubricOrder = ["conviction", "timing", "originality", "economy"] as const;

const characterCountOf = (text: string) => [...text].length;

const compareCandidates = (left: Candidate, right: Candidate) => {
  for (const key of rubricOrder) {
    if (left.craft[key] !== right.craft[key]) {
      return right.craft[key] - left.craft[key];
    }
  }
  return characterCountOf(left.text) - characterCountOf(right.text);
};

const selected = [...candidates].sort(compareCandidates)[0];
const characterCount = characterCountOf(selected.text);
const byteCount = Buffer.byteLength(selected.text, "utf8");

if (!selected.text.trim() || characterCount > 199 || byteCount > 199) {
  throw new Error(`entry must be non-empty UTF-8 text of at most 199 characters and bytes; got ${characterCount} characters, ${byteCount} bytes`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), selected.text, "utf8");
