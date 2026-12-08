import type { DemoState } from "../scripts/screens/types.ts"

export const states: ReadonlyArray<DemoState> = [
  { name: "initial", steps: [], viewport: { width: 700, height: 520 } },
  { name: "after the toggle", steps: [["click", "[data-testid=toggle]"]], viewport: { width: 700, height: 520 } },
  { name: "toggled twice", steps: [["click", "[data-testid=toggle]"], ["click", "[data-testid=toggle]"]], viewport: { width: 700, height: 520 } },
  { name: "narrow page", steps: [], viewport: { width: 420, height: 600 } }
]
