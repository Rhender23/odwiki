// Gap items appear on the public page, so they must read as plain missing facts,
// never as working notes about sources, searches, or scope.
const BACK_OFFICE = /\b(searched|opened|could not be|not found|no source|no published|sources?|scope|planned|read|original texts?|own (statement|definition|words))\b/i;

export default function gapWording(ctx) {
  const problems = [];
  for (const e of ctx.entries) {
    for (const g of e.gaps || []) {
      if (BACK_OFFICE.test(g.item)) problems.push(`${e.id}: gap item reads like a working note: "${g.item}". Keep it a short plain claim and move detail to note.`);
    }
  }
  return problems;
}
