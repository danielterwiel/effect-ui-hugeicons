import { allNames, featureNames, variantNames } from "./cases.ts"
import type { GeneratedScenario, OracleSuite, Probe, Scenario, Step } from "./kit/types.ts"

const probes: ReadonlyArray<Probe> = [{ kind: "svg", selector: "svg" }]

const chunk = 1700

const everyIconVariants = ["plain", "size16", "sizeText", "accessible", "stroke", "strokeAbsolute", "colors", "primary", "styled", "alt", "overrides", "html", "everything"]

const markup: Step = { type: "call", command: "markup" }

const setVariant = (variant: string): Step => ({ type: "call", command: "setVariant", args: [variant] })

const gridScenarios = (variant: string): Array<Scenario> => {
  const scenarios: Array<Scenario> = []
  for (let from = 0; from < allNames.length; from += chunk) {
    const to = Math.min(from + chunk, allNames.length)
    scenarios.push({
      name: `${variant}: icons ${from} to ${to - 1}`,
      subject: "icons",
      params: { from, to, variant },
      steps: from === 0 ? [markup] : [],
      probes
    })
  }
  return scenarios
}

const featureScenarios = (variant: string): Scenario => ({
  name: `${variant}: the ${featureNames.length} icons with an opacity, fill, transform, fill rule or a tag other than path`,
  subject: "icons",
  params: { from: 0, to: featureNames.length, variant, subset: "features" },
  steps: [markup],
  probes
})

const cycle: Scenario = {
  name: "props change over time on 60 icons",
  subject: "icons",
  params: { from: 0, to: 60, variant: "plain" },
  steps: [...variantNames.map(setVariant), setVariant("plain")]
}

const generated: GeneratedScenario = {
  name: "random changes of props on 40 icons",
  subject: "icons",
  params: { from: 100, to: 140, variant: "plain" },
  alphabet: variantNames.map(setVariant),
  sequences: 25,
  maxLength: 8
}

export const suite: OracleSuite = {
  scenarios: [
    ...everyIconVariants.flatMap(gridScenarios),
    ...variantNames.map(featureScenarios),
    cycle
  ],
  generated: [generated],
  ignore: [
    {
      kind: "attribute",
      name: "style",
      selector: 'svg[style=""]',
      reason: "React leaves an empty style attribute on an element whose style properties were all removed; the port has no attribute then, and the two draw the same"
    }
  ],
  options: { includeClass: true, includeStyle: true }
}
