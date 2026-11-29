import type { FormState } from "@/app/actions";

export function ErrorBox({ state }: { state: FormState }) {
  if (!state?.error) return null;
  return (
    <div role="alert" className="rounded-xl border border-danger/40 bg-danger-pale p-4 text-danger">
      <p className="font-semibold">{state.error}</p>
      {state.errors && (
        <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[0.95rem]">
          {state.errors.slice(0, 12).map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
