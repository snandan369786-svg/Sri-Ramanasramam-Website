"use client";

import { useActionState, useId, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Send, Trash2 } from "lucide-react";
import { propose } from "@/app/actions";
import { docById, normalise, type Field } from "@/lib/docs";
import { diffFields } from "@/lib/diff";
import { ErrorBox } from "@/components/ErrorBox";
import { ChangeList } from "@/components/ChangeList";

type V = unknown;
type Obj = Record<string, unknown>;

function FieldEditor({ f, value, onChange }: { f: Field; value: V; onChange: (v: V) => void }) {
  const id = useId();
  const help = f.help ? <p className="help mt-0.5">{f.help}</p> : null;
  switch (f.kind) {
    case "text":
      return (
        <div>
          <label htmlFor={id} className="label">
            {f.label}
            {f.required && <span className="text-danger"> *</span>}
          </label>
          {help}
          <input id={id} className="input mt-1.5" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
        </div>
      );
    case "textarea":
      return (
        <div>
          <label htmlFor={id} className="label">
            {f.label}
          </label>
          {help}
          <textarea id={id} rows={Math.min(12, Math.max(3, String(value ?? "").split("\n").length + 1))} className="input mt-1.5" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
        </div>
      );
    case "date":
      return (
        <div>
          <label htmlFor={id} className="label">
            {f.label}
          </label>
          {help}
          <input id={id} type="date" className="input mt-1.5 max-w-xs" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
        </div>
      );
    case "checkbox":
      return (
        <div>
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 font-semibold text-forest-deep">
            <input type="checkbox" className="h-5 w-5 accent-forest" checked={value === true} onChange={(e) => onChange(e.target.checked)} />
            {f.label}
          </label>
          {help}
        </div>
      );
    case "select":
      return (
        <div>
          <label htmlFor={id} className="label">
            {f.label}
          </label>
          {help}
          <select id={id} className="input mt-1.5 max-w-md" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}>
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      );
    case "group":
      return (
        <fieldset className="space-y-4 rounded-xl border border-line p-4">
          <legend className="px-1 font-semibold text-forest-deep">{f.label}</legend>
          {help}
          {Object.entries(f.fields).map(([k, sub]) => (
            <FieldEditor key={k} f={sub} value={(value as Obj)?.[k]} onChange={(v) => onChange({ ...((value as Obj) ?? {}), [k]: v })} />
          ))}
        </fieldset>
      );
    case "list":
      return <ListEditor f={f} value={Array.isArray(value) ? value : []} onChange={onChange} />;
  }
}

