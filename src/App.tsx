import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Flame, Layers, Sparkles, X, Menu, Compass } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Edition {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  glaze: string;
  firing: string;
  dimensions: string;
  notes: string;
  image: string;
}

const EDITIONS: Edition[] = [
  {
    id: 'kuro-01',
    code: 'ED. 01',
    title: 'Moss Caddy',
    subtitle: 'Pocket stoneware tea & incense vessel',
    glaze: 'Reduced Sage Ash #402',
    firing: '1,280Â°C Â· 42 hrs',
    dimensions: '78 Ã— 78 Ã— 46 mm',
    notes:
      'Wheel-trimmed and pressed into plaster forms for a palm-warm square silhouette, finished with a subtle carved studio star on the lid.',
    image: './images/hero-vessel.jpg',
  },
  {
    id: 'kuro-02',
    code: 'ED. 02',
    title: 'Monolith Trio',
    subtitle: 'Cylinder, speckled bowl & geometric pourer',
    glaze: 'Iron Oxblood & Raw Shigaraki',
    firing: '1,295Â°C Â· 48 hrs',
    dimensions: 'Set of 3 Â· 120â€“240 mm',
    notes:
      'Thrown from iron-rich mountain clay left partly unglazed along the foot ring so the raw mineral grain stays exposed to the touch.',
    image: './images/vessels-editorial.jpg',
  },
  {
    id: 'kuro-03',
    code: 'ED. 03',
    title: 'Kiln Archive',
    subtitle: 'Seasonal drying-shelf architectural studies',
    glaze: 'Pale Oat & Unfired Bisque',
    firing: 'Slow Air-Dry Â· 14 Days',
    dimensions: 'Commission Series',
    notes:
      'Small numbered runs crafted for quiet dining rooms, galleries, and listening spaces where weight, light, and surface tension matter.',
    image: './images/kiln-studio.jpg',
  },
];

const STAGES = [
  {
    step: '01',
    title: 'Local Mineral Clay',
    detail:
      'We blend iron-bearing mountain stoneware with coarse river grog, wedging each block by hand until air pockets disappear.',
    temp: 'Ambient Â· 72 hrs rest',
  },
  {
    step: '02',
    title: 'Slow Bisque & Trim',
    detail:
      'Every vessel dries slowly on pale oak shelving before careful foot trimming and a first low-temperature stabilization fire.',
    temp: '920Â°C Â· 18 hrs',
  },
  {
    step: '03',
    title: 'Wood-Ash Reduction',
    detail:
      'Sealed inside our brick chamber, natural cedar ash fuses directly to the clay body, producing velvety matte rims no factory can repeat.',
    temp: '1,280Â°C Â· 42 hrs',
  },
];

function StudioMark({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.5a1.4 1.4 0 0 1 1.4 1.4v5.17l4.48-2.59a1.4 1.4 0 1 1 1.4 2.42L14.8 11.5l4.48 2.59a1.4 1.4 0 0 1-1.4 2.42L13.4 13.93v5.17a1.4 1.4 0 1 1-2.8 0v-5.17l-4.48 2.58a1.4 1.4 0 0 1-1.4-2.42L9.2 11.5 4.72 8.9a1.4 1.4 0 1 1 1.4-2.42l4.48 2.59V3.9A1.4 1.4 0 0 1 12 2.5Z" />
    </svg>
  );
}

