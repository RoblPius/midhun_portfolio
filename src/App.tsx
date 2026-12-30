import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronUp,
  FileText,
  Linkedin,
  Menu,
  Sparkle,
  X,
} from 'lucide-react';
import { projects } from './projects';
import { go, useRoute } from './router';
import Work from './Work';

type Logo = {
  name: string;
  image: string;
  size: string;
};

const logos: Logo[] = [
  { name: 'One Tap', image: '/images/logo-one-tap.png', size: 'logo-one' },
  { name: 'July Squad', image: '/images/logo-july-squad.png', size: 'logo-july' },
  { name: 'HAE', image: '/images/logo-hae.png', size: 'logo-hae' },
  { name: 'Genesis Project', image: '/images/logo-genesis-project.png', size: 'logo-genesis' },
  { name: 'Alpha Dox', image: '/images/logo-alpha-dox.png', size: 'logo-alpha' },
];

// The three projects shown on the home page, in order
const homeProjectIds = ['alpha-dox', 'movie', 'artwork'];
const homeThirdImage = '/images/home-third.webp';

const tapeWords = ['BRANDING', 'POSTER DESIGN', 'APPAREL DESIGN', 'ILLUSTRATION', 'TYPOGRAPHY', 'VISUAL DESIGN', 'SOCIAL MEDIA', 'DIGITAL DESIGN', 'PRINT DESIGN', 'FILM KEY ART'];

const contactLinks = {
  linkedin: '',
  behance: '',
  resume: '',
};

const headlines: [string, string][] = [
  ['Creative', 'Designer.'],
  ['Brand', 'Designer.'],
  ['Typography', 'Artist.'],
  //['Logo', 'Design.'],
  //['Film Key', 'Art.'],
  //['Social Media', 'Creative.'],
  //['Digital', 'Illustration.'],
  ['Visual ', 'Designer.'],
  ['Print', 'Designer.'],
];

function LocalImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(event) => event.currentTarget.classList.add('is-missing')}
    />
  );
}

