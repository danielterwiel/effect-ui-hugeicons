import type { BenchPlan } from "../scripts/bench/types.ts"

export const plan: BenchPlan = {
  runs: 20,
  cases: [
    { name: "first mount", note: "one icon" },
    { name: "mount 1,000 icons", note: "1,000 different icons, default props, in one list" },
    { name: "mount 1,000 icons with props", note: "size, class, style and aria attributes on each" },
    { name: "update 1,000 icons", note: "mount, then 10 changes of size, the DOM read after each" }
  ]
}
