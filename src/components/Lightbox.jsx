import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Modal from './Modal';

const ROUND_BUTTON =
  'grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20';

const nameOf = (screen) => screen.label ?? `Step ${screen.step}`;

// Full-screen viewer for a project's UI screens: arrows, keyboard (← →), swipe and a thumbnail strip.
// fit="screen" shows the whole screen at once (kiosk flows); fit="width" fills the width and scrolls
// vertically, so dense dashboard pages stay readable.
export default function Lightbox({ title, screens, index, onIndexChange, onClose, fit = 'screen' }) {
  const stripRef = useRef(null);
  const stageRef = useRef(null);
  const swipeStart = useRef(null);
  const screen = screens[index];
  const count = screens.length;

  const go = (delta) => onIndexChange((index + delta + count) % count);
  const goRef = useRef(go);
  goRef.current = go;

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        goRef.current(event.key === 'ArrowRight' ? 1 : -1);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // Keep the active thumbnail visible, start each screen at its top, and warm up the neighbours.
  useEffect(() => {
    stageRef.current?.scrollTo({ top: 0 });
    stripRef.current
      ?.querySelector('[aria-current="true"]')
      ?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    [screens[(index + 1) % count], screens[(index - 1 + count) % count]].forEach((s) => {
      new Image().src = s.src;
    });
  }, [index, screens, count]);

  const onPointerDown = (event) => {
    if (event.pointerType !== 'mouse') swipeStart.current = event.clientX;
  };
  const onPointerUp = (event) => {
    if (swipeStart.current === null) return;
    const dx = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  return (
    <Modal bare onClose={onClose} label={`${title} screens`} className="flex h-[100dvh] w-screen flex-col text-white">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <p className="text-sm text-white/70" aria-live="polite">
          <span className="font-semibold text-white">{nameOf(screen)}</span>
          <span className="ml-3 tabular-nums">
            {index + 1} / {count}
          </span>
        </p>
        <button type="button" onClick={onClose} className={ROUND_BUTTON} aria-label="Close screen viewer" data-autofocus>
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      <div
        className="relative min-h-0 flex-1"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        {fit === 'width' ? (
          <div ref={stageRef} className="absolute inset-x-3 inset-y-1 overflow-y-auto overscroll-contain sm:inset-x-24" tabIndex={0}>
            <div className="flex min-h-full items-center justify-center py-1">
              <img
                key={screen.src}
                src={screen.src}
                alt={`${title}, ${nameOf(screen)}`}
                width={screen.width}
                height={screen.height}
                className="block h-auto w-full max-w-[1200px] animate-fadeIn rounded-2xl shadow-2xl"
                draggable="false"
              />
            </div>
          </div>
        ) : (
          <div className="absolute inset-x-3 inset-y-1 sm:inset-x-24">
            <img
              key={screen.src}
              src={screen.src}
              alt={`${title}, ${nameOf(screen)}`}
              width={screen.width}
              height={screen.height}
              className="absolute inset-0 m-auto max-h-full max-w-full animate-fadeIn rounded-2xl shadow-2xl"
              draggable="false"
            />
          </div>
        )}
        <button type="button" onClick={() => go(-1)} className={`${ROUND_BUTTON} absolute left-3 top-1/2 hidden -translate-y-1/2 sm:grid sm:left-6`} aria-label="Previous screen">
          <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>
        <button type="button" onClick={() => go(1)} className={`${ROUND_BUTTON} absolute right-3 top-1/2 hidden -translate-y-1/2 sm:grid sm:right-6`} aria-label="Next screen">
          <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      <div ref={stripRef} className="overflow-x-auto px-4 py-4">
        <div className="mx-auto flex w-max gap-2">
          {screens.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => onIndexChange(i)}
              aria-label={nameOf(s)}
              aria-current={i === index ? 'true' : undefined}
              className={`h-16 shrink-0 overflow-hidden rounded-md border-2 transition ${
                i === index ? 'border-white opacity-100' : 'border-transparent opacity-45 hover:opacity-100'
              }`}
              style={{ aspectRatio: `${s.width} / ${s.height}` }}
            >
              <img src={s.thumb} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      </div>
    </Modal>
  );
}
