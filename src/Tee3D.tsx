import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Every .glb in Tshirt_3D_Models (at the project root), as URLs Vite can serve and bundle
const files = import.meta.glob('/Tshirt_3D_Models/*/*.glb', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const findModel = (name: string) =>
  Object.entries(files).find(([path]) => path.endsWith(`/${name}.glb`))?.[1];

type Props = {
  model: string; // file name without .glb, e.g. "t-shark"
  front: string; // shown while the model loads, or if it fails
  w: number;
  h: number;
  title: string;
  yaw?: number; // add 90 / 180 / -90 if a model's front faces the wrong way
};

/**
 * A turnable 3D garment loaded from a .glb. It drifts round on its own, can be dragged
 * (with momentum), turned with the arrow keys, or snapped to a side.
 */
export default function Tee3D({ model, front, w, h, title, yaw = 0 }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const control = useRef<{ snap: (deg: number) => void; nudge: (deg: number) => void } | null>(null);
  const [side, setSide] = useState<'front' | 'back'>('front');
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const stage = stageRef.current;
    const host = hostRef.current;
    if (!stage || !host) return;

    setStatus('loading');
    setSide('front');

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const auto = reduce ? 0 : 0.22; // degrees per frame while idle
    let angle = -24;
    let tilt = 0;
    let velocity = auto;
    let target: number | null = null;
    let holdUntil = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let frame = 0;
    let shown: 'front' | 'back' = 'front';
    let started = false;
    let disposed = false;

    let renderer: THREE.WebGLRenderer | null = null;
    let environment: THREE.WebGLRenderTarget | null = null;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, w / h, 0.01, 100);
    const pivot = new THREE.Group(); // tilt and turn happen here
    scene.add(pivot);
    let radius = 1; // widest half-width while turning
    let halfHeight = 1;

    const resize = () => {
      if (!renderer || !host.clientWidth || !host.clientHeight) return;
      renderer.setSize(host.clientWidth, host.clientHeight, false);
      camera.aspect = host.clientWidth / host.clientHeight;
      // Far enough back that the garment fits at every angle
      const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const distance = Math.max(halfHeight / t, radius / (t * camera.aspect)) * 1.08 + radius;
      camera.position.set(0, 0, distance);
      camera.near = distance / 100;
      camera.far = distance * 10;
      camera.updateProjectionMatrix();
    };

    const paint = () => {
      const rad = THREE.MathUtils.degToRad(angle);
      const cos = Math.cos(rad);
      pivot.rotation.set(THREE.MathUtils.degToRad(tilt), rad, 0);
      stage.style.setProperty('--sw', `${0.62 + 0.38 * Math.abs(cos)}`);
      const now = cos >= 0 ? 'front' : 'back';
      if (now !== shown) {
        shown = now;
        setSide(now);
      }
      renderer?.render(scene, camera);
    };

    const tick = (time: number) => {
      if (!dragging) {
        if (target !== null) {
          angle += (target - angle) * 0.09;
          if (Math.abs(target - angle) < 0.05) {
            angle = target;
            target = null;
            velocity = 0;
          }
        } else {
          const goal = time < holdUntil ? 0 : auto;
          velocity += (goal - velocity) * 0.025;
          angle += velocity;
        }
        tilt += (0 - tilt) * 0.06;
      }
      paint();
      frame = requestAnimationFrame(tick);
    };

    const fail = (error: unknown) => {
      console.error(`Could not show ${model}.glb`, error);
      if (!disposed) setStatus('error');
    };

    const release = (root: THREE.Object3D) => {
      root.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        for (const material of [object.material].flat()) {
          Object.values(material).forEach((v) => v instanceof THREE.Texture && v.dispose());
          material.dispose();
        }
      });
    };

    // Create the WebGL context and download the file only once the card is first seen
    const init = () => {
      started = true;
      const url = findModel(model);
      if (!url) return fail('No matching file in Tshirt_3D_Models');
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch (error) {
        return fail(error);
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';
      host.appendChild(renderer.domElement);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      environment = pmrem.fromScene(room, 0.04);
      scene.environment = environment.texture;
      release(room);
      pmrem.dispose();
      const key = new THREE.DirectionalLight(0xffffff, 0.8);
      key.position.set(2, 3, 4);
      scene.add(key);

      new GLTFLoader().load(
        url,
        ({ scene: garment }) => {
          if (disposed) return release(garment);
          garment.rotation.y = THREE.MathUtils.degToRad(yaw);
          const box = new THREE.Box3().setFromObject(garment);
          const size = box.getSize(new THREE.Vector3());
          garment.position.sub(box.getCenter(new THREE.Vector3()));
          radius = Math.hypot(size.x, size.z) / 2;
          halfHeight = size.y / 2;
          pivot.add(garment);
          resize();
          setStatus('ready');
        },
        undefined,
        fail,
      );
    };

    // Only animate while it can be seen
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!started) init();
        if (!frame) frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    observer.observe(stage);
    const sizer = new ResizeObserver(resize);
    sizer.observe(host);

    const onDown = (event: PointerEvent) => {
      dragging = true;
      target = null;
      velocity = 0;
      lastX = event.clientX;
      lastY = event.clientY;
      stage.setPointerCapture(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      angle += dx * 0.5;
      velocity = dx * 0.5;
      tilt = Math.max(-14, Math.min(14, tilt + dy * 0.15));
    };
    const onUp = () => {
      dragging = false;
      holdUntil = performance.now() + 2500;
    };

    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);

    control.current = {
      snap: (deg) => {
        // Go the short way round to the nearest turn that shows this side
        target = deg + Math.round((angle - deg) / 360) * 360;
        holdUntil = performance.now() + 5000;
      },
      nudge: (deg) => {
        target = (target ?? angle) + deg;
        holdUntil = performance.now() + 4000;
      },
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizer.disconnect();
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
      control.current = null;
      release(pivot);
      environment?.dispose();
      renderer?.dispose();
      renderer?.forceContextLoss();
      renderer?.domElement.remove();
    };
  }, [model, w, h, yaw]);

  return (
    <figure className="tee3d">
      <div
        ref={stageRef}
        className="tee3d__stage"
        style={{ touchAction: 'pan-y' }}
        tabIndex={0}
        role="img"
        aria-label={`3D view of ${title}. Drag or use the arrow keys to turn it. Showing the ${side}.`}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') control.current?.nudge(-30);
          if (event.key === 'ArrowRight') control.current?.nudge(30);
        }}
      >
        <div
          className="tee3d__model"
          style={{ aspectRatio: `${w} / ${h}`, position: 'relative', transform: 'none' }}
        >
          <div ref={hostRef} style={{ position: 'absolute', inset: 0 }} />
          {status !== 'ready' && (
            <img
              src={front}
              alt=""
              draggable={false}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' }}
            />
          )}
        </div>
        <div className="tee3d__shadow" aria-hidden="true" />
      </div>
      <figcaption className="tee3d__bar">
        <span className="tee3d__hint">
          <span className="tee3d__dot" aria-hidden="true" />{' '}
          {status === 'ready' ? '3D view — drag to turn' : status === 'loading' ? 'Loading 3D view' : '3D view unavailable'}
        </span>
        <span className="tee3d__toggle">
          <button type="button" aria-pressed={side === 'front'} onClick={() => control.current?.snap(0)}>Front</button>
          <button type="button" aria-pressed={side === 'back'} onClick={() => control.current?.snap(180)}>Back</button>
        </span>
      </figcaption>
    </figure>
  );
}

