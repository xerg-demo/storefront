// Client for orders-api (github.com/xerg-demo/orders-api)
const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export type Plan = { id: string; name: string; priceCents: number; intervalWeeks: number };

export async function getPlans(): Promise<Plan[]> {
  const res = await fetch(`${API_URL}/v1/plans`, { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`orders-api /v1/plans failed: ${res.status}`);
  return res.json();
}

export async function startCheckout(planId: string): Promise<{ sessionId: string }> {
  const res = await fetch(`${API_URL}/v1/subscriptions/checkout`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ planId }),
  });
  if (!res.ok) throw new Error(`orders-api checkout failed: ${res.status}`);
  return res.json();
}

export async function getOrders(customerId: string) {
  const res = await fetch(`${API_URL}/v1/customers/${customerId}/orders`, { cache: "no-store" });
  return res.json();
}
