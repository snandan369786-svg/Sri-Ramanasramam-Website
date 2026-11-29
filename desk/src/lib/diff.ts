import type { Field } from "@/lib/docs";

/* Compare the website's current content with a proposed version and describe
   every difference in plain words, for the President's review. */

export type Change = { kind: "changed" | "added" | "removed"; where: string; before?: string; after?: string };

function show(f: Field, v: unknown): string {
  switch (f.kind) {
    case "checkbox":
      return v ? "Yes" : "No";
    case "select":
      return f.options.find((o) => o.value === v)?.label ?? String(v ?? "");
    case "group":
      return Object.entries(f.fields)
        .map(([k, sub]) => {
          const t = show(sub, (v as Record<string, unknown>)?.[k]);
          return t ? `${sub.label}: ${t}` : "";
        })
        .filter(Boolean)
        .join("\n");
    case "list":
      return (Array.isArray(v) ? v : []).map((x) => show(f.of, x)).join("; ");
    default:
      return String(v ?? "");
  }
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

function itemName(f: Field & { kind: "list" }, v: unknown, i: number) {
  const named = f.itemLabel?.(v) ?? (f.of.kind === "text" ? String(v ?? "") : "");
  return named.trim() ? `“${named.trim()}”` : `item ${i + 1}`;
}

export function diffFields(fields: Record<string, Field>, a: unknown, b: unknown, where = ""): Change[] {
  const A = (a ?? {}) as Record<string, unknown>;
  const B = (b ?? {}) as Record<string, unknown>;
  return Object.entries(fields).flatMap(([k, f]) => diffField(f, A[k], B[k], where ? `${where} › ${f.label}` : f.label));
}

function diffField(f: Field, a: unknown, b: unknown, where: string): Change[] {
  if (same(a, b)) return [];
  if (f.kind === "group") return diffFields(f.fields, a, b, where);
  if (f.kind !== "list") return [{ kind: "changed", where, before: show(f, a), after: show(f, b) }];

  // Lists: match unchanged items (longest common subsequence), then pair up
  // a removal followed by an addition as a change to that item.
  const xs = Array.isArray(a) ? a : [];
  const ys = Array.isArray(b) ? b : [];
  const n = xs.length;
  const m = ys.length;
  const L = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = same(xs[i], ys[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);

  const ops: { op: "del" | "add"; i: number; v: unknown }[] = [];
  const out: Change[] = [];
  const flush = () => {
    const dels = ops.filter((o) => o.op === "del");
    const adds = ops.filter((o) => o.op === "add");
    const pairs = Math.min(dels.length, adds.length);
    for (let p = 0; p < pairs; p++) {
      const name = itemName(f, dels[p].v, dels[p].i);
      if (f.of.kind === "group") out.push(...diffFields(f.of.fields, dels[p].v, adds[p].v, `${where} › ${name}`));
      else out.push({ kind: "changed", where: `${where} › ${name}`, before: show(f.of, dels[p].v), after: show(f.of, adds[p].v) });
    }
    for (const d of dels.slice(pairs)) out.push({ kind: "removed", where: `${where} › ${itemName(f, d.v, d.i)}`, before: show(f.of, d.v) });
    for (const x of adds.slice(pairs)) out.push({ kind: "added", where: `${where} › ${itemName(f, x.v, x.i)}`, after: show(f.of, x.v) });
    ops.length = 0;
  };
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && same(xs[i], ys[j])) {
      flush();
      i++;
      j++;
    } else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) {
      ops.push({ op: "add", i: j, v: ys[j++] });
    } else {
      ops.push({ op: "del", i, v: xs[i++] });
    }
  }
  flush();
  return out;
}