// Each shirt's front render sits beside its model: name.glb -> name_front.jpg
const posters = import.meta.glob('/Tshirt_3D_Models/*/*_front.jpg', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const label = (name: string) =>
  name === 'dp' ? 'DP' : name.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join(' ');

// Sorted by folder (01_, 02_ ...), so new shirts appear without editing any code
const shirts = Object.keys(files)
  .sort()
  .map((path) => {
    const name = path.split('/').pop()!.replace('.glb', '');
    return { name, title: label(name), front: posters[path.replace('.glb', '_front.jpg')] };
  });

/** The 3D viewer with a button for each shirt. Only the chosen model is loaded. */
export function TeeShowcase({ w, h }: { w: number; h: number }) {
  const [index, setIndex] = useState(0);
  const shirt = shirts[index];
  if (!shirt) return null;
  return (
    <div>
      <Tee3D key={shirt.name} model={shirt.name} front={shirt.front} title={shirt.title} w={w} h={h} />
      <div
        role="group"
        aria-label="Choose a shirt"
        style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, margin: '12px 0 32px' }}
      >
        {shirts.map((item, i) => (
          <button
            type="button"
            key={item.name}
            className={`w-pill ${i === index ? 'w-pill--dark' : 'w-pill--line'}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {item.title}
          </button>
        ))}
      </div>
    </div>
  );
}