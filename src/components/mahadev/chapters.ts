/**
 * The single source of truth for "what happens when" — the eleven named
 * beats from the brief's own scroll architecture (0.00 darkness -> 1.00
 * stillness), used by the camera shot list, the chapter indicator, the
 * scroll indicator, and the palette grade. Nothing else invents its own
 * chapter boundaries; drift between "what the camera is doing" and "what
 * the UI says is happening" was exactly the kind of seam the brief asks
 * this experience not to have.
 */
export interface Chapter {
  t: number
  n: string
  label: string
}

export const CHAPTERS: readonly Chapter[] = [
  { t: 0.0, n: '01', label: 'DARKNESS' },
  { t: 0.1, n: '02', label: 'THE MOUNTAIN' },
  { t: 0.22, n: '03', label: 'THE PATH' },
  { t: 0.35, n: '04', label: 'THE CAVE' },
  { t: 0.45, n: '05', label: 'THE TRISHULA' },
  { t: 0.55, n: '06', label: 'THE FOOTPRINTS' },
  { t: 0.65, n: '07', label: 'THE PRESENCE' },
  { t: 0.75, n: '08', label: 'SHIVA' },
  { t: 0.84, n: '09', label: 'THE THIRD EYE' },
  { t: 0.92, n: '10', label: 'RAUDRA' },
  { t: 1.0, n: '11', label: 'STILLNESS' },
] as const

/** The moment the camera arrives at the third-eye closeup. Kept as a named
 * constant since TimelineController's freeze logic and the ThirdEye mesh
 * both need to trigger off the exact same value CHAPTERS uses. */
export const THIRD_EYE_T = 0.84
export const FREEZE_DURATION = 1.0

/**
 * Text as atmosphere, not caption — each line appears briefly in a fixed
 * window then disappears, and is positioned (see CinematicText.tsx) to
 * never sit over Shiva's own screen position. `show`/`peak`/`hide` feed a
 * 0->1->0 opacity curve, same shape as the old ChapterLine treatment.
 */
export interface AtmosphereLine {
  show: number
  peak: number
  hide: number
  text: string
}

export const ATMOSPHERE_LINES: readonly AtmosphereLine[] = [
  { show: 0.03, peak: 0.06, hide: 0.09, text: 'THE MOUNTAIN REMEMBERS.' },
  { show: 0.25, peak: 0.28, hide: 0.32, text: 'SILENCE HAS A PRESENCE.' },
  { show: 0.58, peak: 0.6, hide: 0.63, text: 'HE WAS HERE BEFORE YOU ARRIVED.' },
  { show: 0.87, peak: 0.895, hide: 0.915, text: 'THE STORM IS NOT THE POWER.' },
  { show: 0.96, peak: 0.98, hide: 1.0, text: 'THE STILLNESS IS.' },
] as const
