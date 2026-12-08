import { HugeiconsIcon } from "@hugeicons/react"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import type { BenchCases } from "../scripts/bench/types.ts"
import { extras, first, thousand } from "./shared.ts"

const mountWith = (root: HTMLElement, element: React.ReactElement) => {
  const reactRoot = createRoot(root)
  flushSync(() => {
    reactRoot.render(element)
  })
  return reactRoot
}

const List = ({ size, withProps }: { readonly size: number; readonly withProps: boolean }) => (
  <div>
    {thousand.map((icon, index) => (
      <HugeiconsIcon key={index} icon={icon} {...(withProps ? extras(index) : {})} size={withProps ? extras(index).size + size : size} />
    ))}
  </div>
)

export const cases: BenchCases = {
  "first mount": (root) => {
    mountWith(root, <HugeiconsIcon icon={first} size={16} />)
  },
  "mount 1,000 icons": (root) => {
    mountWith(root, <List size={24} withProps={false} />)
    if (root.querySelectorAll("svg").length !== 1000) throw new Error("not 1,000 icons")
  },
  "mount 1,000 icons with props": (root) => {
    mountWith(root, <List size={0} withProps />)
    if (root.querySelectorAll("svg").length !== 1000) throw new Error("not 1,000 icons")
  },
  "update 1,000 icons": (root) => {
    const reactRoot = mountWith(root, <List size={10} withProps={false} />)
    for (let size = 11; size <= 20; size += 1) {
      flushSync(() => {
        reactRoot.render(<List size={size} withProps={false} />)
      })
      if (root.querySelector("svg")?.getAttribute("width") !== String(size)) throw new Error(`size ${size} not shown`)
    }
  }
}
