import { HugeiconsIcon } from "@hugeicons/react"
import { useState } from "react"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import { darkColors, gallery, lightColors, pageCss, rows } from "./shared.ts"

const Demo = () => {
  const [dark, setDark] = useState(false)
  return (
    <div className="demo" data-testid="demo" style={dark ? darkColors : lightColors}>
      <style>{pageCss}</style>
      <button data-testid="toggle" type="button" onClick={() => setDark((value) => !value)}>
        {dark ? "light" : "dark"}
      </button>
      {rows.map((row) => (
        <div className="row" key={row.label}>
          <b>{row.label}</b>
          {gallery.map((entry) => (
            <HugeiconsIcon key={entry.name} icon={entry.icon} {...(row.props as object)} />
          ))}
        </div>
      ))}
    </div>
  )
}

export const mount = (root: HTMLElement): void => {
  flushSync(() => {
    createRoot(root).render(<Demo />)
  })
}
