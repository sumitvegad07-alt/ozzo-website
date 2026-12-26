import { TRIAL_NOTE } from "@/lib/policies";
import { cn } from "@/lib/utils";

/** The free-trial line under a main button. Wording lives in policies.ts. */
export function TrialNote({ className }: { className?: string }) {
  return <p className={cn("text-sm font-semibold", className)}>{TRIAL_NOTE}</p>;
}
