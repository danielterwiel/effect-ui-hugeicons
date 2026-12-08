import type { ReactElement } from "react"
import { flushSync } from "react-dom"
import { createRoot, type Root } from "react-dom/client"

interface Rendered {
  readonly container: HTMLElement
  readonly rerender: (element: ReactElement) => void
  readonly unmount: () => void
}

const mounted: Array<{ readonly root: Root; readonly container: HTMLElement }> = []

export const render = (element: ReactElement): Rendered => {
  const container = document.body.appendChild(document.createElement("div"))
  const root = createRoot(container)
  mounted.push({ root, container })
  flushSync(() => root.render(element))
  return {
    container,
    rerender: (next) => flushSync(() => root.render(next)),
    unmount: () => flushSync(() => root.unmount())
  }
}

export const cleanup = (): void => {
  for (const { root, container } of mounted.splice(0)) {
    flushSync(() => root.unmount())
    container.remove()
  }
}
