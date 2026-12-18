import { onMounted, onUnmounted, watch, nextTick } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Reusable GSAP entrance animations for Prosafe Biologicals.
 *
 * Conventions (applied via data attributes):
 * - data-anim="hero"            : Above-the-fold elements, slide-up immediately on mount (stagger: 0.12)
 * - data-anim="hero-left"       : Above-the-fold element sliding in from the left immediately on mount
 * - data-anim="hero-right"      : Above-the-fold element sliding in from the right immediately on mount
 * - data-anim="reveal"          : Below-the-fold block, slide-up on scroll (start: "top 85%", once: true)
 * - data-anim="reveal-left"     : Below-the-fold block, slide-in from left on scroll (x: -48 -> 0)
 * - data-anim="reveal-right"    : Below-the-fold block, slide-in from right on scroll (x: 48 -> 0)
 * - data-anim="zoom"            : Below-the-fold block, subtle scale-in on scroll (scale: 0.94 -> 1)
 * - data-anim="stagger"         : Multi-column grid container whose [data-anim-item] children cascade (stagger: 0.1)
 * - data-count-to="N"           : Smooth numeric count-up on scroll (optional data-count-prefix / data-count-suffix)
 *
 * Automatically wraps animations in gsap.matchMedia("(prefers-reduced-motion: no-preference)")
 * and gsap.context() scoped to rootRef, with complete cleanup on unmount.
 */
export function usePageAnimations(rootRef, watchSource = null) {
  let mm = null

  const initAnimations = () => {
    const rootEl = rootRef?.value
    if (!rootEl) return

    if (mm) {
      mm.revert()
      mm = null
    }

    mm = gsap.matchMedia()

    // Full motion when user has not requested reduced motion
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Above-the-fold Hero elements (immediate on mount)
        const heroEls = rootEl.querySelectorAll('[data-anim="hero"]')
        if (heroEls.length) {
          gsap.fromTo(
            heroEls,
            { autoAlpha: 0, y: 30 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.12,
              clearProps: 'willChange,transform'
            }
          )
        }

        const heroLeftEls = rootEl.querySelectorAll('[data-anim="hero-left"]')
        if (heroLeftEls.length) {
          gsap.fromTo(
            heroLeftEls,
            { autoAlpha: 0, x: '-100vw' },
            {
              autoAlpha: 1,
              x: 0,
              duration: 1.0,
              ease: 'power3.out',
              stagger: 0.1,
              clearProps: 'willChange,transform'
            }
          )
        }

        const heroRightEls = rootEl.querySelectorAll('[data-anim="hero-right"]')
        if (heroRightEls.length) {
          gsap.fromTo(
            heroRightEls,
            { autoAlpha: 0, x: '100vw' },
            {
              autoAlpha: 1,
              x: 0,
              duration: 1.05,
              delay: 0.1,
              ease: 'power3.out',
              clearProps: 'willChange,transform'
            }
          )
        }

        // 2. Below-the-fold slide-up sections / headers / blocks
        const revealEls = rootEl.querySelectorAll('[data-anim="reveal"]')
        revealEls.forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 36 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              clearProps: 'willChange,transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true
              }
            }
          )
        })

        // 2b. Below-the-fold slide-in from full LEFT screen edge
        const revealLeftEls = rootEl.querySelectorAll('[data-anim="reveal-left"]')
        revealLeftEls.forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, x: '-100vw' },
            {
              autoAlpha: 1,
              x: 0,
              duration: 1.05,
              ease: 'power3.out',
              clearProps: 'willChange,transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true
              }
            }
          )
        })

        // 2c. Below-the-fold slide-in from full RIGHT screen edge
        const revealRightEls = rootEl.querySelectorAll('[data-anim="reveal-right"]')
        revealRightEls.forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, x: '100vw' },
            {
              autoAlpha: 1,
              x: 0,
              duration: 1.05,
              ease: 'power3.out',
              clearProps: 'willChange,transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true
              }
            }
          )
        })

        // 2d. Below-the-fold subtle zoom-in reveal
        const zoomEls = rootEl.querySelectorAll('[data-anim="zoom"]')
        zoomEls.forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, scale: 0.94 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: 0.8,
              ease: 'power3.out',
              clearProps: 'willChange,transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true
              }
            }
          )
        })

        // 3. Below-the-fold multi-column grids / staggered cards
        const staggerGroups = rootEl.querySelectorAll('[data-anim="stagger"]')
        staggerGroups.forEach((group) => {
          const items = group.querySelectorAll(':scope > [data-anim-item], [data-anim-item]')
          if (!items.length) return

          gsap.fromTo(
            items,
            { autoAlpha: 0, y: 30 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.75,
              ease: 'power3.out',
              stagger: 0.1,
              clearProps: 'willChange,transform',
              scrollTrigger: {
                trigger: group,
                start: 'top 85%',
                once: true
              }
            }
          )
        })

        // 4. Number count-up animations ([data-count-to])
        const counterEls = rootEl.querySelectorAll('[data-count-to]')
        counterEls.forEach((el) => {
          const target = Number(el.getAttribute('data-count-to'))
          const suffix = el.getAttribute('data-count-suffix') || ''
          const prefix = el.getAttribute('data-count-prefix') || ''
          if (Number.isNaN(target)) return

          const counter = { val: 0 }
          el.textContent = `${prefix}0${suffix}`

          gsap.to(counter, {
            val: target,
            duration: 1.6,
            ease: 'power2.out',
            snap: { val: 1 },
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true
            },
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`
            }
          })
        })
      }, rootEl)

      // Refresh ScrollTrigger positions after layout settles
      ScrollTrigger.refresh()

      return () => {
        ctx.revert()
      }
    })

    // Reduced motion: ensure everything is immediately visible with no movement
    mm.add('(prefers-reduced-motion: reduce)', () => {
      const allAnimEls = rootEl.querySelectorAll(
        '[data-anim="hero"], [data-anim="hero-left"], [data-anim="hero-right"], [data-anim="reveal"], [data-anim="reveal-left"], [data-anim="reveal-right"], [data-anim="zoom"], [data-anim="stagger"] [data-anim-item]'
      )
      if (allAnimEls.length) {
        gsap.set(allAnimEls, { clearProps: 'opacity,visibility,transform,willChange' })
      }
    })
  }

  onMounted(async () => {
    await nextTick()
    initAnimations()
  })

  if (watchSource) {
    watch(watchSource, async () => {
      await nextTick()
      initAnimations()
    })
  }

  onUnmounted(() => {
    if (mm) {
      mm.revert()
      mm = null
    }
  })
}
