/** Conversión de medidas para medidor de anillos */

export const PX_PER_MM = 7.5

export function radiusToDiameter(radiusMm) {
  return radiusMm * 2
}

export function diameterToCircumference(diameterMm) {
  return Math.PI * diameterMm
}

export function circumferenceToDiameter(circumferenceMm) {
  return circumferenceMm / Math.PI
}

/** Talla europea (circunferencia interna mm → talla) */
export function circumferenceToEU(circumferenceMm) {
  return Math.round((circumferenceMm - 40) / 1.25)
}

/** Talla US (aprox.) */
export function circumferenceToUS(circumferenceMm) {
  const us = (circumferenceMm - 36.5) / 2.55
  return Math.max(1, Math.round(us * 2) / 2)
}

/** Fórmula del ejemplo original (diámetro mm) */
export function diameterToEU_legacy(diameterMm) {
  return Math.floor(diameterMm / 12.7) + 41
}

export function diameterToBO(diameterMm) {
  return Math.round(diameterMm * 0.0395 - 0.0385) + 1
}

export function computeRingSizes(radiusMm) {
  const diameter = radiusToDiameter(radiusMm)
  const circumference = diameterToCircumference(diameter)

  return {
    radiusMm,
    diameterMm: diameter,
    circumferenceMm: circumference,
    eu: circumferenceToEU(circumference),
    euLegacy: diameterToEU_legacy(diameter),
    us: circumferenceToUS(circumference),
    bolivia: diameterToBO(diameter),
  }
}

export const RING_SIZE_TABLE = [
  { eu: 44, us: 3, diameter: 14.0, circumference: 44.0 },
  { eu: 46, us: 4, diameter: 14.8, circumference: 46.5 },
  { eu: 48, us: 5, diameter: 15.6, circumference: 49.0 },
  { eu: 50, us: 6, diameter: 16.4, circumference: 51.5 },
  { eu: 52, us: 7, diameter: 17.2, circumference: 54.0 },
  { eu: 54, us: 8, diameter: 18.0, circumference: 56.5 },
  { eu: 56, us: 9, diameter: 18.8, circumference: 59.0 },
  { eu: 58, us: 10, diameter: 19.6, circumference: 61.5 },
  { eu: 60, us: 11, diameter: 20.4, circumference: 64.0 },
  { eu: 62, us: 12, diameter: 21.2, circumference: 66.5 },
]
