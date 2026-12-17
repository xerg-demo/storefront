"use client";

import { useState } from "react";
import { startCheckout, type Plan } from "@/lib/api";
import { stripePromise } from "@/lib/stripe";
import { track } from "@/lib/analytics";

export function PlanPicker({ plans }: { plans: Plan[] }) {
  const [busy, setBusy] = useState(false);

  async function choose(plan: Plan) {
    setBusy(true);
    track("plan_selected", { plan: plan.id });
    const { sessionId } = await startCheckout(plan.id);
    const stripe = await stripePromise;
    await stripe?.redirectToCheckout({ sessionId });
  }

  return (
    <ul>
      {plans.map((plan) => (
        <li key={plan.id}>
          <button disabled={busy} onClick={() => choose(plan)}>
            {plan.name}: ${plan.priceCents / 100} every {plan.intervalWeeks} weeks
          </button>
        </li>
      ))}
    </ul>
  );
}
