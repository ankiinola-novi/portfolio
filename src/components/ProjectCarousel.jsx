import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, GripHorizontal } from 'lucide-react'
import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { ProjectDetail } from './ProjectDetail'

export function ProjectCarousel() {
  const viewportRef = useRef(null)
  const dragState = useRef({ down: false, startX: 0, startScroll: 0, moved: false })
  const suppressClick = useRef(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [selected, setSelected] = useState(null)
  const reduceMotion = useReducedMotion()

  const getSlides = useCallback(
    () => (viewportRef.current ? [...viewportRef.current.querySelectorAll('.project-slide')] : []),
    [],
  )

  const goTo = useCallback(
    (index, behavior) => {
      const viewport = viewportRef.current
      const slides = getSlides()
      if (!viewport || !slides.length) return
      const next = (index + slides.length) % slides.length
      const slide = slides[next]
      const target =
        slide.offsetLeft - (viewport.clientWidth - slide.offsetWidth) / 2
      viewport.scrollTo({
        left: Math.max(0, target),
        behavior: behavior ?? (reduceMotion ? 'auto' : 'smooth'),
      })
      setActiveIndex(next)
    },
    [getSlides, reduceMotion],
  )

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined
    let frame = 0

    const measure = () => {
      frame = 0
      const slides = [...viewport.querySelectorAll('.project-slide')]
      if (!slides.length) return
      const center = viewport.scrollLeft + viewport.clientWidth / 2
      let closest = 0
      let closestDistance = Infinity
      slides.forEach((slide, index) => {
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2
        const distance = Math.abs(slideCenter - center)
        if (distance < closestDistance) {
          closestDistance = distance
          closest = index
        }
      })
      setActiveIndex((previous) => (previous === closest ? previous : closest))
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(measure)
    }

    measure()
    viewport.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      viewport.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const onPointerDown = (event) => {
    const viewport = viewportRef.current
    if (!viewport || event.pointerType !== 'mouse' || event.button !== 0) return
    dragState.current = {
      down: true,
      startX: event.clientX,
      startScroll: viewport.scrollLeft,
      moved: false,
    }
    try {
      viewport.setPointerCapture?.(event.pointerId)
    } catch {
      // Synthetic pointers and older browsers may not support capture.
    }
    setDragging(true)
  }

  const onPointerMove = (event) => {
    const viewport = viewportRef.current
    if (!viewport || !dragState.current.down) return
    const distance = event.clientX - dragState.current.startX
    if (Math.abs(distance) > 5) dragState.current.moved = true
    viewport.scrollLeft = dragState.current.startScroll - distance
  }

  const endDrag = (event) => {
    if (!dragState.current.down) return
    const moved = dragState.current.moved
    dragState.current.down = false
    setDragging(false)
    if (event?.pointerId !== undefined) {
      try {
        viewportRef.current?.releasePointerCapture?.(event.pointerId)
      } catch {
        // The pointer may already have been released by the browser.
      }
    }
    if (moved) {
      suppressClick.current = true
      window.setTimeout(() => {
        suppressClick.current = false
      }, 0)
      const viewport = viewportRef.current
      if (viewport) {
        const slides = [...viewport.querySelectorAll('.project-slide')]
        const center = viewport.scrollLeft + viewport.clientWidth / 2
        let closest = 0
        let closestDistance = Infinity
        slides.forEach((slide, index) => {
          const slideCenter = slide.offsetLeft + slide.offsetWidth / 2
          const distance = Math.abs(slideCenter - center)
          if (distance < closestDistance) {
            closestDistance = distance
            closest = index
          }
        })
        goTo(closest)
      }
    }
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(activeIndex + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(activeIndex - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      goTo(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      goTo(projects.length - 1)
    }
  }

  const closeProject = useCallback(() => setSelected(null), [])

  return (
    <div className="project-carousel">
      <div className="project-carousel__toolbar">
        <div className="project-carousel__counter">
          <span>{String(activeIndex + 1).padStart(2, '0')}</span>
          <i />
          <span>{String(projects.length).padStart(2, '0')}</span>
          <em>SELECTED PROJECT</em>
        </div>

        <div className="project-carousel__hint">
          <GripHorizontal size={14} />
          <span>DRAG · SCROLL · ARROW KEYS</span>
        </div>

        <div className="project-carousel__controls">
          <button type="button" onClick={() => goTo(activeIndex - 1)} aria-label="Previous project">
            <ChevronLeft size={18} />
          </button>
          <button type="button" onClick={() => goTo(activeIndex + 1)} aria-label="Next project">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className={`project-carousel__viewport ${dragging ? 'is-dragging' : ''}`}
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected projects"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={(event) => {
          if (dragState.current.down) endDrag(event)
        }}
        onClickCapture={(event) => {
          if (!suppressClick.current) return
          event.preventDefault()
          event.stopPropagation()
          suppressClick.current = false
        }}
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="project-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
          >
            <ProjectCard
              project={project}
              isActive={activeIndex === index}
              onOpen={setSelected}
            />
          </div>
        ))}
      </div>

      <div className="project-carousel__progress-row">
        <div className="project-carousel__progress" aria-hidden="true">
          <span
            style={{
              width: `${((activeIndex + 1) / projects.length) * 100}%`,
            }}
          />
        </div>
        <div className="project-carousel__pagination" aria-label="Project pagination">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className={activeIndex === index ? 'is-active' : ''}
              onClick={() => goTo(index)}
              aria-label={`Go to ${project.title}`}
              aria-current={activeIndex === index ? 'true' : undefined}
            >
              <span>{project.number}</span>
            </button>
          ))}
        </div>
      </div>

      <ProjectDetail project={selected} onClose={closeProject} />
    </div>
  )
}
