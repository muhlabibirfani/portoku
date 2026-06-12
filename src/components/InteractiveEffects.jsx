import { useEffect, useRef } from 'react'

export default function InteractiveEffects() {
  const progressRef = useRef(null)

  useEffect(() => {
    const progress = progressRef.current
    if (!progress) return undefined

    const updateScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progressValue = scrollable > 0 ? window.scrollY / scrollable : 0
      progress.style.setProperty('--scroll-progress', `${Math.min(Math.max(progressValue, 0), 1)}`)
    }

    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)
    updateScroll()

    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
    </>
  )
}
