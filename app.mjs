import { readFileSync } from 'node:fs'

function analyze({ supplyLph, reserveFraction, zones }) {
  if (!Number.isFinite(supplyLph) || supplyLph <= 0 || !Number.isFinite(reserveFraction) || reserveFraction < 0 || reserveFraction >= 1 || !Array.isArray(zones)) {
    throw Error('Provide supply in liters per hour, a reserve fraction below one, and an array of zones')
  }
  const usable = supplyLph * (1 - reserveFraction)
  const round = n => {
    if (!Number.isFinite(n)) throw Error('Flow or volume exceeds numeric range')
    return Number(n.toFixed(3))
  }
  const names = new Set()
  const results = zones.map(({ name, emitters, emitterLph, minutes }) => {
    if (typeof name !== 'string' || !name.trim() || names.has(name) || !Number.isSafeInteger(emitters) || emitters <= 0 || !Number.isFinite(emitterLph) || emitterLph <= 0 || !Number.isFinite(minutes) || minutes < 0) {
      throw Error('Each zone needs a unique name, an emitter count, a flow rate, and a duration')
    }
    names.add(name)
    const flow = emitters * emitterLph
    return { name, flow, liters: flow * minutes / 60, fits: flow - usable <= Number.EPSILON * usable }
  })
  return {
    peakFlowLph: round(results.reduce((peak, zone) => Math.max(peak, zone.flow), 0)),
    usableLph: round(usable), litersPerCycle: round(results.reduce((sum, zone) => sum + zone.liters, 0)),
    overCapacity: results.filter(zone => !zone.fits).map(zone => zone.name),
    zones: results.map(zone => ({ ...zone, flow: round(zone.flow), liters: round(zone.liters) })),
  }
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, '')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
