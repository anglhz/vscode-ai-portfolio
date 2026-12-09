import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  ChevronDown,
  Code2,
  Command,
  ExternalLink,
  Github,
  Globe2,
  Mail,
  Menu,
  MousePointer2,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { projects } from "./data/projects.js";

const navigation = [
  { label: "Projekt", href: "#projekt" },
  { label: "Kompetenser", href: "#kompetenser" },
  { label: "Om mig", href: "#om-mig" },
  { label: "Bakgrund", href: "#bakgrund" },
];

const skills = [
  { label: "React", group: "Gränssnitt", icon: "◎" },
  { label: "JavaScript", group: "Programmering", icon: "JS" },
  { label: "Tailwind CSS", group: "Styling", icon: "≈" },
  { label: "HTML", group: "Webb", icon: "</>" },
  { label: "Linux", group: "Miljö & verktyg", icon: "$_" },
  { label: "TypeScript", group: "Programmering", icon: "TS" },
  { label: "PostgreSQL", group: "Databaser", icon: "PG" },
  { label: "Supabase", group: "Backend & databaser", icon: "SB" },
  { label: "Java", group: "Android-utveckling", icon: "J" },
];

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="section-heading" id={id}>
      <p className="eyebrow">
        <span className="eyebrow-star">✳</span> {eyebrow}
      </p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    function onEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a
          href="#hem"
          className="brand"
          aria-label="Tommy Fernández, tillbaka till toppen"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-symbol">
            t<span className="brand-dot">.</span>
          </span>
          <span className="brand-name">
            tommy<span className="brand-dot">.</span>
          </span>
        </a>
        <nav className="desktop-navigation" aria-label="Huvudmeny">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a
          className="nav-contact desktop-contact"
          href="mailto:tommy@fertekz.com"
        >
          Säg hej <ArrowUpRight size={15} />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Stäng meny" : "Öppna meny"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {menuOpen && (
        <nav
          id="mobile-nav"
          className="mobile-navigation"
          aria-label="Mobilmeny"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
              <ArrowUpRight size={18} />
            </a>
          ))}
          <a href="#kontakt" onClick={() => setMenuOpen(false)}>
            Kontakt <ArrowUpRight size={18} />
          </a>
        </nav>
      )}
    </header>
  );
}

function HeroVisual() {
  return (
    <div
      className="hero-art"
      aria-label="Dekorativ illustration med en förhandsbild av projektet DrogSök.se"
    >
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />
      <div className="art-star star-one">✳</div>
      <div className="art-star star-two">✦</div>
      <div className="visual-chip chip-top">
        <span className="chip-indicator" /> FRÅN IDÉ TILL PRODUKT
      </div>
      <div className="visual-window">
        <div className="window-header">
          <div className="window-dots">
            <i />
            <i />
            <i />
          </div>
          <span>projekt / drogsok.se</span>
          <ExternalLink size={13} />
        </div>
        <div className="window-body">
          <div className="window-badge">
            <span>✳</span> UTVALT PROJEKT
          </div>
          <div className="preview-title">
            Drog<span>Sök</span>
            <span className="preview-dot">.</span>
          </div>
          <p>En idé. Ett verkligt användningsområde.</p>
          <div className="mock-search">
            <Search size={19} />
            <span>Sök efter ett preparat ...</span>
            <span className="mock-search-key">⌘ K</span>
          </div>
          <div className="mock-result">
            <span className="result-symbol">
              <Check size={17} />
            </span>
            <span>
              <strong>Utvecklat för att förenkla</strong>
              <small>Sökning och informationsåtkomst</small>
            </span>
            <ArrowUpRight size={15} />
          </div>
        </div>
      </div>
      <div className="floating-code">
        <span className="code-lilac">const</span> idea ={" "}
        <span className="code-green">'något användbart'</span>
        <span className="cursor-blink">▌</span>
      </div>
      <div className="visual-chip chip-bottom">
        <Code2 size={14} /> SKAPA / LÄR / UTVECKLA
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="hem">
      <div className="hero-wash" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-overline">
            <span className="status-dot" /> HEJ, JAG HETER TOMMY FERNÁNDEZ
          </div>
          <h1>
            Jag bygger <span className="gradient-words">appar</span> och
            hemsidor<span className="hero-period">.</span>
          </h1>
          <p className="hero-lead">
            Här samlar jag mina egna projekt: DrogSök, Serviceboken och en
            fjärrkontroll för LG-TV.
          </p>
          <div className="hero-buttons">
            <a href="#projekt" className="button button-primary">
              Utforska mina projekt <ArrowUpRight size={18} />
            </a>
            <a href="#kontakt" className="button button-secondary">
              Kontakta mig <ArrowRight size={18} />
            </a>
          </div>
          <div className="hero-footerline">
            <span>
              <span className="tiny-sparkle">✦</span> NYFIKENHET DRIVS AV KOD
            </span>
            <span className="hero-footerline-rule" />
            <a
              href="https://github.com/anglhz"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> GitHub <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
        <HeroVisual />
      </div>
      <div className="container hero-bottom">
        <a href="#projekt" className="scroll-hint">
          SCROLLA FÖR ATT UTFORSKA <ArrowDownRight size={17} />
        </a>
        <span>
          01 / 05 <span className="separator-dot">•</span> PORTFOLIO 2026
        </span>
      </div>
    </section>
  );
}

