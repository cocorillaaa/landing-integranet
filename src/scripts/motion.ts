import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

export type HeadlineEffect =
  | 'blur-pixzelle'
  | 'masked-lines-rise'
  | 'swiss-clip-wipe'
  | 'masked-words-slide'
  | 'editorial-italic-skew'
  | 'blueprint-char-draft'
  | 'scroll-ink-fill'
  | 'luxury-tracking-settle'
  | 'poster-stomp-mask';

export interface MotionOptions {
  headlineEffect?: HeadlineEffect;
}

/**
 * Editorial Motion Engine powered by GSAP 3.15+ SplitText + ScrollTrigger.
 * Supports 9 distinct headline reveal presets so every landing has its own kinetic identity.
 *
 * Supported data attributes:
 * - [data-blur-hero]   : Immediate load reveal for Hero H1
 * - [data-blur-reveal] : ScrollTrigger reveal for H2 / statements
 * - [data-reveal]      : Clean vertical fade-up reveal
 * - [data-stagger]     : Staggered entrance for direct children
 * - [data-clip-reveal] : Clean architectural bottom-to-top clip reveal for imagery
 */
export function initMotion(root: ParentNode = document, options: MotionOptions = {}) {
  const headlineEffect: HeadlineEffect = options.headlineEffect ?? 'blur-pixzelle';
  const mm = gsap.matchMedia();

  const run = () => {
    mm.add('(prefers-reduced-motion: reduce)', () => {
      const targets = root.querySelectorAll<HTMLElement>(
        '[data-hero-eyebrow], [data-blur-hero], [data-blur-reveal], [data-pixzelle-fade], [data-reveal], [data-clip-reveal], [data-stagger] > *'
      );
      gsap.set(targets, { opacity: 1, filter: 'none', clearProps: 'transform,clipPath,letterSpacing' });
      document.documentElement.classList.remove('ig-motion-pending');
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const animateHeadline = (el: HTMLElement, isHero: boolean) => {
        if (el.dataset.splitReady === 'true') return;
        el.dataset.splitReady = 'true';
        el.dataset.motionEffect = headlineEffect;

        // Avoid balance breaking SplitText line boxes
        el.style.textWrap = 'wrap';

        // Helper: run either immediately (hero) or on scroll enter (section)
        const triggerOnce = (tl: gsap.core.Timeline | gsap.core.Tween) => {
          if (isHero) {
            tl.play(0);
          } else {
            tl.pause(0);
            ScrollTrigger.create({
              trigger: el,
              start: 'top 90%',
              once: true,
              onEnter: () => tl.play(),
            });
          }
          return tl;
        };

        // 1. Pixzelle progressive word blur-to-sharp (L1, L2)
        if (headlineEffect === 'blur-pixzelle') {
          const split = SplitText.create(el, {
            type: 'words',
            wordsClass: 'ig-word',
            aria: 'auto',
          });
          const words = split.words as HTMLElement[];
          if (!words.length) return;

          const regularWords: HTMLElement[] = [];
          const accentWords: HTMLElement[] = [];

          words.forEach((word) => {
            word.style.transformOrigin = '50% 100%';
            word.style.willChange = 'transform, opacity, filter';
            const isAccent =
              word.classList.contains('blur-accent') ||
              word.closest('.blur-accent') !== null ||
              word.querySelector('.blur-accent') !== null;
            if (isAccent) accentWords.push(word);
            else regularWords.push(word);
          });

          const step = Math.min(0.06, 0.45 / Math.max(words.length, 1));
          gsap.set(regularWords, { opacity: 0.01, filter: 'blur(8px)', scale: 0.9, y: '0.22em' });
          if (accentWords.length) {
            gsap.set(accentWords, { opacity: 0.01, filter: 'blur(8px)', scale: 0.45, y: '0.1em' });
          }

          const tl = gsap.timeline({
            paused: !isHero,
            defaults: { overwrite: 'auto' },
            onComplete: () => {
              gsap.set(words, {
                opacity: 1,
                filter: 'none',
                scale: 1,
                y: 0,
                clearProps: 'willChange,filter,transform',
              });
            },
          });

          if (regularWords.length) {
            tl.to(
              regularWords,
              {
                opacity: 1,
                filter: 'blur(0px)',
                scale: 1,
                y: 0,
                duration: 0.68,
                ease: 'power3.out',
                stagger: (i: number) => i * step,
              },
              0
            );
          }

          if (accentWords.length) {
            tl.to(
              accentWords,
              {
                opacity: 1,
                filter: 'blur(0px)',
                scale: 1,
                y: 0,
                duration: 0.85,
                ease: 'back.out(1.65)',
                stagger: (i: number) => 0.18 + i * step,
              },
              0
            );
          }

          triggerOnce(tl);
          return;
        }

        // 2. Scroll-linked progressive ink fill (L8 sections; hero uses masked-lines-rise)
        if (headlineEffect === 'scroll-ink-fill' && !isHero) {
          const split = SplitText.create(el, {
            type: 'words',
            wordsClass: 'ig-word',
            aria: 'auto',
          });
          const words = split.words as HTMLElement[];
          if (!words.length) return;

          gsap.fromTo(
            words,
            { opacity: 0.18 },
            {
              opacity: 1,
              stagger: 0.08,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                end: 'top 62%',
                scrub: 0.4,
              },
            }
          );
          return;
        }

        // 3. Masked lines rise (L3, Hub, L8 Hero)
        if (headlineEffect === 'masked-lines-rise' || (headlineEffect === 'scroll-ink-fill' && isHero)) {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'ig-line',
            aria: 'auto',
            autoSplit: true,
            onSplit(self) {
              const lines = self.lines as HTMLElement[];
              const tween = gsap.fromTo(
                lines,
                { yPercent: 112, opacity: 0.01 },
                {
                  yPercent: 0,
                  opacity: 1,
                  duration: 0.82,
                  stagger: 0.09,
                  ease: 'power4.out',
                  clearProps: 'transform,willChange',
                  paused: !isHero,
                }
              );
              return triggerOnce(tween);
            },
          });
          return;
        }

        // 4. Swiss horizontal clip wipe (L4)
        if (headlineEffect === 'swiss-clip-wipe') {
          SplitText.create(el, {
            type: 'lines',
            linesClass: 'ig-line',
            aria: 'auto',
            autoSplit: true,
            onSplit(self) {
              const lines = self.lines as HTMLElement[];
              const tween = gsap.fromTo(
                lines,
                { clipPath: 'inset(0% 100% 0% 0%)', x: -14, opacity: 0.2 },
                {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  x: 0,
                  opacity: 1,
                  duration: 0.78,
                  stagger: 0.08,
                  ease: 'expo.out',
                  clearProps: 'clipPath,transform,willChange',
                  paused: !isHero,
                }
              );
              return triggerOnce(tween);
            },
          });
          return;
        }

        // 5. Masked words diagonal slide (L5)
        if (headlineEffect === 'masked-words-slide') {
          const split = SplitText.create(el, {
            type: 'words',
            mask: 'words',
            wordsClass: 'ig-word',
            aria: 'auto',
          });
          const words = split.words as HTMLElement[];
          if (!words.length) return;
          const step = Math.min(0.05, 0.36 / Math.max(words.length, 1));
          const tween = gsap.fromTo(
            words,
            { yPercent: 108, x: -6, opacity: 0.01 },
            {
              yPercent: 0,
              x: 0,
              opacity: 1,
              duration: 0.65,
              stagger: step,
              ease: 'power3.out',
              clearProps: 'transform,willChange',
              paused: !isHero,
            }
          );
          triggerOnce(tween);
          return;
        }

        // 6. Editorial italic tilt rise (L6)
        if (headlineEffect === 'editorial-italic-skew') {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'ig-line',
            aria: 'auto',
            autoSplit: true,
            onSplit(self) {
              const lines = self.lines as HTMLElement[];
              gsap.set(lines, { transformOrigin: '0% 100%' });
              const tween = gsap.fromTo(
                lines,
                { yPercent: 118, rotateZ: 2.2, opacity: 0.01 },
                {
                  yPercent: 0,
                  rotateZ: 0,
                  opacity: 1,
                  duration: 0.88,
                  stagger: 0.095,
                  ease: 'power4.out',
                  clearProps: 'transform,willChange',
                  paused: !isHero,
                }
              );
              return triggerOnce(tween);
            },
          });
          return;
        }

        // 7. Blueprint plotter char draft (L7)
        if (headlineEffect === 'blueprint-char-draft') {
          const split = SplitText.create(el, {
            type: 'words,chars',
            wordsClass: 'ig-word',
            charsClass: 'ig-char',
            aria: 'auto',
          });
          const chars = split.chars as HTMLElement[];
          if (!chars.length) return;
          const step = Math.min(0.018, 0.52 / Math.max(chars.length, 1));
          const tween = gsap.fromTo(
            chars,
            { opacity: 0, x: -6 },
            {
              opacity: 1,
              x: 0,
              duration: 0.28,
              stagger: step,
              ease: 'power2.out',
              clearProps: 'transform,willChange',
              paused: !isHero,
            }
          );
          triggerOnce(tween);
          return;
        }

        // 8. Luxury sculptural tracking settle (L9)
        if (headlineEffect === 'luxury-tracking-settle') {
          SplitText.create(el, {
            type: 'lines',
            linesClass: 'ig-line',
            aria: 'auto',
            autoSplit: true,
            onSplit(self) {
              const lines = self.lines as HTMLElement[];
              const tween = gsap.fromTo(
                lines,
                { opacity: 0, y: 20, letterSpacing: '0.045em' },
                {
                  opacity: 1,
                  y: 0,
                  letterSpacing: '0em',
                  duration: 1.05,
                  stagger: 0.12,
                  ease: 'power2.out',
                  clearProps: 'transform,letterSpacing,willChange',
                  paused: !isHero,
                }
              );
              return triggerOnce(tween);
            },
          });
          return;
        }

        // 9. Poster stomp masked rise (L10)
        if (headlineEffect === 'poster-stomp-mask') {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'ig-line',
            aria: 'auto',
            autoSplit: true,
            onSplit(self) {
              const lines = self.lines as HTMLElement[];
              gsap.set(lines, { transformOrigin: '50% 100%' });
              const tween = gsap.fromTo(
                lines,
                { yPercent: 120, scaleY: 1.18, opacity: 0.01 },
                {
                  yPercent: 0,
                  scaleY: 1,
                  opacity: 1,
                  duration: 0.72,
                  stagger: 0.075,
                  ease: 'expo.out',
                  clearProps: 'transform,willChange',
                  paused: !isHero,
                }
              );
              return triggerOnce(tween);
            },
          });
        }
      };

      // Hero eyebrow entrance (immediate on load, prevents static-to-animated blink)
      root.querySelectorAll<HTMLElement>('[data-hero-eyebrow]').forEach((el) => {
        if (el.dataset.motionReady === 'true') return;
        el.dataset.motionReady = 'true';
        gsap.fromTo(
          el,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.48,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      });

      // Hero headlines (animate immediately on load)
      root.querySelectorAll<HTMLElement>('[data-blur-hero]').forEach((el) => {
        animateHeadline(el, true);
      });

      // Section headlines (animated on scroll according to preset)
      root.querySelectorAll<HTMLElement>('[data-blur-reveal]').forEach((el) => {
        animateHeadline(el, false);
      });

      // Pixzelle-style progressive word-by-word fade + blur-to-sharp reveal for subtitles
      root.querySelectorAll<HTMLElement>('[data-pixzelle-fade]').forEach((el) => {
        if (el.dataset.pixzelleReady === 'true') return;
        el.dataset.pixzelleReady = 'true';
        el.style.textWrap = 'wrap';

        const split = SplitText.create(el, {
          type: 'words',
          wordsClass: 'ig-word',
          aria: 'auto',
        });
        const words = split.words as HTMLElement[];
        if (!words.length) return;

        const isHero = el.dataset.pixzelleFade === 'hero';
        const step = Math.min(0.045, 0.55 / Math.max(words.length, 1));

        words.forEach((word) => {
          word.style.transformOrigin = '50% 100%';
          word.style.willChange = 'transform, opacity, filter';
        });

        gsap.set(words, { opacity: 0.01, filter: 'blur(6px)', scale: 0.94, y: '0.18em' });

        const tween = gsap.to(words, {
          opacity: 1,
          filter: 'blur(0px)',
          scale: 1,
          y: 0,
          duration: 0.62,
          ease: 'power3.out',
          stagger: step,
          delay: isHero ? 0.24 : 0.06,
          paused: !isHero,
          onComplete: () => {
            gsap.set(words, {
              opacity: 1,
              filter: 'none',
              scale: 1,
              y: 0,
              clearProps: 'willChange,filter,transform',
            });
          },
        });

        if (!isHero) {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 90%',
            once: true,
            onEnter: () => tween.play(),
          });
        }
      });

      // Subtle vertical reveal
      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        el.dataset.revealReady = 'true';
        gsap.fromTo(
          el,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });

      // Clean staggered children
      root.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
        const items = Array.from(group.children) as HTMLElement[];
        if (!items.length) return;
        gsap.fromTo(
          items,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.075,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // Architectural image clip reveal
      root.querySelectorAll<HTMLElement>('[data-clip-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.35, clipPath: 'inset(10% 0% 0% 0%)' },
          {
            opacity: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // All hero entrance initial hidden states are set synchronously above; reveal cleanly now
      document.documentElement.classList.remove('ig-motion-pending');
    });
  };

  let started = false;
  const startOnce = () => {
    if (started) return;
    started = true;
    run();
    ScrollTrigger.refresh();
  };

  if (document.fonts && document.fonts.ready) {
    Promise.race([
      document.fonts.ready,
      new Promise<void>((resolve) => window.setTimeout(resolve, 900)),
    ]).then(startOnce);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  } else {
    startOnce();
  }

  return () => mm.revert();
}
