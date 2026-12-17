import { getPlans } from "@/lib/api";
import { PlanPicker } from "./plan-picker";

export default async function Home() {
  const plans = await getPlans();
  return (
    <main>
      <h1>Fresh coffee, on your schedule</h1>
      <PlanPicker plans={plans} />
    </main>
  );
}
