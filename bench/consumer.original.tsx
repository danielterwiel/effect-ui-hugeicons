import { HugeiconsIcon } from "@hugeicons/react"
import { Home01Icon } from "@hugeicons/core-free-icons"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"

const root = document.getElementById("root")
if (root !== null) {
  flushSync(() => {
    createRoot(root).render(<HugeiconsIcon icon={Home01Icon} size={16} />)
  })
}
