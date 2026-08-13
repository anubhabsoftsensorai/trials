import { motion, useTransform, type MotionValue } from 'framer-motion'
import { ATMOSPHERE_LINES } from '../chapters'
import { PARCHMENT } from '../mahadevPalette'

/**
 * Text as atmosphere, per the brief: a single line, low on the frame,
 * never centered and never near Shiva's own screen position (he sits
 * center-frame through most of the reveal; every line here anchors to the
 * bottom-left instead). Thin weight, wide tracking, no background numeral
 * or accent rule — that treatment belongs to the ChapterIndicator, which
 * is the persistent "where am I" UI. This is the opposite: a line that
 * exists for a few seconds and is gone.
 */
function AtmosphereLine({ opacity, text }: { opacity: MotionValue<number>; text: string }) {
  return (
    <motion.p
      style={{ opacity }}
      className="absolute inset-x-0 bottom-[14%] px-6 text-center font-serif text-xl italic tracking-wide text-ivory/80 md:bottom-[16%] md:px-16 md:text-left md:text-3xl"
    >
      {text}
    </motion.p>
  )
}

/** ATMOSPHERE_LINES has a fixed length known at authoring time (five lines)
 * — each gets its own explicit useTransform call rather than one built
 * inside a `.map`, which would call a hook from within a loop. */
export function CinematicText({ progress }: { progress: MotionValue<number> }) {
  const [l0, l1, l2, l3, l4] = ATMOSPHERE_LINES
  const opacity0 = useTransform(progress, [l0.show, l0.peak, l0.hide], [0, 1, 0])
  const opacity1 = useTransform(progress, [l1.show, l1.peak, l1.hide], [0, 1, 0])
  const opacity2 = useTransform(progress, [l2.show, l2.peak, l2.hide], [0, 1, 0])
  const opacity3 = useTransform(progress, [l3.show, l3.peak, l3.hide], [0, 1, 0])
  const opacity4 = useTransform(progress, [l4.show, l4.peak, l4.hide], [0, 1, 0])
  const opacities = [opacity0, opacity1, opacity2, opacity3, opacity4]
  const finalGlyph = useTransform(progress, [0.985, 0.995, 1], [0, 1, 1])
  const finalMantra = useTransform(progress, [0.995, 1], [0, 1])

  return (
    <div className="pointer-events-none absolute inset-0">
      {ATMOSPHERE_LINES.map((line, i) => (
        <AtmosphereLine key={line.text} opacity={opacities[i]} text={line.text} />
      ))}
      <motion.div style={{ opacity: finalGlyph }} className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 text-center">
        <p className="font-deva text-5xl text-ivory md:text-7xl" style={{ textShadow: `0 0 70px ${PARCHMENT}44` }}>
          महादेव
        </p>
        <motion.p style={{ opacity: finalMantra }} className="mt-5 font-serif text-lg italic text-ivory/70 md:text-2xl">
          ॐ नमः शिवाय
        </motion.p>
      </motion.div>
    </div>
  )
}
