import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ImgHTMLAttributes } from 'react';

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = () => setMatches(list.matches);
    list.addEventListener('change', onChange);
    onChange();
    return () => list.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

/** Each line rises into view from a box that hides its overflow. */
export function Lines({ lines, delay = 0 }: { lines: string[]; delay?: number }) {
  return (
    <>
      {lines.map((line, index) => (
        <span className="lines" key={`${line}-${index}`}>
          <span style={{ animationDelay: `${delay + index * 0.08}s` }}>{line}</span>
        </span>
      ))}
    </>
  );
}

/** Digits roll into place, each a beat after the last. */
export function RollNumber({ value, pad = 2, delay = 0 }: { value: number; pad?: number; delay?: number }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  const digits = String(value).padStart(pad, '0').split('');
  return (
    <span className="roll" aria-label={String(value)}>
      {digits.map((digit, index) => (
        <span className="roll__digit" key={index} aria-hidden="true">
          <span
            className="roll__strip"
            style={{ '--d': shown ? Number(digit) : 0, transitionDelay: `${delay + index * 0.08}s` } as CSSProperties}
          >
            {'0123456789'.split('').map((n) => <span key={n}>{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  );
}

/** An image that sharpens in from a blur once it has loaded. */
export function LoadImg({ className = '', onLoad, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setLoaded(true);
  }, []);
  return (
    <img
      ref={ref}
      className={`load-img${loaded ? ' is-loaded' : ''} ${className}`}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      {...props}
    />
  );
}

/** While hovered, the element moves about 28% of the cursor's offset toward it (mouse and trackpad only). */
export function useMagnetic<T extends HTMLElement>(strength = 0.28) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const x = (event.clientX - (box.left + box.width / 2)) * strength;
      const y = (event.clientY - (box.top + box.height / 2)) * strength;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.style.transform = '';
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [strength]);
  return ref;
}
