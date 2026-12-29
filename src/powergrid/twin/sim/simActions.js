import * as THREE from 'three'
import { useSimStore } from './simStore'
import { getWorldCenter } from '../Clickable'

// Shared vocabulary every scenario script is built from - so a "fault" always
// looks and behaves the same way (detect -> trip -> spark -> isolate -> log)
// no matter which of the 55 scenarios triggered it.

// Thrown by wait() when the running scenario has been superseded (user hit
// Reset, or started a different scenario) - scenario code never needs to
// catch this itself, the registry's runner does.
export class ScenarioStopped extends Error {}

export function wait(ms) {
  const speed = useSimStore.getState().speed || 1
  const tokenAtStart = useSimStore.getState().scenarioRunToken
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (useSimStore.getState().scenarioRunToken !== tokenAtStart) reject(new ScenarioStopped())
      else resolve()
    }, Math.max(16, ms / speed))
  })
}

export function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function worldPositionOf(id) {
  return getWorldCenter(id)
}

export function logEvent(message, severity = 'info') {
  useSimStore.getState().addLog(message, severity)
}

export function alarm(severity, message) {
  useSimStore.getState().addAlarm(severity, message)
  logEvent(message, severity)
}

export function setStatus(id, status, extra) {
  useSimStore.getState().setEquipment(id, { status, ...extra })
}

export function setStatusMany(ids, status, extra) {
  useSimStore.getState().setEquipmentMany(ids, { status, ...extra })
}

export function energize(edgeIds, patch = {}) {
  useSimStore.getState().setEdges(edgeIds, { energized: true, ...patch })
}

export function deenergize(edgeIds) {
  useSimStore.getState().setEdges(edgeIds, { energized: false, loadFactor: 0 })
}

export function sparkAt(id) {
  const p = worldPositionOf(id)
  if (p) useSimStore.getState().spawnSpark([p.x, p.y + 0.6, p.z])
}

export function sparkAtPosition(position) {
  useSimStore.getState().spawnSpark(position)
}

export function fireAt(id, intensity = 1) {
  useSimStore.getState().setFire(id, intensity)
}

export function clearFireAt(id) {
  useSimStore.getState().clearFire(id)
}

export function smokeAt(id, intensity = 1) {
  useSimStore.getState().setSmoke(id, intensity)
}

export function clearSmokeAt(id) {
  useSimStore.getState().clearSmoke(id)
}

// Center of the whole site (matches the default OrbitControls target in
// Experience.jsx) - used so the camera always approaches a target from
// "outside looking in" instead of a direction that can end up staring at
// empty field with the equipment behind it.
const SITE_CENTER = new THREE.Vector3(0, 0, 90)

// Pans/zooms the orbit camera to hover near a piece of equipment so the user
// actually sees where an event is happening instead of hunting for it across
// a 900m-wide site. Call again with a new id to smoothly roam somewhere else.
export function focusCameraOn(id, { distance = 22, height = 12, label } = {}) {
  const p = worldPositionOf(id)
  if (!p) return
  const outward = new THREE.Vector3(p.x - SITE_CENTER.x, 0, p.z - SITE_CENTER.z)
  if (outward.lengthSq() < 4) outward.set(0, 0, 1)
  outward.normalize()
  const camPos = [p.x + outward.x * distance, p.y + height, p.z + outward.z * distance]
  useSimStore.getState().setCameraFocus({ position: camPos, target: [p.x, p.y + 2.5, p.z], label: label ?? id })
}

export function clearCameraFocus() {
  useSimStore.getState().clearCameraFocus()
}

// Opens a breaker: goes amber ("operating") for a beat, then red/"tripped"
// with a spark, isolating whichever flow edges it feeds.
export async function tripBreaker(breakerId, feedEdgeIds = [], { instant = false } = {}) {
  setStatus(breakerId, 'warning')
  if (!instant) await wait(250)
  sparkAt(breakerId)
  setStatus(breakerId, 'tripped')
  deenergize(feedEdgeIds)
  alarm('critical', `Breaker ${breakerId} tripped - fault current cleared.`)
}

export async function closeBreaker(breakerId, feedEdgeIds = [], edgePatch = {}) {
  setStatus(breakerId, 'normal')
  energize(feedEdgeIds, edgePatch)
  logEvent(`Breaker ${breakerId} closed - circuit re-energized.`, 'success')
}

// A recloser's classic sequence: trip, wait, try to close, and if the fault
// is still present trip again (up to a few attempts) before locking out.
export async function autoRecloseSequence(breakerId, feedEdgeIds, faultStillPresentFn, attempts = 3) {
  for (let i = 1; i <= attempts; i++) {
    await wait(1500)
    useSimStore.getState().setScenarioStep(`Reclose attempt ${i}/${attempts}…`)
    if (!faultStillPresentFn()) {
      await closeBreaker(breakerId, feedEdgeIds)
      alarm('success', `${breakerId}: reclose attempt ${i} succeeded - fault was transient.`)
      return true
    }
    await tripBreaker(breakerId, feedEdgeIds, { instant: true })
    alarm('warning', `${breakerId}: reclose attempt ${i} failed - fault still present.`)
  }
  setStatus(breakerId, 'locked-out')
  alarm('critical', `${breakerId} locked out after ${attempts} failed reclose attempts. Manual dispatch required.`)
  return false
}

export function resetAllEquipment() {
  useSimStore.getState().reset()
}

const CORE_EDGES = [
  'line-1',
  'opgw-1',
  'incoming-line',
  'gen1-tie',
  'gen2-tie',
  'stepdown-1',
  'stepdown-2',
  'stepdown-3',
  'stepdown-4',
  'dist-feed',
  'feeder-11kv',
  'service',
]

// Scenarios now loop forever, so each pass needs to clean up whatever the
// *previous* pass left behind (a different tower on fire, a different bay
// tripped) before it stages the next event - otherwise faults would just
// pile up across iterations instead of each one telling its own story.
export function clearTransientFaults() {
  const s = useSimStore.getState()
  for (const [id, eq] of Object.entries(s.equipment)) {
    if (eq.status !== 'normal' && eq.status !== 'maintenance') {
      s.setEquipment(id, { status: 'normal', temp: 45 })
    }
  }
  for (const id of Object.keys(s.effects.fire)) s.clearFire(id)
  for (const id of Object.keys(s.effects.smoke)) s.clearSmoke(id)
  s.setFlood(null)
  s.setEdges(CORE_EDGES, { energized: true })
}

// The "Resolve Issue" button: an operator manually fixing whatever's wrong
// right now, without waiting for the automatic sequence and without
// stopping the scenario loop - it'll naturally raise a new event later.
export function resolveIssue() {
  const s = useSimStore.getState()
  clearTransientFaults()
  s.setWeather({ type: 'clear', windSpeed: 8, tempC: 24, cloudiness: 0.15 })
  s.setSecurity({ alertLevel: 'normal' })
  s.setDrone(null)
  s.setTruck(null)
  alarm('success', 'Operator manually resolved the active issue - system restored to normal.')
}
