import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ArrowUpRight, ChevronUp } from 'lucide-react';
import { projects } from './projects';
import type { Project } from './projects';
import { Lightbox, Motion3D, ease } from './Motion';
import { Lines, LoadImg, RollNumber, useMediaQuery } from './Craft';
import { go } from './router';
import { TeeShowcase } from './Tee3D';

function Tags({ project }: { project: Project }) {
  return (
    <div className="w-tags">
      <span>{project.category}</span>
      {project.year && <span>{project.year}</span>}
      <span>{project.images.length} pieces</span>
    </div>
  );
}

function WorkHeader() {
  return (
    <header className="w-header">
      <a className="brand" href="#home">Midhun <em>PD</em></a>
      <nav className="w-header__links" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#/work" aria-current="page">Work</a>
        <a className="w-pill w-pill--dark" href="#contact">Get in touch <ArrowUpRight /></a>
      </nav>
    </header>
  );
}

/** Title, facts, gallery and lightbox for one project. Used in the desktop panel and the phone overlay. */
function ProjectBody({ project, titleDelay = 0.25 }: { project: Project; titleDelay?: number }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => setLightbox(null), [project]);

  // Tiles slide up as they scroll into view; ones arriving together go one after another
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const tiles = Array.from(grid.children) as HTMLElement[];
    tiles.forEach((tile) => tile.classList.remove('is-in'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => {
            const tile = entry.target as HTMLElement;
            tile.style.setProperty('--d', `${Math.min(order, 8) * 140}ms`);
            tile.classList.add('is-in');
            observer.unobserve(tile);
          });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    tiles.forEach((tile) => observer.observe(tile));
    return () => observer.disconnect();
  }, [project]);

  return (
    <>
      <div className="w-proj__head">
        <div>
          <h2 key={project.id} className="w-display w-proj__title">
            <Lines lines={[project.title]} delay={titleDelay} />
          </h2>
          <dl className="w-proj__facts">
            {project.role && (<><dt>Role</dt><dd>{project.role}</dd></>)}
            {project.tools.length > 0 && (<><dt>Tools</dt><dd>{project.tools.join(', ')}</dd></>)}
            <dt>Pieces</dt>
            <dd>{project.images.length}</dd>
          </dl>
        </div>
        <p className="w-proj__desc">{project.description}</p>
      </div>
      {project.model && <TeeShowcase key={project.id} w={project.model.w} h={project.model.h} />}
      <div className={`w-masonry${project.id === 'alpha-dox' ? ' w-masonry--alpha-dox' : ''}`} ref={gridRef}>
        {project.images.map((img, index) => (
          <button
            type="button"
            key={img.src}
            className={img.cutout ? `is-cutout is-${img.cutout}` : undefined}
            aria-label={`Open image ${index + 1} of ${project.images.length}`}
            onClick={(event) => {
              setOrigin(event.currentTarget.getBoundingClientRect());
              setLightbox(index);
            }}
          >
            <LoadImg
              src={img.thumb}
              alt=""
              loading={index < 6 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </button>
        ))}
      </div>
      <div className="w-next">
        <a className="w-pill w-pill--line" href="#contact">Start a project</a>
        <button type="button" className="w-pill w-pill--dark" onClick={() => go(`work/${next.id}`)}>
          Next: {next.title} <span className="w-arrow" aria-hidden="true">→</span>
        </button>
      </div>
      <Lightbox images={project.images} index={lightbox} origin={origin} onIndex={setLightbox} onClose={closeLightbox} />
    </>
  );
}

/** Desktop: the selected project, shown in the right-hand column of the Work page. */
function ProjectPanel({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.scrollTo({ top: 0 });
  }, [project]);

  return (
    <div ref={ref} className="w-work__panel" aria-live="polite">
      <div key={project.id} className="w-panel-enter">
        <ProjectBody project={project} titleDelay={0.05} />
      </div>
    </div>
  );
}

