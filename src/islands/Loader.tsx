// Full-screen loading page: Galaxy background, 0–100% counter, then a curtain-up exit.
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Galaxy from '../../components/Galaxy';
import { profile } from '../data/profile';

/** Shortest time the loader stays up, so the count reads as an animation. */
const MIN_MS = 2200;
/** Longest wait for slow assets before finishing anyway. */
const MAX_MS = 8000;

/** Track real loading: eager images, web fonts and the window load event. */
function trackAssets() {
  let done = 0;
  const images = [...document.images].filter(img => img.loading !== 'lazy');
  const total = images.length + 2;
  const bump = () => {
    done++;
  };
  images.forEach(img => {
    if (img.complete) bump();
    else {
      img.addEventListener('load', bump, { once: true });
      img.addEventListener('error', bump, { once: true });
    }
  });
  document.fonts.ready.then(bump, bump);
  if (document.readyState === 'complete') bump();
  else window.addEventListener('load', bump, { once: true });
  return () => Math.min(1, done / total);
}

export default function Loader() {
  const [gone, setGone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const progress = trackAssets();
    const start = performance.now();
    let shown = 0;
    let raf = 0;
    let finished = false;

    const finish = () => {
      finished = true;
      gsap
        .timeline({
          onComplete: () => {
            document.documentElement.classList.remove('is-loading');
            ScrollTrigger.refresh();
            setGone(true);
          }
        })
        .to(textRef.current, { y: -24, autoAlpha: 0, duration: 0.5, ease: 'power2.in', delay: 0.25 })
        .to(rootRef.current, { yPercent: -100, duration: 1.1, ease: 'power4.inOut' }, '-=0.1');
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      // Never run ahead of the clock (so it always counts up), and never ahead of real loading
      // unless the asset wait has timed out.
      const real = elapsed >= MAX_MS ? 1 : progress();
      const target = Math.min(real, elapsed / MIN_MS) * 100;
      shown += (target - shown) * 0.1;
      if (target - shown < 0.4) shown = target;

      const value = Math.floor(shown);
      if (countRef.current) countRef.current.textContent = String(value).padStart(3, '0');
      if (barRef.current) barRef.current.style.transform = `scaleX(${shown / 100})`;

      if (shown >= 100 && !finished) finish();
      else if (!finished) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (gone) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[100] overflow-hidden bg-black text-white" role="status" aria-live="polite">
      <Galaxy
        className="absolute inset-0"
        density={1.3}
        glowIntensity={0.35}
        starSpeed={0.6}
        speed={1.1}
        twinkleIntensity={0.4}
        rotationSpeed={0.08}
        saturation={0}
        mouseRepulsion
        repulsionStrength={1.5}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />

      <div ref={textRef} className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 md:p-12">
        <div className="flex items-start justify-between text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-400">
          <span>{profile.name}</span>
          <span className="text-right">{profile.role}</span>
        </div>

        <div>
          <div className="flex items-end justify-between gap-6">
            <p className="max-w-xs pb-3 text-xs uppercase tracking-[0.25em] text-neutral-400">Loading portfolio</p>
            <p className="loader-count leading-[0.8] tabular-nums">
              <span ref={countRef}>000</span>
              <span className="text-[0.35em] align-top text-neutral-500">%</span>
            </p>
          </div>
          <div className="mt-6 h-px w-full bg-white/15">
            <div ref={barRef} className="h-full origin-left bg-white" style={{ transform: 'scaleX(0)' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
