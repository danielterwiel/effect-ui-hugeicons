import { adapt } from "effect-ui-harness"
import { HugeiconsIcon as view, type HugeiconsIconProps } from "../../src/index.ts"

export const HugeiconsIcon = adapt<HugeiconsIconProps>((h, props) => view(h, props))
export type { IconSvgElement } from "../../src/index.ts"
