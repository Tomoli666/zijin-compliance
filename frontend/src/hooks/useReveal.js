import { useEffect, useRef } from 'react'

// 滚动进入视口渐显动画：替代旧项目的 IntersectionObserver 逻辑
// selector 为空时观察容器内所有 .motion-reveal 元素
export default function useReveal(selector) {
  const containerRef = useRef(null)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canObserve = 'IntersectionObserver' in window
    const targets = Array.from(
      root.querySelectorAll(selector || '.motion-reveal'),
    )

    if (reduceMotion || !canObserve) {
      targets.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '100px 0px 100px 0px' },
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [selector])

  return containerRef
}