/** Phones: the project slides up over the reel. */
function ProjectView({ project }: { project: Project | null }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') go('work');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          ref={scrollRef}
          className="w-proj"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.6, ease }}
        >
          <div className="w-proj__bar">
            <button type="button" className="w-pill w-pill--line" onClick={() => go('work')}>← All work</button>
            <span className="w-eyebrow w-meta">
              <span>{project.category}</span>
              {project.year && <span>{project.year}</span>}
            </span>
          </div>
          <ProjectBody project={project} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Phones: one project per screen, swiped vertically like a reel. The project that
 * snaps into place swaps its cover poster for its live 3D scene.
 */
function MobileReel({ active, onActive }: { active: number; onActive: (index: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [moved, setMoved] = useState(false);

  // Open on the project last looked at (e.g. after coming back from one)
  useLayoutEffect(() => {
    const root = ref.current;
    if (root) root.scrollTop = active * root.clientHeight;
    // Only on first show; after that the visitor drives
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Whichever slide fills most of the screen is the active one
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const visibility = new Map<Element, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visibility.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0));
        let mostVisible: Element | null = null;
        let maxRatio = 0;
        visibility.forEach((ratio, slide) => {
          if (ratio > maxRatio) {
            mostVisible = slide;
            maxRatio = ratio;
          }
        });
        if (mostVisible && maxRatio >= 0.6) onActive(Number((mostVisible as HTMLElement).dataset.index));
      },
      { root, threshold: 0.6 },
    );
    root.querySelectorAll('[data-index]').forEach((slide) => {
      visibility.set(slide, 0);
      observer.observe(slide);
    });
    return () => observer.disconnect();
  }, [onActive]);

  const jump = (index: number) => ref.current?.scrollTo({ top: index * ref.current.clientHeight, behavior: 'smooth' });

  return (
    <div className="w-reel-wrap">
      <div className="w-reel" ref={ref} onScroll={() => !moved && setMoved(true)}>
        {projects.map((project, index) => (
          <section
            key={project.id}
            data-index={index}
            className={`w-reel__slide${index === active ? ' is-active' : ''}`}
            aria-label={`${project.title}, project ${index + 1} of ${projects.length}`}
          >
            <div className="w-reel__visual">
              <div className="w-reel__poster" style={{ '--tilt': `${index % 2 ? 5 : -5}deg` } as CSSProperties}>
                <img
                  className={project.cover.cutout ? `is-cutout is-${project.cover.cutout}` : undefined}
                  src={project.cover.thumb}
                  alt=""
                  loading={Math.abs(index - active) < 2 ? 'eager' : 'lazy'}
                />
              </div>
              {index === active && (
                <div className="w-reel__scene w-enter-scene">
                  <Motion3D preset={project.preset} images={project.images} />
                </div>
              )}
            </div>
            <div className="w-reel__info">
              <Tags project={project} />
              <h2 className="w-display w-reel__title">
                <button type="button" onClick={() => go(`work/${project.id}`)}>{project.title}</button>
              </h2>
              <p className="w-small w-reel__desc">{project.description}</p>
              <button type="button" className="w-pill w-pill--dark" onClick={() => go(`work/${project.id}`)}>Open project</button>
            </div>
          </section>
        ))}
      </div>

      <div className="w-reel__count" aria-hidden="true">
        <RollNumber key={active} value={active + 1} pad={2} delay={0.2} />
        <span>/ {String(projects.length).padStart(2, '0')}</span>
      </div>
      <nav className="w-reel__rail" aria-label="Jump to a project">
        {projects.map((project, index) => (
          <button
            type="button"
            key={project.id}
            className={index === active ? 'is-active' : ''}
            aria-label={project.title}
            aria-current={index === active ? 'true' : undefined}
            onClick={() => jump(index)}
          >
            <span />
          </button>
        ))}
      </nav>
      <div className={`w-reel__hint${active === 0 && !moved ? '' : ' is-gone'}`} aria-hidden="true">
        Swipe up <ChevronUp />
      </div>
    </div>
  );
}

