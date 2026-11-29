"use client";

import { useActionState } from "react";
import { Check, CornerUpLeft, X } from "lucide-react";
import { approveAction, sendBackAction, withdrawAction } from "@/app/actions";
import { ErrorBox } from "@/components/ErrorBox";

/** The President's decision: approve (publishes) or send back with a note */
export function Decide({ n }: { n: number }) {
  const [aState, approve, approving] = useActionState(approveAction, undefined);
  const [sState, sendBack, sending] = useActionState(sendBackAction, undefined);
  return (
    <section aria-labelledby="decide-title" className="card space-y-6 border-forest/30 p-5 sm:p-6">
      <h2 id="decide-title" className="text-[1.25rem] font-semibold text-forest-deep">
        Your decision
      </h2>
      <form
        action={approve}
        onSubmit={(e) => {
          if (!confirm("Approve and publish this change to the website?")) e.preventDefault();
        }}
        className="space-y-3"
      >
        <input type="hidden" name="n" value={n} />
        <ErrorBox state={aState} />
        <button className="btn btn-primary" disabled={approving || sending}>
          <Check aria-hidden className="h-5 w-5" /> {approving ? "Publishing…" : "Approve and publish"}
        </button>
        <p className="help">The website updates itself in about two minutes.</p>
      </form>
      <form action={sendBack} className="space-y-3 border-t border-line pt-6">
        <input type="hidden" name="n" value={n} />
        <ErrorBox state={sState} />
        <label htmlFor="comment" className="label">
          Or send it back with a note
        </label>
        <textarea id="comment" name="comment" rows={3} className="input" placeholder="What should be changed?" />
        <button className="btn btn-danger" disabled={approving || sending}>
          <CornerUpLeft aria-hidden className="h-4 w-4" /> {sending ? "Sending back…" : "Send back"}
        </button>
      </form>
    </section>
  );
}

export function Withdraw({ n }: { n: number }) {
  const [state, action, pending] = useActionState(withdrawAction, undefined);
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Withdraw this proposal?")) e.preventDefault();
      }}
      className="space-y-3"
    >
      <input type="hidden" name="n" value={n} />
      <ErrorBox state={state} />
      <button className="btn btn-ghost" disabled={pending}>
        <X aria-hidden className="h-4 w-4" /> Withdraw this proposal
      </button>
    </form>
  );
}
