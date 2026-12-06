import { useEffect, useRef, useState } from 'react'

/**
 * Следит, попал ли элемент в область просмотра.
 * Нужен, чтобы 3D-канвасы в каталоге создавались только для видимых карточек:
 * у браузера ограничено число одновременных контекстов WebGL.
 */
export function useInView<T extends HTMLElement>(margin = '240px') {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setInView(entry.isIntersecting)
      },
      { rootMargin: margin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [margin])

  return { ref, inView }
}
