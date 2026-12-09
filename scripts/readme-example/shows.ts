import assert from "node:assert/strict"
import type { Page } from "./usage.ts"

export const shows = async (page: Page): Promise<string> => {
  const icon = await page.until("the icon", () => page.document.querySelector<SVGSVGElement>("#root header > svg.icon"))
  assert.equal(icon.getAttribute("width"), "24")
  assert.equal(icon.getAttribute("height"), "24")
  assert.equal(icon.getAttribute("viewBox"), "0 0 24 24")
  assert.equal(icon.getAttribute("color"), "teal")
  assert.equal(icon.getAttribute("role"), "img")
  assert.equal(icon.getAttribute("aria-label"), "Home")
  const paths = icon.querySelectorAll("path")
  assert.equal(paths.length, 2)
  for (const path of paths) {
    assert.equal(path.getAttribute("stroke-width"), "2")
  }
  assert.notEqual(page.document.title, "Home")

  icon.dispatchEvent(new page.window.MouseEvent("click", { bubbles: true }))

  await page.until("the title the click sets", () => (page.document.title === "Home" ? true : null))
  return 'a 24 by 24 icon of two paths, teal, stroke width 2, labelled "Home", whose click sets the page title to "Home"'
}
