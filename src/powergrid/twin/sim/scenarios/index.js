import { powerFlowScenarios } from './powerFlow'
import { faultScenarios } from './faults'
import { protectionScenarios } from './protection'
import { restorationScenarios } from './restoration'
import { securityScenarios } from './security'
import { aiOpsScenarios } from './aiOps'
import { useSimStore } from '../simStore'
import { wait, ScenarioStopped } from '../simActions'

export const ALL_SCENARIOS = [
  ...powerFlowScenarios,
  ...faultScenarios,
  ...protectionScenarios,
  ...restorationScenarios,
  ...securityScenarios,
  ...aiOpsScenarios,
]

export const CATEGORIES = [...new Set(ALL_SCENARIOS.map((s) => s.category))]

export function scenariosByCategory() {
  const map = new Map()
  for (const cat of CATEGORIES) map.set(cat, [])
  for (const s of ALL_SCENARIOS) map.get(s.category).push(s)
  return map
}

// Scenarios keep re-running (each pass can roam to a new random location,
// pick a new target, etc.) until the user starts a different scenario or
// hits Reset - both bump scenarioRunToken, which makes every in-flight
// wait() reject and unwinds this loop on its own.
export async function runScenario(scenario) {
  const store = useSimStore.getState()
  store.startScenario(scenario.id, scenario.name)
  const token = useSimStore.getState().scenarioRunToken
  const isCurrent = () => useSimStore.getState().scenarioRunToken === token

  do {
    try {
      await scenario.run()
    } catch (err) {
      if (err instanceof ScenarioStopped) break
      // eslint-disable-next-line no-console
      console.error(`Scenario "${scenario.id}" failed:`, err)
      store.addAlarm('critical', `Scenario "${scenario.name}" hit an internal error and stopped.`)
      break
    }
    if (scenario.once) break
    if (!isCurrent()) break
    try {
      await wait(scenario.repeatDelay ?? 4500)
    } catch {
      break
    }
  } while (isCurrent())

  // one-shot scenarios (toggles like VR/AR) don't loop, so nothing keeps the
  // "running" indicator alive - clear it once they finish their single pass.
  if (scenario.once && isCurrent()) store.endScenario()
}