const topLevel = projects.filter((project) => !project.parent);
const childrenOf = (id: string) => projects.filter((project) => project.parent === id);

export default function Work({ projectId }: { projectId?: string }) {
  const selected = projects.find((project) => project.id === projectId) ?? null;
  const [active, setActive] = useState(() => Math.max(0, projects.findIndex((project) => project.id === projectId)));
  const [hovered, setHovered] = useState<number | null>(null);
  const phone = useMediaQuery('(max-width: 720px)');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  // The URL decides which project is showing
  useEffect(() => {
    const index = projects.findIndex((project) => project.id === projectId);
    if (index >= 0) setActive(index);
  }, [projectId]);

  const current = projects[active];

  // Groups open on their own when one of their projects is showing, and can be opened or closed by hand
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());
  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const groupId = current.parent ?? (childrenOf(current.id).length ? current.id : null);
  useEffect(() => {
    if (groupId) setExpanded((prev) => (prev.has(groupId) ? prev : new Set(prev).add(groupId)));
  }, [groupId]);

  const itemButton = (project: Project, child = false) => {
    const index = projects.indexOf(project);
    return (
      <button
        type="button"
        aria-current={index === active ? 'true' : undefined}
        className={`w-work__item${child ? ' w-work__item--child' : ''}${index === active ? ' is-active' : ''}${hovered !== null && Math.abs(index - hovered) === 1 ? ' is-near' : ''}`}
        onMouseEnter={() => setHovered(index)}
        onClick={() => go(`work/${project.id}`)}
      >
        <span className="w-work__arrow" aria-hidden="true">→</span>
        {project.title}
      </button>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-page">
        <WorkHeader />
        <div className="w-work">
          {phone ? (
            <>
              <MobileReel active={active} onActive={setActive} />
              <ProjectView project={selected} />
            </>
          ) : (
            <div className="w-work__layout">
              <div className="w-work__list" onMouseLeave={() => setHovered(null)}>
                <span className="w-eyebrow">Selected work — {projects.length} projects</span>
                <ul>
                  {topLevel.map((project) => {
                    const kids = childrenOf(project.id);
                    const isOpen = kids.length > 0 && expanded.has(project.id);
                    return (
                      <li key={project.id} className={kids.length ? `w-group${isOpen ? ' is-open' : ''}` : undefined}>
                        <div className="w-work__row">
                          {itemButton(project)}
                          {kids.length > 0 && (
                            <button
                              type="button"
                              className="w-fan"
                              aria-expanded={isOpen}
                              aria-controls={`group-${project.id}`}
                              aria-label={`${isOpen ? 'Hide' : 'Show'} ${kids.length} more ${project.title.toLowerCase()}`}
                              onClick={() => toggle(project.id)}
                            >
                              <span className="w-fan__stack" aria-hidden="true">
                                {kids.map((kid, k) => (
                                  <img
                                    key={kid.id}
                                    src={kid.cover.thumb}
                                    alt=""
                                    className={kid.cover.cutout ? `is-cutout is-${kid.cover.cutout}` : undefined}
                                    style={{ '--k': k - (kids.length - 1) / 2 } as CSSProperties}
                                  />
                                ))}
                              </span>
                              <span className="w-fan__label" aria-hidden="true">
                                <b>+{kids.length}</b>
                                <span>{isOpen ? 'close' : 'open to see more'}</span>
                              </span>
                            </button>
                          )}
                        </div>
                        {kids.length > 0 && (
                          <div className="w-group__drawer" id={`group-${project.id}`} {...({ inert: isOpen ? undefined : "" } as object)}>
                            <ul>
                              {kids.map((kid, k) => (
                                <li key={kid.id} style={{ '--k': k } as CSSProperties}>{itemButton(kid, true)}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <ProjectPanel project={current} />
            </div>
          )}
        </div>
      </div>
    </MotionConfig>
  );
}