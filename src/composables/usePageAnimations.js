import { onMounted, onUnmounted, watch, nextTick } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Reusable GSAP slide-up & fade-in entrance animations for Prosafe Biologicals.
 *
 * Conventions (applied via data attributes):
 * - data-anim="hero"            : Above-the-fold elements, animated immediately on mount (stagger: 0.12)
 * - data-anim="reveal"          : Below-the-fold section/block, animated on scroll (start: "top 85%", once: true)
 * - data-anim="stagger"         : Multi-column grid container whose [data-anim-item] children cascade (stagger: 0.1)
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

        // 2. Below-the-fold single sections / headers / blocks
        const revealEls = rootEl.querySelectorAll('[data-anim="reveal"]')
        revealEls.forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 30 },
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
        '[data-anim="hero"], [data-anim="reveal"], [data-anim="stagger"] [data-anim-item]'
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