function ButtonLink({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <a className={`pill-button${light ? ' pill-button-light' : ''}`} href="#contact">
      <span>{children}</span>
      <i aria-hidden="true"><ArrowUpRight /></i>
    </a>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [spotlightEnabled, setSpotlightEnabled] = useState(false);
  const [messageStatus, setMessageStatus] = useState('');
  const [serviceIndex, setServiceIndex] = useState(0);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const moveSpotlight = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        spotlightRef.current?.style.setProperty('--x', `${event.clientX}px`);
        spotlightRef.current?.style.setProperty('--y', `${event.clientY}px`);
      });
    };
    window.addEventListener('pointermove', moveSpotlight, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', moveSpotlight);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setServiceIndex((index) => (index + 1) % headlines.length);
    }, 1500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'contact']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const updateActiveSection = () => {
      let current = 'home';
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = section.id;
        }
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = 'contact';
      }
      setActiveSection(current);
      const contact = sections.find((section) => section.id === 'contact');
      setSpotlightEnabled(current === 'projects' && Boolean(contact && contact.getBoundingClientRect().top >= window.innerHeight));
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    updateActiveSection();
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setMessageStatus('Thanks — your message is ready to send. I’ll be in touch soon.');
  };

  return (
    <div className={`site-shell${spotlightEnabled ? ' spotlight-on' : ''}`}>
      <div className="cursor-spotlight" ref={spotlightRef} aria-hidden="true" />
      <div className="hero-frame">
        <header className="hero" id="home">
          <LocalImage src="/images/hero-bg.jpg" alt="" className="hero-background" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="portrait-fallback" aria-hidden="true"><span>MPD</span></div>
          <LocalImage
            src="/images/portrait.webp"
            alt="Ink-style portrait of Midhun, smiling and looking left"
            className="hero-portrait"
          />
          <div className="hero-content">
            <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
              <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>Midhun <em>PD</em></a>
              <div className="nav-links">
                <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
                <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
                <a href="#/work" onClick={() => setMenuOpen(false)}>Work</a>
                <a className="mobile-contact" href="#contact" onClick={() => setMenuOpen(false)}>Get in touch</a>
              </div>
              <div className="desktop-contact"><ButtonLink light>Get in touch</ButtonLink></div>
              <button
                className="menu-button"
                type="button"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((isOpen) => !isOpen)}
              >
                {menuOpen ? <X /> : <Menu />}
              </button>
            </nav>

            <div className="wrap hero-title">
              <p className="eyebrow-light">Hey! I’m a</p>
              <h1 className="rotator-words">
                {headlines.map(([first, second], index) => (
                  <span
                    key={first + second}
                    className={index === serviceIndex ? 'is-active' : undefined}
                    aria-hidden={index !== serviceIndex}
                  >
                    {first}<br /><span>{second}</span>
                  </span>
                ))}
              </h1>
              <div className="hero-meta">
                <div className="experience-note">
                  <p className="experience-title">Freelancer</p>
                  <p>4+ years of freelance experience</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="brands" aria-label="Clients">
          <p className="brands-label">Trusted by brands I’ve<br className="desktop-break" /> helped shape</p>
          <div className="logo-window">
            <div className="logo-track">
              {/* Six copies so the strip stays full on wide screens; the track loops at its halfway point */}
              {Array.from({ length: 6 }, () => logos).flat().map((logo, index) => (
                <div className="logo-item" key={`${logo.name}-${index}`} aria-hidden={index >= logos.length}>
                  <LocalImage src={logo.image} alt={index >= logos.length ? '' : logo.name} className={logo.size} />
                  <span>{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="tape-wrap" aria-label="Services">
        <div className="service-tape">
          <div className="tape-track">
            {[...tapeWords, ...tapeWords, ...tapeWords, ...tapeWords].map((word, index) => (
              <span key={`${word}-${index}`} aria-hidden={index >= tapeWords.length}>{word}<Sparkle aria-hidden="true" /></span>
            ))}
          </div>
        </div>
      </div>

      <main>
        <section className="about-section wrap" id="about">
          <div className="about-heading">
            <p className="section-kicker">Behind the designs</p>
            <h2>Shaping<br />visuals that<br /><span>make life better.</span></h2>
          </div>
          <div className="about-copy">
            <p className="lead">Graphic designer. I say it without saying it.You bring the problem, I'll make it look like it never was one.</p>
            <div className="about-cta">
              <p>Let’s build something<br />meaningful together</p>
              <ButtonLink>Get in touch</ButtonLink>
            </div>
          </div>
        </section>

        <section className="projects-section wrap" id="projects" aria-label="Selected projects">
          <div className="section-heading-row">
            <div>
              <p className="section-kicker">Selected work</p>
              <h2>A few things<br /><span>I’ve made.</span></h2>
            </div>
            <p className="project-intro">Posters, identities and visual worlds made to be remembered.</p>
          </div>
          <div
            className="project-grid"
            role="region"
            aria-label="Selected project carousel"
            aria-roledescription="carousel"
            tabIndex={0}
          >
            {homeProjectIds.map((id) => projects.find((project) => project.id === id)!).map((project, index) => {
              const { cover } = project;
              // The third card uses a hand-picked picture instead of the project's cover
              const custom = index === 2 ? homeThirdImage : null;
              return (
                <button
                  type="button"
                  className="project-card"
                  key={project.id}
                  onClick={() => go(`work/${project.id}`)}
                  aria-label={`Open ${project.title}, ${project.images.length} images`}
                >
                  <div className={`project-art${!custom && cover.cutout ? ` bg-${cover.cutout}` : ''}`}>
                    <img src={custom ?? cover.src.replace('.webp', '-thumb.webp')} alt="" loading="lazy" />
                  </div>
                  <span className="card-meta"><span>{project.title}</span><span>{project.category}</span></span>
                </button>
              );
            })}
          </div>
          <div className="projects-more">
            <a className="pill-button pill-button-light" href="#/work">
              <span>View all work</span>
              <i aria-hidden="true"><ArrowRight /></i>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <LocalImage src="/images/hero-bg.jpg" alt="" className="footer-background" />
        <div className="footer-wash" aria-hidden="true" />
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-copy">
              <p className="section-kicker">Have a good idea?</p>
              <h2>Let’s build<br />something<br /><span>meaningful.</span></h2>
              <a className="email-link" href="mailto:hello@midhunpd.com">hello@midhunpd.com <ArrowUpRight /></a>
              <nav className="footer-links footer-socials" aria-label="Social links and résumé">
                <a href={contactLinks.linkedin || undefined} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight /></a>
                <a href={contactLinks.behance || undefined} target="_blank" rel="noreferrer"><span className="behance-mark" aria-hidden="true">Be</span> Behance <ArrowUpRight /></a>
                <a href={contactLinks.resume || undefined} target="_blank" rel="noreferrer"><FileText /> Résumé (PDF) <ArrowUpRight /></a>
              </nav>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-header">
                <p>Start a conversation</p>
                <span>Usually replies within 24 hours</span>
              </div>
              <label htmlFor="name">Your name<input id="name" name="name" autoComplete="name" placeholder="" required /></label>
              <label htmlFor="email">Email<input id="email" name="email" type="email" autoComplete="email" placeholder="" required /></label>
              <label htmlFor="message">Tell me about it<textarea id="message" name="message" placeholder="A little about your project..." required /></label>
              <button className="pill-button" type="submit"><span>Send message</span><i aria-hidden="true"><ArrowRight /></i></button>
              {messageStatus && <p className="form-status" role="status"><Check /> {messageStatus}</p>}
            </form>
          </div>
          <div className="footer-bar">
            <p>© {new Date().getFullYear()} Midhun PD</p>
            <div className="footer-links">
              <a href="#home">Back to top <ChevronUp /></a>
            </div>
          </div>
        </div>
      </footer>

      <div className="section-dots" role="navigation" aria-label="Section navigation">
        {['home', 'about', 'projects', 'contact'].map((section) => (
          <a key={section} href={`#${section}`} aria-label={section} aria-current={activeSection === section ? 'true' : undefined}>
            <span>{section}</span>
          </a>
        ))}
      </div>

    </div>
  );
}

function App() {
  const route = useRoute();

  // Coming back from the work page to a section link (e.g. #contact): scroll to it once it exists
  useEffect(() => {
    if (route.page !== 'home') return;
    const id = window.location.hash.slice(1);
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0 });
  }, [route.page]);

  return route.page === 'work' ? <Work projectId={route.projectId} /> : <Home />;
}

export default App;
