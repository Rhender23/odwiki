// What readers see. Entries are stored with editors' working material (gap notes,
// how each source was consulted, review status). None of that is published.
// Every public output (HTML pages, Markdown twins, JSON, llms-full.txt) takes
// entry text and gaps through these functions, so the rule lives in one place.
//
// Body text: sentences that only describe the research process ("No source read
// names...", "could not be opened") are dropped from the published text. The
// stored entry is unchanged, so reviews stay valid. New entries should not
// contain such sentences in the first place; this is the safety net.

export const PROCESS_SENTENCE = [
  /\bno (?:opened )?sources? (?:read|opened|consulted|seen)\b/i,
  /\bno opened source\b/i,
  /\bno source (?:settles|confirms|names)\b/i,
  /\bthis entry (?:has not|does not|could not)\b/i,
  /\bcould not be (?:opened|located|accessed)\b/i,
  /^searched\b/i,
  /\bwas searched for\b/i,
  /\bsources? (?:read|opened) (?:do|does|did) not\b/i
];

// Split a line into sentences, keeping closing quotes and brackets with their sentence.
const SENTENCE_END = /(?<=[.!?]["”’)\]]?)\s+(?=[A-Z*[“"(])/;

function isProcess(sentence) {
  const plain = sentence.replace(/^\*\*[^*]+\*\*\s*/, '').trim();
  return PROCESS_SENTENCE.some((re) => re.test(plain));
}

export function publicBody(body) {
  return body.split('\n').map((line) => {
    if (!PROCESS_SENTENCE.some((re) => re.test(line))) return line;
    const lead = line.match(/^(\s*(?:[-*+]|\d+\.)\s+|\s*)/)[0];
    const parts = line.slice(lead.length).split(SENTENCE_END);
    const kept = parts.filter((s) => !isProcess(s));
    // A bold run-in heading ("**The name.**") stays with the next kept sentence.
    if (kept.length && parts.length && isProcess(parts[0]) && /^\*\*[^*]+\*\*/.test(parts[0])) {
      kept[0] = `${parts[0].match(/^\*\*[^*]+\*\*/)[0]} ${kept[0]}`;
    }
    return kept.length ? lead + kept.join(' ') : null;
  }).filter((line) => line !== null).join('\n');
}

// Gaps as published: the plain items only. Notes are for editors.
export function publicGaps(e) {
  return (e.gaps || []).map((g) => g.item);
}

// Heading for the gaps section, attributed to the entry's subject.
export function gapsHeading(e) {
  return `Not yet confirmed about ${e.title}`;
}
