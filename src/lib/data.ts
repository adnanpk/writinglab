// English manuscript sample (the service edits English, so this stays English in both UI languages)
export type Seg = { t: string; k: "same" | "del" | "ins"; c?: number };
export const ORIGINAL =
  "The results of this study was shown that the patients which received the treatment had a significant improvment in their recovery, however the reason for that is not clear and need further investigation.";
export const SEGMENTS: Seg[] = [
  { t: "The results of this study ", k: "same" },
  { t: "was shown", k: "del" }, { t: "show", k: "ins", c: 0 },
  { t: " that ", k: "same" },
  { t: "the ", k: "del" },
  { t: "patients ", k: "same" },
  { t: "which", k: "del" }, { t: "who", k: "ins", c: 1 },
  { t: " received the treatment ", k: "same" },
  { t: "had a significant improvment in their recovery", k: "del" },
  { t: "recovered significantly faster", k: "ins", c: 2 },
  { t: ", however", k: "del" }, { t: "; however,", k: "ins", c: 3 },
  { t: " the ", k: "same" },
  { t: "reason for that is not clear", k: "del" },
  { t: "underlying mechanism remains unclear", k: "ins", c: 4 },
  { t: " and ", k: "same" },
  { t: "need", k: "del" }, { t: "requires", k: "ins", c: 5 },
  { t: " further investigation.", k: "same" },
];
export const COMMENTS = [
  "Subject–verb agreement: “results … show”. Present tense is standard for reporting findings.",
  "Use “who” (not “which”) when the antecedent is people.",
  "Tightened for concision and to state the finding directly (“recovered significantly faster”). Please confirm this matches your data.",
  "“However” joining two clauses needs a semicolon before and a comma after.",
  "“Reason for that” is vague. “Underlying mechanism” is the expected term here. Please confirm the intended meaning.",
  "Subject–verb agreement: the subject “mechanism” is singular, so “requires”.",
];

// Short snippet for the hero (a different sentence from the showcase, so the demos do not repeat).
export const PEEK: Seg[] = [
  { t: "These ", k: "same" },
  { t: "finding", k: "del" }, { t: "findings", k: "ins", c: 0 },
  { t: " suggest that the new method ", k: "same" },
  { t: "are", k: "del" }, { t: "is", k: "ins", c: 1 },
  { t: " more efficient than previous ones.", k: "same" },
];
export const PEEK_NOTES = ["Plural noun after “these”.", "Subject–verb agreement: “method … is”."];

// Second and third excerpts (engineering, social sciences) used by the live-edit loop and the closing mock-up.
export const ENGINEERING: Seg[] = [
  { t: "The proposed controller ", k: "same" },
  { t: "reduce", k: "del" }, { t: "reduces", k: "ins", c: 0 },
  { t: " the settling time by 40% compared ", k: "same" },
  { t: "to", k: "del" }, { t: "with", k: "ins", c: 1 },
  { t: " the baseline", k: "same" },
  { t: ", however", k: "del" }, { t: "; however,", k: "ins", c: 2 },
  { t: " the overshoot ", k: "same" },
  { t: "were", k: "del" }, { t: "was", k: "ins", c: 3 },
  { t: " not eliminated completely.", k: "same" },
];
export const SOCIAL: Seg[] = [
  { t: "Participants ", k: "same" },
  { t: "was", k: "del" }, { t: "were", k: "ins", c: 0 },
  { t: " asked to rate ", k: "same" },
  { t: "there", k: "del" }, { t: "their", k: "ins", c: 1 },
  { t: " satisfaction on a five-point scale, which ", k: "same" },
  { t: "indicate", k: "del" }, { t: "indicates", k: "ins", c: 2 },
  { t: " generally positive attitudes.", k: "same" },
];
