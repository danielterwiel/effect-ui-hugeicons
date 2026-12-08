import { afterEach, describe, expect, it, vi } from "vitest"
import { styleText } from "../src/style.ts"

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("styleText without a document", () => {
  it("writes name:value pairs with px on lengths, hyphenated names and custom properties as they are", () => {
    vi.stubGlobal("document", undefined)
    expect(styleText({ marginTop: 4, opacity: 0.5, "--myVar": "red", msTransform: "none", color: " blue " })).toBe(
      "margin-top:4px;opacity:0.5;--myVar:red;-ms-transform:none;color:blue"
    )
  })

  it("writes nothing for an empty style", () => {
    vi.stubGlobal("document", undefined)
    expect(styleText({ color: null, margin: "" })).toBeUndefined()
  })
})