function ListEditor({ f, value, onChange }: { f: Field & { kind: "list" }; value: V[]; onChange: (v: V) => void }) {
  const [opened, setOpened] = useState<number | null>(null);
  const set = (i: number, v: V) => onChange(value.map((x, j) => (j === i ? v : x)));
  const move = (i: number, d: number) => {
    const next = value.slice();
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  const simple = f.of.kind === "text";
  return (
    <section className="space-y-2">
      <h3 className="label">{f.label}</h3>
      {f.help && <p className="help">{f.help}</p>}
      <ol className="space-y-2">
        {value.map((item, i) => {
          const name = f.itemLabel?.(item) || (simple ? "" : `${f.of.label} ${i + 1}`);
          const tools = (
            <span className="flex shrink-0 items-center gap-1">
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist disabled:opacity-30">
                <ArrowUp aria-hidden className="h-4 w-4" />
                <span className="sr-only">Move up: {name || `${f.of.label} ${i + 1}`}</span>
              </button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === value.length - 1} className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist disabled:opacity-30">
                <ArrowDown aria-hidden className="h-4 w-4" />
                <span className="sr-only">Move down: {name || `${f.of.label} ${i + 1}`}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirm(`Remove ${name ? `“${name}”` : "this item"}?`)) onChange(value.filter((_, j) => j !== i));
                }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-danger hover:bg-danger-pale"
              >
                <Trash2 aria-hidden className="h-4 w-4" />
                <span className="sr-only">Remove: {name || `${f.of.label} ${i + 1}`}</span>
              </button>
            </span>
          );
          if (simple)
            return (
              <li key={i} className="flex items-end gap-2">
                <div className="flex-1">
                  <FieldEditor f={{ ...f.of, label: `${f.of.label} ${i + 1}` }} value={item} onChange={(v) => set(i, v)} />
                </div>
                {tools}
              </li>
            );
          return (
            <li key={i}>
              <details open={opened === i} onToggle={(e) => (e.currentTarget.open ? setOpened(i) : opened === i && setOpened(null))} className="rounded-xl border border-line bg-white">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-4 py-1 font-medium text-ink marker:hidden">
                  <span className="min-w-0 truncate">{name}</span>
                  <span className="text-sm text-forest">{opened === i ? "Close" : "Open"}</span>
                </summary>
                <div className="space-y-4 border-t border-line p-4">
                  {f.of.kind === "group"
                    ? Object.entries(f.of.fields).map(([k, sub]) => <FieldEditor key={k} f={sub} value={(item as Obj)?.[k]} onChange={(v) => set(i, { ...((item as Obj) ?? {}), [k]: v })} />)
                    : <FieldEditor f={f.of} value={item} onChange={(v) => set(i, v)} />}
                  <div className="flex justify-end border-t border-line pt-2">{tools}</div>
                </div>
              </details>
            </li>
          );
        })}
      </ol>
      <button
        type="button"
        onClick={() => {
          onChange([...value, normalise(f.of, undefined)]);
          setOpened(value.length);
        }}
        className="btn btn-ghost"
      >
        <Plus aria-hidden className="h-4 w-4" /> {f.addLabel ?? "Add"}
      </button>
    </section>
  );
}

export function EditForm({ docId, current, start, revises, president = false }: { docId: string; current: Obj; start: Obj; revises?: number; president?: boolean }) {
  const doc = docById(docId)!;
  const [data, setData] = useState<Obj>(start);
  const [state, action, pending] = useActionState(propose, undefined);
  const changes = useMemo(() => diffFields(doc.fields, current, data), [doc, current, data]);

  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (president && !confirm("Publish this change to the website now?")) e.preventDefault();
      }}
      className="space-y-8"
    >
      <input type="hidden" name="doc" value={doc.id} />
      <input type="hidden" name="data" value={JSON.stringify(data)} />
      {revises && <input type="hidden" name="revises" value={revises} />}

      <div className="card space-y-6 p-5 sm:p-6">
        {Object.entries(doc.fields).map(([k, f]) => (
          <FieldEditor key={k} f={f} value={data[k]} onChange={(v) => setData((d) => ({ ...d, [k]: v }))} />
        ))}
      </div>

      <section aria-labelledby="yours" className="card p-5 sm:p-6">
        <h2 id="yours" className="text-[1.2rem] font-semibold text-forest-deep">
          Your changes ({changes.length})
        </h2>
        <p className="help">{president ? "Check these before publishing." : "This is what the President will see."}</p>
        <div className="mt-4">{changes.length ? <ChangeList changes={changes} /> : <p className="text-muted">Nothing changed yet.</p>}</div>
      </section>

      <div className="card space-y-4 p-5 sm:p-6">
        <ErrorBox state={state} />
        <div>
          <label htmlFor="note" className="label">
            {president ? "Note for the record" : "Note for the President"} <span className="text-danger">*</span>
          </label>
          <p className="help">In a few words: what you changed and why. For example: “Deepam dates for 2027 added”.</p>
          <input id="note" name="note" required maxLength={120} className="input mt-1.5" />
        </div>
        <button className="btn btn-primary" disabled={pending || !changes.length}>
          <Send aria-hidden className="h-4 w-4" />{" "}
          {president ? (pending ? "Publishing…" : "Publish now") : pending ? "Sending…" : "Send to the President for approval"}
        </button>
        {president && <p className="help">The website updates itself in about two minutes. The change is kept in Recent decisions.</p>}
      </div>
    </form>
  );
}
