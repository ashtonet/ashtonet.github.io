import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

type BlurredPhotoParallaxProps = {
  image: string
  activeImage?: string
  variant?: 'hero' | 'section' | 'travel'
  position?: string
  activePosition?: string
}

export default function BlurredPhotoParallax({ image, activeImage, variant = 'section', position = 'center', activePosition }: BlurredPhotoParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const defaultY = useTransform(scrollYProgress, [0, 1], [-90, 90])
  const heroY = useTransform(scrollYProgress, [0, 1], [-18, 18])
  const defaultScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.18])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.018])
  const y = variant === 'hero' ? heroY : defaultY
  const scale = variant === 'hero' ? heroScale : defaultScale
  const visibleImage = activeImage ?? image
  const visiblePosition = activePosition ?? position

  return (
    <div ref={ref} className={`photo-parallax photo-parallax-${variant}`} aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={`base-${visibleImage}`}
          className="photo-parallax-image"
          initial={variant === 'hero' ? { opacity: 0 } : undefined}
          animate={variant === 'hero' ? { opacity: .78 } : undefined}
          exit={variant === 'hero' ? { opacity: 0 } : undefined}
          transition={variant === 'hero' ? { duration: 5.2, ease: [0.45, 0, 0.2, 1] } : undefined}
          style={{ backgroundImage: `url(${visibleImage})`, backgroundPosition: visiblePosition, y, scale }}
        />
      </AnimatePresence>
      <div className="photo-parallax-routes" />
      <div className="photo-parallax-shade" />
    </div>
  )
}
