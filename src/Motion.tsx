import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Img, Preset } from './projects';

/** The one easing used everywhere: cubic-bezier(.16, 1, .3, 1). */
export const ease = [0.16, 1, 0.3, 1] as const;

/** Deterministic pseudo-random number in [0, 1), so layouts don't jump between renders. */
export const rnd = (n: number) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Repeat the list, or thin it evenly, to exactly `count` items. */
export function fill<T>(items: T[], count: number): T[] {
  if (!items.length) return [];
  if (items.length >= count) return Array.from({ length: count }, (_, i) => items[Math.floor((i * items.length) / count)]);
  return Array.from({ length: count }, (_, i) => items[i % items.length]);
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Card({ img, className = '', style }: { img: Img; className?: string; style?: CSSProperties }) {
  return (
    <div className={`m3-card${img.cutout ? ` is-cutout is-${img.cutout}` : ''} ${className}`} style={style}>
      <img src={img.thumb} alt="" draggable={false} decoding="async" />
    </div>
  );
}

function Ring({ images }: { images: Img[] }) {
  const n = clamp(images.length, 9, 12);
  const radius = (n * 1.22) / (2 * Math.PI);
  return (
    <div className="m3-ring">
      <div className="m3-ring__spin">
        {fill(images, n).map((img, i) => (
          <Card key={i} img={img} style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(calc(var(--cw) * ${radius.toFixed(3)}))` }} />
        ))}
      </div>
    </div>
  );
}

function Roll({ images }: { images: Img[] }) {
  const n = clamp(images.length, 10, 14);
  return (
    <div className="m3-roll">
      {fill(images, n).map((img, i) => (
        <Card key={i} img={img} style={{ animationDelay: `${(-15 / n) * i}s` }} />
      ))}
    </div>
  );
}

function Grid({ images }: { images: Img[] }) {
  const cards = fill(images, 28);
  return (
    <div className="m3-grid">
      <div className="m3-grid__track">
        {[0, 1].map((copy) => (
          <div className="m3-grid__sheet" key={copy} aria-hidden={copy === 1}>
            {cards.map((img, i) => <Card key={i} img={img} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

function Field({ images }: { images: Img[] }) {
  const n = 16;
  return (
    <div className="m3-field">
      {fill(images, n).map((img, i) => {
        const side = i % 2 ? 1 : -1;
        return (
          <Card
            key={i}
            img={img}
            style={{
              '--side': side,
              '--x': `${side * (17 + rnd(i + 1) * 24)}cqi`,
              '--y': `${(rnd(i + 5) - 0.5) * 56}cqh`,
              '--h': `${20 + rnd(i + 9) * 16}cqh`,
              '--t': `${(rnd(i + 13) - 0.5) * 26}deg`,
              aspectRatio: `${img.w} / ${img.h}`,
              animationDelay: `${(-10 / n) * i}s`,
            } as CSSProperties}
          />
        );
      })}
    </div>
  );
}

type TrailCard = { id: number; x: number; y: number; img: Img; rot: number };

function Trail({ images }: { images: Img[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [cards, setCards] = useState<TrailCard[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !images.length) return;
    let last: { x: number; y: number } | null = null;
    let counter = 0;
    let frame = 0;
    let idleTimer = 0;
    let t = 0;

    const add = (x: number, y: number) => {
      const box = el.getBoundingClientRect();
      const step = Math.max(46, Math.min(box.width, box.height) * 0.12);
      if (last && Math.hypot(x - last.x, y - last.y) < step) return;
      last = { x, y };
      const id = counter++;
      setCards((current) => [...current.slice(-13), { id, x, y, img: images[id % images.length], rot: (rnd(id) - 0.5) * 18 }]);
    };
    // With no pointer movement, an invisible point traces a slow figure-eight
    const idle = () => {
      const box = el.getBoundingClientRect();
      t += 0.014;
      add(box.width / 2 + Math.sin(t) * box.width * 0.3, box.height / 2 + Math.sin(2 * t) * box.height * 0.22);
      frame = requestAnimationFrame(idle);
    };
    const scheduleIdle = () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idleTimer);
      if (!reducedMotion()) idleTimer = window.setTimeout(() => { frame = requestAnimationFrame(idle); }, 1600);
    };
    const move = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      add(event.clientX - box.left, event.clientY - box.top);
      scheduleIdle();
    };

    el.addEventListener('pointermove', move);
    scheduleIdle();
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idleTimer);
      el.removeEventListener('pointermove', move);
    };
  }, [images]);

  return (
    <div className="m3-trail" ref={ref}>
      {cards.map((card) => (
        <Card key={card.id} img={card.img} style={{ left: card.x, top: card.y, rotate: `${card.rot}deg` }} />
      ))}
    </div>
  );
}

function Reveal({ images }: { images: Img[] }) {
  const list = images.length >= 6 ? images : fill(images, 6);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reducedMotion()) return;
    const timer = window.setInterval(() => setStep((current) => current + 1), 2300);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div className="m3-reveal">
      {[-1, 0, 1, 2, 3, 4].map((slot) => {
        const key = step + slot;
        return (
          <Card
            key={key}
            img={list[((key % list.length) + list.length) % list.length]}
            className={slot < 0 ? 'is-gone' : ''}
            style={{ '--s': Math.max(slot, 0), zIndex: 10 - slot } as CSSProperties}
          />
        );
      })}
    </div>
  );
}

export const PRESET_LABEL: Record<Preset, string> = {
  ring: 'Ring',
  roll: 'Roll',
  grid: 'Grid',
  field: 'Field',
  trail: 'Trail, move your cursor',
  reveal: 'Reveal',
};

export function Motion3D({ preset, images }: { preset: Preset; images: Img[] }) {
  const scenes = { ring: Ring, roll: Roll, grid: Grid, field: Field, trail: Trail, reveal: Reveal };
  const Scene = scenes[preset];
  return (
    <div className={`m3 m3--${preset}`} aria-hidden="true">
      <Scene images={images} />
    </div>
  );
}

type Direction = { dir: number; first: boolean; origin: DOMRect | null };

const slide = {
  enter: ({ dir, first, origin }: Direction) =>
    first && origin
      ? {
          x: origin.left + origin.width / 2 - window.innerWidth / 2,
          y: origin.top + origin.height / 2 - window.innerHeight / 2,
          scale: 0.35,
          opacity: 0,
          filter: 'blur(0px)',
        }
      : { x: dir * 90, y: 0, scale: 1, opacity: 0, filter: 'blur(10px)' },
  center: { x: 0, y: 0, scale: 1, opacity: 1, filter: 'blur(0px)' },
  exit: ({ dir }: Direction) => ({ x: -dir * 90, opacity: 0, filter: 'blur(10px)' }),
};

export function Lightbox({
  images,
  index,
  origin,
  onIndex,
  onClose,
}: {
  images: Img[];
  index: number | null;
  origin: DOMRect | null;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const [paging, setPaging] = useState({ dir: 0, first: true });
  const direction: Direction = { ...paging, origin: paging.first ? origin : null };

  useEffect(() => {
    if (index === null) setPaging({ dir: 0, first: true });
  }, [index]);

  const page = useCallback(
    (dir: number) => {
      if (index === null) return;
      setPaging({ dir, first: false });
      onIndex((index + dir + images.length) % images.length);
    },
    [index, images.length, onIndex],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') page(-1);
      else if (event.key === 'ArrowRight') page(1);
      else if (event.key === 'Escape') {
        event.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [index, page, onClose]);

  const image = index === null ? null : images[index];

  return createPortal(
    <AnimatePresence>
      {image && index !== null && (
        <motion.div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={`Image ${index + 1} of ${images.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease }}
          onClick={onClose}
        >
          <button type="button" className="lb__close" aria-label="Close" onClick={onClose}><X /></button>
          {images.length > 1 && (
            <>
              <button type="button" className="lb__arrow is-prev" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); page(-1); }}><ChevronLeft /></button>
              <button type="button" className="lb__arrow is-next" aria-label="Next image" onClick={(event) => { event.stopPropagation(); page(1); }}><ChevronRight /></button>
            </>
          )}
          <div className="lb__stage">
            <AnimatePresence custom={direction}>
              <motion.img
                key={index}
                src={image.src}
                width={image.w}
                height={image.h}
                alt=""
                className={image.cutout ? `is-cutout is-${image.cutout}` : undefined}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: direction.first ? 0.55 : 0.4, ease }}
                onClick={(event) => event.stopPropagation()}
              />
            </AnimatePresence>
          </div>
          <div className="lb__count">{index + 1} / {images.length}</div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
