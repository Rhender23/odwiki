// Gaps must stay honest: a gap that names a field must not sit beside a value
// for that field (fill the fact, then remove the gap), and the field must exist
// on this entry type.
export default function gaps(ctx) {
  const problems = [];
  for (const e of ctx.entries) {
    const shape = e.typeDef.schema.shape;
    for (const g of e.gaps || []) {
      if (!g.field) continue;
      if (!(g.field in shape)) problems.push(`${e.file}: gap names field "${g.field}", which this entry type does not have`);
      const v = e[g.field];
      if (v !== undefined && !(Array.isArray(v) && v.length === 0)) {
        problems.push(`${e.file}: gap for "${g.field}" is still listed, but the field now has a value; remove the gap`);
      }
    }
  }
  return problems;
}
