import { useRef } from 'react';
import { FileText, Mail, MapPin } from 'lucide-react';
import { Instagram, Linkedin } from './Icons';
import TechIcon from './TechIcon';
import { prefersReducedMotion } from './ui';
import { personalInfo } from '../data/portfolioData';

const STACK_PREVIEW = 6;

// Real project screenshots, layered over a petrol block. `depth` sets how far each moves with the pointer.
const SHOTS = [
  { src: '/images/rvm-dashboard.png', position: 'left-[8%] top-[3%] w-[90%]', rot: '-2deg', depth: 8, delay: 650 },
  { src: '/images/sircle.png', position: 'left-0 top-[40%] w-[70%]', rot: '1.5deg', depth: 16, delay: 800 },
  { src: '/images/higospot-captive.png', position: 'right-[2%] bottom-0 w-[38%]', rot: '3deg', depth: 26, delay: 950 },
];

function HeroVisual() {
  const ref = useRef(null);

  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', (((event.clientX - rect.left) / rect.width) - 0.5) * 2);
    ref.current.style.setProperty('--my', (((event.clientY - rect.top) / rect.height) - 0.5) * 2);
  };

  const onPointerLeave = () => {
    ref.current.style.setProperty('--mx', 0);
    ref.current.style.setProperty('--my', 0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative mx-auto aspect-[5/4] w-full max-w-xl"
      aria-hidden="true"
    >
      <div className="hero-fade dots absolute inset-[10%_3%_8%_12%] rounded-[2rem] bg-deep" style={{ '--delay': '450ms' }} />
      {SHOTS.map((shot) => (
        <div key={shot.src} className={`hero-card absolute ${shot.position}`} style={{ '--rot': shot.rot, '--delay': `${shot.delay}ms` }}>
          <div className="parallax" style={{ '--depth': shot.depth }}>
            <img src={shot.src} alt="" className="shadow-float w-full rounded-xl border border-rule bg-surface" />
          </div>
        </div>
      ))}

      {/* Glass card floating over the screenshots */}
      <div className="hero-card absolute bottom-[3%] left-0 z-10 sm:left-[-5%]" style={{ '--delay': '1150ms' }}>
        <div className="parallax" style={{ '--depth': 34 }}>
          <div className="glass glass-strong rounded-2xl px-4 py-3.5">
            <p className="text-xs font-medium text-muted">Core stack</p>
            <div className="mt-2.5 flex items-center gap-2">
              {personalInfo.coreStack.slice(0, STACK_PREVIEW).map((tech) => (
                <span key={tech} className="tile-icon grid h-8 w-8 place-items-center rounded-lg text-ink" title={tech}>
                  <TechIcon name={tech} className="h-4 w-4" />
                </span>
              ))}
              <span className="pl-1 text-xs font-medium text-muted">+{personalInfo.coreStack.length - STACK_PREVIEW}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero({ onOpenCV }) {
  const [first, second, ...rest] = personalInfo.name.split(' ');
  const lines = [`${first} ${second}`, rest.join(' ')];

  return (
    <section id="top" className="overflow-hidden">
      <div className="page grid items-center gap-14 pb-20 pt-12 md:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10 lg:pb-28 lg:pt-20">
        <div>
          <p className="hero-fade flex flex-wrap items-center gap-x-4 gap-y-2 text-sm" style={{ '--delay': '0ms' }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-3 py-1.5 font-medium">
              <span className="h-2 w-2 rounded-full bg-spark" aria-hidden="true" />
              {personalInfo.status}
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted">
              <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              {personalInfo.location}
            </span>
          </p>

          <h1 className="mt-7 text-display font-semibold">
            {lines.map((line, index) => (
              <span key={line} className="hero-line whitespace-nowrap">
                <span style={{ '--delay': `${120 + index * 110}ms` }}>{line}</span>
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-7 max-w-[44ch] text-lg text-muted sm:text-xl" style={{ '--delay': '420ms' }}>
            {personalInfo.tagline}
          </p>

          <div className="hero-fade mt-9 flex flex-wrap items-center gap-3" style={{ '--delay': '540ms' }}>
            <button type="button" onClick={onOpenCV} className="btn btn-primary">
              <FileText className="h-4 w-4" strokeWidth={1.75} />
              View CV
            </button>
            <a href="#contact" className="btn btn-secondary">
              Get in touch
            </a>
            <div className="ml-1 flex items-center">
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn">
                <Linkedin className="h-[18px] w-[18px]" />
              </a>
              <a href={personalInfo.instagram} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="Instagram">
                <Instagram className="h-[18px] w-[18px]" />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="icon-btn" aria-label="Email">
                <Mail className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