function RadialMetric({ percent, color }: { percent: number; color: string }) {
  const r = 24;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - percent / 100);
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14 -rotate-90" aria-hidden="true">
      <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(234,232,223,0.16)" strokeWidth="5.5" />
      <circle
        className="radial-arc"
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
      />
    </svg>
  );
}

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeEdition, setActiveEdition] = useState<Edition | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    (window as unknown as { __LENIS__?: typeof lenis }).__LENIS__ = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Top scroll progress bar
      gsap.to('.scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      });

      // Hero load choreography
      gsap.from('.hero-line', {
        yPercent: 110,
        opacity: 0,
        duration: 1.0,
        stagger: 0.1,
        ease: 'power4.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-fade', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-vessel-wrap', {
        scale: 0.94,
        y: 44,
        opacity: 0,
        duration: 1.15,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Hero blueprint SVG path draw
      gsap.utils.toArray<SVGPathElement>('.grid-line-path').forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: 'power2.out',
          delay: 0.15,
        });
      });

      // Scrubbed hero parallax depth
      gsap.to('.hero-vessel-parallax', {
        y: -48,
        scale: 1.03,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-float-card', {
        y: -72,
        ease: 'none',
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-node-badge', {
        y: -36,
        rotation: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Word-by-word scroll reveal on manifesto (stays readable after scrolling past)
      gsap.fromTo(
        '.manifesto-word',
        { opacity: 0.35, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.025,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.manifesto-section',
            start: 'top 80%',
            once: true,
          },
        }
      );

      // KPI counter animations
      gsap.utils.toArray<HTMLElement>('.kpi-number').forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const suffix = el.dataset.suffix || '';
        const format = el.dataset.comma === 'true';
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            const v = Math.round(counter.val);
            el.textContent = (format ? v.toLocaleString() : String(v)) + suffix;
          },
        });
      });

      // Scroll-triggered reveals for every section block & card
      gsap.utils.toArray<HTMLElement>('.scroll-reveal').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.fromTo(
        '.scroll-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.collection-grid',
            start: 'top 92%',
            once: true,
          },
        }
      );

      // Image inner parallax
      gsap.utils.toArray<HTMLElement>('.parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.12, yPercent: -4 },
          {
            scale: 1.0,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // Process stages line progression
      gsap.from('.stage-row', {
        x: -24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.process-list',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.process-progress-fill', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.process-list',
          start: 'top 78%',
          end: 'bottom 58%',
          scrub: 0.4,
        },
      });

      // Footer oversized wordmark lift
      gsap.from('.footer-wordmark', {
        yPercent: 30,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: 'footer',
          start: 'top 85%',
          once: true,
        },
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#EAE8DF] text-[#1A1514]">
      {/* Scroll progress indicator */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none">
        <div className="scroll-progress h-full w-full origin-left scale-x-0 bg-[#6F2E32]" />
      </div>

      {/* Floating minimalist pill navigation */}
      <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-8">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between">
          <div className="flex items-center gap-0 rounded-sm bg-[#E2DFD4]/85 backdrop-blur-md border border-[#1A1514]/8 p-1 shadow-[0_6px_24px_rgba(26,21,20,0.06)]">
            <a
              href="#top"
              className="flex items-center gap-2.5 px-3 py-1.5 text-sm font-semibold tracking-tight text-[#1A1514]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#1A1514] text-[#EAE8DF]">
                <StudioMark className="w-3.5 h-3.5" />
              </span>
              <span>kuro.</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="ml-1 flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#2C1514] text-[#EAE8DF] transition-transform duration-300 hover:scale-105 cursor-pointer"
            >
              {menuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            <a
              href="#collection"
              className="rounded-sm bg-[#6F2E32] px-5 py-2.5 text-xs font-medium tracking-wide text-[#EAE8DF] transition-all duration-300 hover:bg-[#2C1514] hover:-translate-y-0.5 shadow-[0_6px_20px_rgba(111,46,50,0.18)]"
            >
              Collection
            </a>
            <a
              href="#visit"
              className="rounded-sm bg-[#F8F6F0] border border-[#1A1514]/10 px-5 py-2.5 text-xs font-medium tracking-wide text-[#1A1514] transition-all duration-300 hover:bg-[#1A1514] hover:text-[#EAE8DF] hover:-translate-y-0.5"
            >
              Book Visit
            </a>
          </nav>
        </div>

        {/* Slide-down studio drawer */}
        {menuOpen && (
          <div className="mx-auto mt-3 max-w-[320px] sm:ml-4 md:ml-8 rounded-sm bg-[#2C1514] p-6 text-[#EAE8DF] shadow-2xl border border-[#EAE8DF]/10">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EAE8DF]/50 mb-4">
              */ Navigation /
            </p>
            <div className="flex flex-col gap-3 text-lg font-medium tracking-tight">
              <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-[#D5A39B] transition-colors">
                Manifesto
              </a>
              <a href="#collection" onClick={() => setMenuOpen(false)} className="hover:text-[#D5A39B] transition-colors">
                Stoneware Editions
              </a>
              <a href="#process" onClick={() => setMenuOpen(false)} className="hover:text-[#D5A39B] transition-colors">
                Firing Process
              </a>
              <a href="#visit" onClick={() => setMenuOpen(false)} className="hover:text-[#D5A39B] transition-colors">
                Kyoto &amp; Copenhagen
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section
        id="top"
        className="hero-section relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:min-h-[900px] flex flex-col justify-between bg-[#EAE8DF]"
      >
        {/* Subtle blueprint architectural grid lines */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 1440 960"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className="grid-line-path" d="M0 320 H220 L250 350 H520" fill="none" stroke="#9B9488" strokeWidth="1" />
          <path className="grid-line-path" d="M1440 310 H1210 L1180 340 H940" fill="none" stroke="#9B9488" strokeWidth="1" />
          <path className="grid-line-path" d="M0 540 H360 L390 570 H540" fill="none" stroke="#9B9488" strokeWidth="1" />
          <path className="grid-line-path" d="M1440 520 H1080 L1050 550 H920" fill="none" stroke="#9B9488" strokeWidth="1" />
          <path className="grid-line-path" d="M180 320 V760" fill="none" stroke="#9B9488" strokeWidth="1" />
          <path className="grid-line-path" d="M1260 310 V760" fill="none" stroke="#9B9488" strokeWidth="1" />
          <path className="grid-line-path" d="M40 690 H1400" fill="none" stroke="#9B9488" strokeWidth="0.75" />
          <circle cx="180" cy="320" r="3" fill="#6F2E32" />
          <circle cx="1260" cy="310" r="3" fill="#6F2E32" />
          <rect x="430" y="558" width="44" height="22" rx="4" fill="#E2DFD4" stroke="#9B9488" />
          <rect x="970" y="538" width="44" height="22" rx="4" fill="#E2DFD4" stroke="#9B9488" />
        </svg>

        {/* Floating node star emblem */}
        <div className="hero-node-badge hidden lg:flex absolute right-[13%] top-[34%] z-20 h-14 w-14 items-center justify-center rounded-xl bg-[#EAE8DF] border border-[#1A1514]/10 shadow-[0_14px_34px_rgba(26,21,20,0.08)]">
          <StudioMark className="w-6 h-6 text-[#1A1514]" />
        </div>

        {/* Centered editorial headline */}
        <div className="relative z-20 mx-auto max-w-4xl px-6 text-center">
          <div className="hero-fade inline-flex items-center gap-2 rounded-full bg-[#E2DFD4] border border-[#1A1514]/8 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#1A1514]/80 mb-6">
            <span className="h-2 w-2 rounded-xs bg-[#6F2E32]" />
            Fired at 1,280Â°C Â· Kyoto &amp; Copenhagen
          </div>

          <h1 className="text-[clamp(2.8rem,6.4vw,5.4rem)] font-medium leading-[1.03] tracking-[-0.045em] text-[#1A1514]">
            <span className="reveal-mask">
              <span className="hero-line block">
                Tactile <span className="text-[#8D857B]">Ceramic</span>
              </span>
            </span>
            <span className="reveal-mask">
              <span className="hero-line block">Architecture</span>
            </span>
          </h1>

          <p className="hero-fade mx-auto mt-5 max-w-md text-sm sm:text-base leading-relaxed text-[#6E6760]">
            Small-batch stoneware vessels shaped for calm rooms, slow rituals, and honest natural wear.
          </p>

          <div className="hero-fade mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#collection"
              className="group inline-flex items-center gap-2 rounded-sm bg-[#6F2E32] px-6 py-3 text-xs font-medium tracking-wide text-[#EAE8DF] transition-all duration-300 hover:bg-[#2C1514] hover:-translate-y-0.5 shadow-[0_12px_28px_rgba(111,46,50,0.22)]"
            >
              Explore Editions
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#process"
              className="inline-flex items-center gap-2 rounded-sm bg-[#F8F6F0] border border-[#1A1514]/12 px-6 py-3 text-xs font-medium tracking-wide text-[#1A1514] transition-all duration-300 hover:bg-[#1A1514] hover:text-[#EAE8DF] hover:-translate-y-0.5"
            >
              Firing Journal
            </a>
          </div>
        </div>

        {/* Central visual composition */}
        <div className="relative z-10 mx-auto mt-10 w-full max-w-[1380px] px-6 grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
          {/* Corner editorial /Info/ block */}
          <div className="hero-fade lg:col-span-4 order-2 lg:order-1 pb-2">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6760] mb-3">
              <StudioMark className="w-3 h-3 text-[#6F2E32]" />
              <span>/Info/</span>
            </div>
            <p className="max-w-[360px] text-lg sm:text-[19px] leading-[1.35] tracking-[-0.02em] text-[#1A1514]">
              Kuro turns raw mineral clay into{' '}
              <span className="text-[#7C756D]">quiet sculptural objects</span>, pairing Japanese reduction kilns with
              clean Nordic proportion.
            </p>
          </div>

          {/* Center vessel photograph */}
          <div className="hero-vessel-wrap lg:col-span-4 order-1 lg:order-2 flex justify-center">
            <div className="hero-vessel-parallax relative w-full max-w-[400px] aspect-[4/4.3] overflow-hidden rounded-t-[180px] rounded-b-sm shadow-[0_32px_80px_rgba(44,21,20,0.16)] border border-[#1A1514]/8 bg-[#E4E1D6]">
              <img
                src="./images/hero-vessel.jpg"
                alt="Hand holding Kuro matte sage-olive stoneware pocket vessel with warm rim glow"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Floating telemetry / glaze cards */}
          <div className="lg:col-span-4 order-3 grid grid-cols-2 gap-3 pb-2">
            <div className="hero-float-card rounded-md bg-[#2C1514] p-4 text-[#EAE8DF] shadow-[0_20px_48px_rgba(44,21,20,0.22)] border border-[#EAE8DF]/10">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#EAE8DF]/65">
                <span>Ash Glaze</span>
                <span className="rounded bg-[#6F2E32] px-1.5 py-0.5 text-[9px] text-[#EAE8DF]">#402</span>
              </div>
              <p className="mt-3 text-xl font-medium tracking-tight">1,280Â°C</p>
              <p className="mt-1 text-[11px] text-[#EAE8DF]/55">Peak reduction heat</p>
              <div className="mt-4 flex items-center justify-between">
                <RadialMetric percent={84} color="#D8A69E" />
                <div className="text-right text-[10px] text-[#EAE8DF]/60 leading-snug">
                  <div className="text-[#EAE8DF] font-medium">Cedar Ash</div>
                  <div>Matte mineral</div>
                </div>
              </div>
            </div>

            <div className="hero-float-card rounded-md bg-[#2C1514] p-4 text-[#EAE8DF] shadow-[0_20px_48px_rgba(44,21,20,0.22)] border border-[#EAE8DF]/10">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#EAE8DF]/65">
                <span>Kiln Cycle</span>
                <span className="rounded bg-[#6F2E32] px-1.5 py-0.5 text-[9px] text-[#EAE8DF]">Live</span>
              </div>
              <p className="mt-3 text-xl font-medium tracking-tight">42 hrs</p>
              <p className="mt-1 text-[11px] text-[#EAE8DF]/55">Slow natural cool</p>
              <div className="mt-4 flex items-center justify-between">
                <RadialMetric percent={68} color="#EAE8DF" />
                <div className="text-right text-[10px] text-[#EAE8DF]/60 leading-snug">
                  <div className="text-[#EAE8DF] font-medium">Batch 14</div>
                  <div>24 pieces left</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MANIFESTO SECTION (Deep Espresso) */}
      <section
        id="about"
        className="manifesto-section relative bg-[#2C1514] text-[#EAE8DF] py-24 sm:py-32 px-6 overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_0%,_#6F2E32_0%,_transparent_62%)]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="scroll-reveal inline-flex items-center gap-2 rounded-xs bg-[#EAE8DF] px-3 py-1 text-[10px] font-mono font-medium uppercase tracking-[0.18em] text-[#2C1514] mb-10">
            <StudioMark className="w-3 h-3 text-[#6F2E32]" />
            <span>About Kuro</span>
          </div>

          <h2 className="text-[clamp(1.75rem,3.6vw,3.15rem)] font-medium leading-[1.2] tracking-[-0.03em] text-[#EAE8DF]">
            <span className="manifesto-word">Kuro</span>
            <span className="inline-flex align-middle items-center gap-1 mx-2 rounded-md bg-[#EAE8DF]/10 border border-[#EAE8DF]/15 p-1 -translate-y-1">
              <span className="flex h-7 w-7 items-center justify-center rounded bg-[#3E2220] text-[#D8A69E]">
                <Flame className="w-3.5 h-3.5" />
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded bg-[#6F2E32] text-[#EAE8DF]">
                <Layers className="w-3.5 h-3.5" />
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded bg-[#EAE8DF] text-[#2C1514]">
                <StudioMark className="w-3.5 h-3.5" />
              </span>
            </span>
            {'shapes unhurried stoneware for quiet interiors, '.split(' ').map((w, i) => (
              <span key={`a-${i}`} className="manifesto-word">
                {w}
              </span>
            ))}
            <span className="text-[#B89D96]">
              {'balancing tactile raw clay with crisp architectural lines '.split(' ').map((w, i) => (
                <span key={`b-${i}`} className="manifesto-word">
                  {w}
                </span>
              ))}
            </span>
            {'so every piece ages beautifully with daily use.'.split(' ').map((w, i) => (
              <span key={`c-${i}`} className="manifesto-word">
                {w}
              </span>
            ))}
          </h2>

          {/* KPI Band */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#EAE8DF]/15 border-t border-[#EAE8DF]/15 pt-12">
            <div className="scroll-reveal py-6 md:py-2 px-6">
              <div
                className="kpi-number text-[clamp(2.5rem,4.5vw,3.6rem)] font-medium tracking-[-0.04em]"
                data-target="1280"
                data-suffix="Â°C"
                data-comma="true"
              >
                0Â°C
              </div>
              <p className="mt-2 text-xs sm:text-sm text-[#EAE8DF]/60">Peak Wood-Ash Firing</p>
            </div>

            <div className="scroll-reveal py-6 md:py-2 px-6">
              <div
                className="kpi-number text-[clamp(2.5rem,4.5vw,3.6rem)] font-medium tracking-[-0.04em]"
                data-target="480"
                data-suffix="+"
              >
                0+
              </div>
              <p className="mt-2 text-xs sm:text-sm text-[#EAE8DF]/60">Numbered Bespoke Editions</p>
            </div>

            <div className="scroll-reveal py-6 md:py-2 px-6">
              <div
                className="kpi-number text-[clamp(2.5rem,4.5vw,3.6rem)] font-medium tracking-[-0.04em]"
                data-target="18"
                data-suffix=""
              >
                0
              </div>
              <p className="mt-2 text-xs sm:text-sm text-[#EAE8DF]/60">Resident Potters &amp; Glaze Chemists</p>
            </div>
          </div>
        </div>
      </section>

      {/* COLLECTION GRID */}
      <section id="collection" className="bg-[#EAE8DF] py-24 sm:py-32 px-6">
        <div className="mx-auto max-w-[1320px]">
          <div className="scroll-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6F2E32] mb-3">
                */ Archive / 2027
              </p>
              <h2 className="text-[clamp(2.1rem,4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#1A1514]">
                Small-batch vessels
                <br />
                <span className="text-[#8D857B]">made to be held.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#6E6760]">
              Each firing yields slight mineral shifts in glaze density and rim tone. Select any study to inspect clay
              body and kiln notes.
            </p>
          </div>

          <div className="collection-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {EDITIONS.map((item) => (
              <article
                key={item.id}
                onClick={() => setActiveEdition(item)}
                className="scroll-card group cursor-pointer rounded-md bg-[#E2DFD4] border border-[#1A1514]/8 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(44,21,20,0.12)]"
              >
                <div className="relative aspect-[4/4.4] overflow-hidden bg-[#2C1514]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="parallax-img h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-xs bg-[#EAE8DF]/92 backdrop-blur px-2.5 py-1 font-mono text-[10px] font-medium tracking-widest text-[#1A1514]">
                    {item.code}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-medium tracking-tight text-[#1A1514]">{item.title}</h3>
                      <p className="mt-1 text-sm text-[#6E6760]">{item.subtitle}</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#1A1514]/15 text-[#1A1514] transition-all duration-300 group-hover:bg-[#6F2E32] group-hover:border-[#6F2E32] group-hover:text-[#EAE8DF]">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#1A1514]/10 flex items-center justify-between font-mono text-[11px] text-[#6E6760]">
                    <span>{item.glaze}</span>
                    <span>{item.dimensions}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section id="process" className="bg-[#E2DFD4] border-y border-[#1A1514]/10 py-24 sm:py-32 px-6">
        <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 scroll-reveal">
            <div className="relative aspect-[4/3.2] overflow-hidden rounded-md shadow-[0_24px_60px_rgba(44,21,20,0.12)]">
              <img
                src="./images/kiln-studio.jpg"
                alt="Minimalist Kuro ceramic studio drying shelves with unfired stoneware vessels"
                className="parallax-img h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-[#6E6760]">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#6F2E32]" />
                35.0116Â° N, 135.7681Â° E â€” Kyoto Kiln House
              </span>
              <span>Batch 14 Drying</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="scroll-reveal font-mono text-[11px] uppercase tracking-[0.18em] text-[#6F2E32] mb-3">
              */ Discipline /
            </p>
            <h2 className="scroll-reveal text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.035em] text-[#1A1514]">
              Three deliberate stages from earth to table.
            </h2>

            <div className="relative mt-6 h-[2px] w-full bg-[#1A1514]/12 overflow-hidden">
              <div className="process-progress-fill h-full w-full origin-left scale-x-0 bg-[#6F2E32]" />
            </div>

            <div className="process-list mt-8 divide-y divide-[#1A1514]/12">
              {STAGES.map((stage) => (
                <div key={stage.step} className="stage-row py-6 flex flex-col sm:flex-row sm:items-start gap-4">
                  <span className="font-mono text-xs font-medium text-[#6F2E32] pt-1 w-10 shrink-0">
                    /{stage.step}/
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-medium tracking-tight text-[#1A1514]">{stage.title}</h3>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#6E6760] bg-[#EAE8DF] px-2 py-0.5 rounded-xs">
                        {stage.temp}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E6760]">{stage.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VISIT & FOOTER */}
      <footer id="visit" className="bg-[#210F0E] text-[#EAE8DF] pt-24 pb-10 px-6 overflow-hidden">
        <div className="mx-auto max-w-[1320px]">
          <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#EAE8DF]/12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8A69E] mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Private Viewing</span>
              </div>
              <h2 className="text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.08] tracking-[-0.035em]">
                Receive notes before the next kiln opens.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#EAE8DF]/65">
                We release numbered editions four times a year with priority appointments in Kyoto and Copenhagen.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              {submitted ? (
                <div className="rounded-md bg-[#2C1514] border border-[#EAE8DF]/15 p-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#D8A69E]">Registered</p>
                  <p className="mt-2 text-lg font-medium">You're on the Batch 15 studio dispatch list.</p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs underline underline-offset-4 text-[#EAE8DF]/70 hover:text-[#EAE8DF] cursor-pointer"
                  >
                    Add another email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="collector@studio.com"
                    className="flex-1 rounded-sm bg-[#2C1514] border border-[#EAE8DF]/18 px-5 py-3.5 text-sm text-[#EAE8DF] placeholder:text-[#EAE8DF]/40 focus:outline-none focus:border-[#D8A69E]"
                  />
                  <button
                    type="submit"
                    className="rounded-sm bg-[#EAE8DF] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#210F0E] transition-all duration-300 hover:bg-[#D8A69E] cursor-pointer"
                  >
                    Join Dispatch
                  </button>
                </form>
              )}

              <div className="mt-8 grid grid-cols-2 gap-6 text-xs text-[#EAE8DF]/60">
                <div>
                  <p className="font-mono uppercase tracking-wider text-[#EAE8DF] mb-1">Kyoto</p>
                  <p>Nakagyo Ward, Yanaginobanba</p>
                  <p>Tue â€“ Sat, by appointment</p>
                </div>
                <div>
                  <p className="font-mono uppercase tracking-wider text-[#EAE8DF] mb-1">Copenhagen</p>
                  <p>Bredgade 42, Courtyard B</p>
                  <p>Wed â€“ Sun, 11:00 â€“ 18:00</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div className="footer-wordmark text-[clamp(3.6rem,11vw,9.5rem)] font-medium leading-[0.82] tracking-[-0.06em] text-[#EAE8DF]">
              kuro<span className="text-[#6F2E32]">.</span>
            </div>
            <div className="flex flex-col sm:items-end gap-2">
              <a
                href="https://sowebuild.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#EAE8DF]/75 hover:text-[#EAE8DF] transition-colors"
              >
                <img src="./brand/sowebuild-symbol.svg" alt="SoWeBuild" className="h-3.5 w-3.5 opacity-85" />
                <span>Crafted by sowebuild.in</span>
              </a>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#EAE8DF]/45">
                Â© 2027 Kuro Ceramics Studio
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* EDITION DETAIL MODAL */}
      {activeEdition && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#210F0E]/75 backdrop-blur-sm p-4"
          onClick={() => setActiveEdition(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-md bg-[#EAE8DF] text-[#1A1514] shadow-2xl grid grid-cols-1 md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] md:aspect-auto bg-[#2C1514]">
              <img
                src={activeEdition.image}
                alt={activeEdition.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6F2E32]">
                    {activeEdition.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveEdition(null)}
                    aria-label="Close modal"
                    className="flex h-8 w-8 items-center justify-center rounded-sm border border-[#1A1514]/15 hover:bg-[#1A1514] hover:text-[#EAE8DF] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="mt-4 text-3xl font-medium tracking-tight">{activeEdition.title}</h3>
                <p className="mt-1 text-sm text-[#6E6760]">{activeEdition.subtitle}</p>
                <p className="mt-5 text-sm leading-relaxed text-[#1A1514]/80">{activeEdition.notes}</p>
                <dl className="mt-6 space-y-2.5 border-t border-[#1A1514]/10 pt-5 text-xs">
                  <div className="flex justify-between">
                    <dt className="font-mono uppercase text-[#6E6760]">Glaze</dt>
                    <dd className="font-medium">{activeEdition.glaze}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-mono uppercase text-[#6E6760]">Firing</dt>
                    <dd className="font-medium">{activeEdition.firing}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-mono uppercase text-[#6E6760]">Dimensions</dt>
                    <dd className="font-medium">{activeEdition.dimensions}</dd>
                  </div>
                </dl>
              </div>
              <a
                href="#visit"
                onClick={() => setActiveEdition(null)}
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-sm bg-[#6F2E32] px-6 py-3 text-xs font-medium uppercase tracking-wider text-[#EAE8DF] hover:bg-[#2C1514] transition-colors"
              >
                Request Allocation
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