function ProjectDetail({ project }) {
  return (
    <div className="project-details">
      <div className="project-details-grid">
        <div>
          <span className="details-kicker">01 / UTMANINGEN</span>
          <h4>Problemet</h4>
          <p>{project.challenge}</p>
        </div>
        <div>
          <span className="details-kicker">02 / LÖSNINGEN</span>
          <h4>Så byggde jag det</h4>
          <p>{project.solution}</p>
        </div>
        <div>
          <span className="details-kicker">03 / RESULTATET</span>
          <h4>Från idé till användning</h4>
          <p>{project.result}</p>
        </div>
      </div>
      {project.note && (
        <p className="project-note">Observera: {project.note}</p>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className="featured-project">
      <div className={`project-image${project.image ? " has-screenshot" : ""}`}>
        {!project.image && <div className="project-image-grain" />}
        <span className="project-floating-tag">
          {project.website ? <Globe2 size={15} /> : <Code2 size={15} />}{" "}
          {project.website ? "LIVE PÅ WEBBEN" : "ANDROID-APP"}
        </span>
        {project.image ? (
          <div className="project-screenshot-frame">
            <img
              className="project-screenshot"
              src={project.image}
              alt={project.imageAlt}
              width={2400}
              height={1700}
              loading="lazy"
              decoding="async"
            />
          </div>
        ) : (
          <div className="project-mark" aria-hidden="true">
            {project.monogram[0]}
            <span>{project.monogram[1]}</span>
            <i>.</i>
          </div>
        )}
        <div className="project-image-caption">
          <span>{project.category}</span>
          <ArrowUpRight size={20} />
        </div>
      </div>
      <div className="project-content">
        <div className="project-meta">
          <span>PROJEKT {project.number}</span>
          <span className="project-meta-line" />
          <span>PERSONLIGT PROJEKT</span>
        </div>
        <h3>
          {project.name}
          <span className="project-title-dot">.</span>
        </h3>
        <p>{project.shortDescription}</p>
        <div className="tag-list">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        <div className="project-actions">
          {project.website && (
            <a
              className="project-main-link"
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              Besök projektet <ArrowUpRight size={18} />
            </a>
          )}
          {project.github && (
            <a
              className="project-quiet-link"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={17} /> Visa kod
            </a>
          )}
        </div>
        <button
          type="button"
          className="detail-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Dölj projektbeskrivning" : "Läs om hur jag byggde det"}{" "}
          <ChevronDown size={17} className={expanded ? "rotated" : ""} />
        </button>
      </div>
      {expanded && <ProjectDetail project={project} />}
    </article>
  );
}

function Projects() {
  return (
    <section className="section projects-section" aria-labelledby="projekt">
      <div className="container">
        <div className="section-heading-row">
          <SectionHeading
            id="projekt"
            eyebrow="VAD JAG HAR BYGGT"
            title={
              <>
                Utvalda <span className="gradient-text">projekt</span>
                <span className="heading-dot">.</span>
              </>
            }
            description="Jag gillar projekt som börjar med en fråga och slutar med något människor faktiskt kan använda."
          />
          <span className="side-annotation">KOD + PROBLEMLÖSNING = ✳</span>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
        <div className="more-projects">
          <div className="more-projects-symbol">
            <Code2 size={26} />
          </div>
          <div>
            <h3>Mer är på väg.</h3>
            <p>
              Portfolion växer i takt med att jag bygger och delar fler projekt.
            </p>
          </div>
          <a
            href="https://github.com/anglhz"
            target="_blank"
            rel="noopener noreferrer"
          >
            Följ på GitHub <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

function SkillSet() {
  return (
    <section className="section skills-section" aria-labelledby="kompetenser">
      <div className="container">
        <div className="section-heading-row">
          <SectionHeading
            id="kompetenser"
            eyebrow="MIN VERKTYGSLÅDA"
            title={
              <>
                Teknik jag <span className="gradient-text">jobbar med</span>
                <span className="heading-dot">.</span>
              </>
            }
            description="Verktyg och tekniker jag har erfarenhet av och fortsätter att fördjupa mig i."
          />
          <div className="tools-icon">
            <Braces size={34} />
          </div>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill.label}>
              <div className={`skill-symbol skill-symbol-${index % 5}`}>
                {skill.icon}
              </div>
              <span className="skill-name">{skill.label}</span>
              <span className="skill-group">{skill.group}</span>
            </div>
          ))}
        </div>
        <div className="skills-bottom">
          <Terminal size={18} />
          <p>
            Jag fokuserar på att förstå problemet, välja rätt verktyg och
            fortsätta lära mig längs vägen.
          </p>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" aria-labelledby="om-mig">
      <div className="container about-grid">
        <div className="about-graphic" aria-hidden="true">
          <div className="about-graphic-ring ring-outer" />
          <div className="about-graphic-ring ring-middle" />
          <div className="about-graphic-ring ring-inner" />
          <span className="about-graphic-monogram">
            TF<span>.</span>
          </span>
          <div className="about-stamp">
            <span>SKAPA</span>
            <span>UTFORSKA</span>
            <span>UTVECKLA</span>
          </div>
          <span className="about-asterisk">✳</span>
        </div>
        <div className="about-copy">
          <SectionHeading
            id="om-mig"
            eyebrow="PERSONEN BAKOM KODEN"
            title={
              <>
                Från problem till{" "}
                <span className="gradient-text">fungerande kod</span>
                <span className="heading-dot">.</span>
              </>
            }
          />
          <p className="about-main">
            Jag heter Tommy Fernández och är en självlärd utvecklare som gillar
            att förstå hur saker fungerar.
          </p>
          <p>
            Jag jobbar med gränssnitt, databaser och integrationer. I mina egna
            projekt får jag följa hela vägen från första idé till en app som går
            att använda.
          </p>
          <a href="#kontakt" className="text-link">
            Vill du veta mer om mig? <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const steps = [
    {
      index: "01",
      type: "UTBILDNING",
      title: "Programmering 1 & 2",
      detail:
        "Gymnasiekurser som gav mig en grund inom programmering och problemlösning.",
    },
    {
      index: "02",
      type: "PRAKTISK ERFARENHET",
      title: "Egna projekt & självstudier",
      detail:
        "Jag har fortsatt lära mig genom att bygga, testa och förbättra egna webb- och Android-appar.",
    },
    {
      index: "03",
      type: "FRAMÅT",
      title: "Nästa steg som utvecklare",
      detail:
        "Jag vill fortsätta utvecklas, gärna i ett team med andra utvecklare.",
    },
  ];
  return (
    <section className="section journey-section" aria-labelledby="bakgrund">
      <div className="container journey-grid">
        <div className="journey-intro">
          <SectionHeading
            id="bakgrund"
            eyebrow="MIN BAKGRUND"
            title={
              <>
                Grunden, projekten och{" "}
                <span className="gradient-text">nästa steg</span>
                <span className="heading-dot">.</span>
              </>
            }
          />
          <div className="journey-highlight">
            <MousePointer2 size={20} />
            <p>Jag tror på att lära genom att göra.</p>
          </div>
        </div>
        <div className="timeline">
          {steps.map((step) => (
            <div className="timeline-item" key={step.index}>
              <div className="timeline-rail">
                <span className="timeline-dot" />
              </div>
              <div className="timeline-content">
                <span className="timeline-number">
                  {step.index} / {step.type}
                </span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copyEmail() {
    setCopied(false);
    setCopyError(false);
    try {
      await navigator.clipboard.writeText("tommy@fertekz.com");
      setCopied(true);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <section
      id="kontakt"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container contact-box">
        <div className="contact-sparkle sparkle-1">✳</div>
        <div className="contact-sparkle sparkle-2">✦</div>
        <div className="contact-content">
          <div className="contact-eyebrow">
            <span className="status-dot" /> NYFIKEN PÅ VAD VI KAN BYGGA?
          </div>
          <h2 id="contact-title">
            Kontakta <span>mig.</span>
          </h2>
          <p>
            Har du en idé, en fråga eller en möjlighet som kan passa mig? Hör
            gärna av dig.
          </p>
          <div className="contact-buttons">
            <a
              href="mailto:tommy@fertekz.com"
              className="button contact-button"
            >
              <Mail size={19} /> Skicka ett mejl <ArrowUpRight size={19} />
            </a>
            <button
              type="button"
              className="copy-email"
              onClick={copyEmail}
              aria-live="polite"
            >
              {copied ? <Check size={18} /> : <Command size={18} />}{" "}
              {copied ? "Mejladressen kopierad!" : "Kopiera mejladress"}
            </button>
          </div>
          <div className="copy-email-feedback" role="status">
            {copyError && (
              <p>
                Det gick inte att kopiera mejladressen. Markera och kopiera den
                manuellt: <span className="email-address">tommy@fertekz.com</span>
              </p>
            )}
          </div>
        </div>
        <div className="contact-watermark" aria-hidden="true">
          PROJEKT?<span>.</span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a href="#hem" className="footer-logo">
          tommy<span>.</span>
        </a>
        <p>Byggd med nyfikenhet, React och en hel del kaffe.</p>
        <div className="footer-links">
          <a
            href="https://github.com/anglhz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github size={19} />
          </a>
          <a href="mailto:tommy@fertekz.com" aria-label="Skicka mejl">
            <Mail size={20} />
          </a>
          <a href="#hem" className="back-top">
            Till toppen ↑
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Tommy Fernández</span>
        <span>Skapad för att utvecklas.</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#projekt">
        Hoppa till innehållet
      </a>
      <Header />
      <main>
        <Hero />
        <Projects />
        <SkillSet />
        <About />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
