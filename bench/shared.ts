import * as data from "@hugeicons/core-free-icons"

export const thousand: ReadonlyArray<ReadonlyArray<readonly [string, { readonly [key: string]: string | number }]>> = Object.values(data)
  .filter((value): value is never => Array.isArray(value))
  .filter((_, index) => index % 13 === 0)
  .slice(0, 1000)

export const first = thousand[0]!

export const extras = (index: number) => ({
  size: 16 + (index % 5) * 2,
  className: `icon icon-${index % 7}`,
  style: { color: index % 2 === 0 ? "red" : "blue", marginTop: index % 4 },
  "aria-hidden": "true" as const,
  focusable: "false" as const
})
