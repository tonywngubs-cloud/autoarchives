import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { isValidVin } from '@autoarchives/shared';
import styles from './BuyerPortal.module.css';

const isRegistrationPlate = (value: string) => {
  const normalized = value.replace(/[\s-]/g, '');
  return normalized.length >= 4
    && normalized.length <= 15
    && /[A-Z]/.test(normalized)
    && /\d/.test(normalized)
    && /^[A-Z0-9 -]+$/.test(value);
};

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.5 12h14m-5.5-5.5L18.5 12 13 17.5" />
    </svg>
  );
}

function ReportIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 3.5h8l4 4v13H6zM14 3.5v4h4M9 12h6M9 16h6" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 12h17M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3Z" />
    </svg>
  );
}

function VehicleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m4 14 1.5-5h13L20 14v5h-2v-2H6v2H4zM6.5 9l2-4h7l2 4M7 12h.01M17 12h.01" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="m3.3 8.1 3 3L12.8 4.8" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="m8 1.8 1.5 4.7 4.7 1.5-4.7 1.5L8 14.2l-1.5-4.7-4.7-1.5 4.7-1.5L8 1.8Z" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="5.1" r="2.3" />
      <path d="M3.2 14c.4-2.5 2-3.8 4.8-3.8s4.4 1.3 4.8 3.8" />
    </svg>
  );
}

export function BuyerPortal() {
  const [searchParams] = useSearchParams();
  const { vin: routeVin } = useParams<{ vin: string }>();
  const [searchValue, setSearchValue] = useState(
    searchParams.get('vin') || searchParams.get('plate') || routeVin || ''
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'error' | 'status'; message: string } | null>(null);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const focusSearch = () => {
    scrollToSection('check');
    window.setTimeout(() => document.getElementById('vehicle-search')?.focus(), 0);
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const vin = searchValue.trim().toUpperCase().replace(/\s+/g, '');
    const plate = searchValue.trim().toUpperCase().replace(/\s+/g, ' ');

    if (!isValidVin(vin) && !isRegistrationPlate(plate)) {
      setFeedback({
        kind: 'error',
        message: 'Enter a 17-character VIN or a number plate using letters and numbers.',
      });
      return;
    }

    setSearchValue(isValidVin(vin) ? vin : plate);
    setFeedback({
      kind: 'status',
      message: 'This preview cannot run a vehicle lookup or take payment yet.',
    });
  };

  const handleHeaderKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') setMenuOpen(false);
  };

  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#check">Skip to vehicle check</a>

      <div className={styles.poster}>
        <header className={styles.header} onKeyDown={handleHeaderKeyDown}>
          <Link to="/" className={styles.logo} aria-label="AutoArchives home">
            <picture>
              <source
                media="(max-width: 760px)"
                srcSet="/brand/autoarchives-logo-stacked.png"
              />
              <img src="/brand/autoarchives-logo-wide.png" alt="AutoArchives" />
            </picture>
          </Link>

          <nav className={styles.nav} aria-label="Main navigation">
            <button
              type="button"
              className={`${styles.navLink} ${styles.navAbout}`}
              onClick={() => scrollToSection('about')}
            >
              About Us
            </button>
            <Link to="/owner" className={`${styles.navLink} ${styles.navVehicles}`}>
              My Vehicles
            </Link>
            <button
              type="button"
              className={`${styles.navPrimary} ${styles.navCheck}`}
              onClick={focusSearch}
            >
              Check a vehicle
            </button>
            <button
              type="button"
              className={`${styles.menuButton} ${styles.navMenu}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="landing-menu"
              onClick={() => setMenuOpen(open => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </nav>

          {menuOpen && (
            <div className={styles.menu} id="landing-menu">
              <span className={styles.menuHeading}>Explore AutoArchives</span>
              <button type="button" onClick={() => scrollToSection('records')}>What records can show</button>
              <button type="button" onClick={() => scrollToSection('how-it-works')}>How a check works</button>
              <button type="button" onClick={() => scrollToSection('about')}>Our focus</button>
              <Link to="/owner" onClick={() => setMenuOpen(false)}>Owner portal</Link>
            </div>
          )}
        </header>

        <section className={styles.hero} id="check" aria-labelledby="hero-title">
          <img
            className={styles.heroPhoto}
            src="/brand/vehicle-history-hero.png"
            alt=""
            aria-hidden="true"
          />

          <p className={styles.heroStatus} aria-label="Service status">
            <span aria-hidden="true" />
            Preview · live checks not connected
          </p>

          <h1 className={styles.title} id="hero-title">
            <span className={styles.titleFirst}>Check Any</span>
            <span className={styles.titleVehicle}>Vehicle&apos;s</span>
            <span className={styles.titleHistory}>History.</span>
          </h1>

          <p className={styles.subtitle}>
            Know the story behind the vehicle. Enter a VIN or number plate to explore its available
            history—without creating an account.
          </p>

          <div className={styles.trustBadges} aria-label="Platform principles">
            <span><CheckIcon /> Tamper-evident records</span>
            <span><SparkIcon /> AI-assisted summaries</span>
            <span><PersonIcon /> No account needed</span>
          </div>

          <form
            className={styles.searchForm}
            onSubmit={handleSearch}
            aria-describedby="search-disclaimer"
          >
            <label htmlFor="vehicle-search" className={styles.visuallyHidden}>
              VIN or vehicle registration plate
            </label>
            <input
              id="vehicle-search"
              type="search"
              placeholder="Enter VIN or number plate"
              value={searchValue}
              onChange={event => {
                setSearchValue(event.target.value.toUpperCase());
                setFeedback(null);
              }}
              autoComplete="off"
              inputMode="text"
              aria-invalid={feedback?.kind === 'error'}
              aria-describedby={feedback?.kind === 'error' ? 'search-feedback' : 'search-disclaimer'}
            />
            <button type="submit" aria-label="Check vehicle history">
              <ArrowRightIcon />
            </button>
          </form>

          <p className={styles.paymentNote}>
            P49 per check <span aria-hidden="true">·</span> One-time price, not active in preview
          </p>
          <p
            className={`${styles.disclaimer}${feedback ? ` ${styles[feedback.kind]}` : ''}`}
            id={feedback?.kind === 'error' ? 'search-feedback' : 'search-disclaimer'}
            role={feedback?.kind === 'error' ? 'alert' : 'status'}
            aria-live={feedback?.kind === 'error' ? 'assertive' : 'polite'}
          >
            {feedback?.message || 'Preview only — lookup and payment are not connected.'}
          </p>

          <nav className={styles.heroRail} aria-label="Quick links">
            <button type="button" onClick={() => scrollToSection('records')} aria-label="Explore report records">
              <ReportIcon />
            </button>
            <button type="button" onClick={() => scrollToSection('how-it-works')} aria-label="See how checks work">
              <SearchIcon />
            </button>
            <button type="button" onClick={() => scrollToSection('about')} aria-label="Learn about regional focus">
              <GlobeIcon />
            </button>
            <Link to="/owner" aria-label="Open the owner portal">
              <VehicleIcon />
            </Link>
          </nav>

          <a className={styles.scrollCue} href="#records" aria-label="Scroll to report details">
            <span />
          </a>
        </section>
      </div>

      <div className={styles.content}>
        <section className={`${styles.section} ${styles.introduction}`} id="about" aria-labelledby="intro-title">
          <div className={styles.introHeading}>
            <h2 className={styles.sectionTitle} id="intro-title">
              A clearer history. A decision that stays yours.
            </h2>
            <button type="button" className={styles.textLink} onClick={() => scrollToSection('records')}>
              See what a report may cover <ArrowRightIcon />
            </button>
          </div>
          <div className={styles.introCopy}>
            <p>
              AutoArchives is building a more transparent vehicle ecosystem across Africa, starting
              with Botswana and the wider SADC region. We bring available vehicle records into
              clearer view so buyers can ask better questions before they decide.
            </p>
            <p>
              A history report is one useful source of context—not a substitute for an inspection,
              official checks, or your own judgement.
            </p>
          </div>
        </section>

        <section className={`${styles.section} ${styles.records}`} id="records" aria-labelledby="records-title">
          <div className={styles.sectionIntro}>
            <h2 className={styles.sectionTitle} id="records-title">What a vehicle history may help you examine.</h2>
            <p>
              Available records vary by vehicle and contributing source. These are areas a report
              may cover—not a promise that every record will be present.
            </p>
          </div>
          <ul className={styles.expertiseGrid}>
            <li>
              <h3>Odometer readings</h3>
              <p>Compare dated mileage entries where records are available.</p>
            </li>
            <li>
              <h3>Reported accidents</h3>
              <p>Review recorded incidents and the evidence attached to them.</p>
            </li>
            <li>
              <h3>Ownership changes</h3>
              <p>Understand recorded changes without exposing previous owners&apos; personal details.</p>
            </li>
            <li>
              <h3>Import and service events</h3>
              <p>Look for contributed entries that add context to a vehicle&apos;s journey.</p>
            </li>
          </ul>
          <div className={styles.expertiseCallout}>
            <div>
              <h3>Start with the vehicle, not a guess.</h3>
              <p>Use its VIN or number plate to begin a check when live lookup becomes available.</p>
            </div>
            <button type="button" className={styles.outlineLink} onClick={focusSearch}>
              Check a vehicle <ArrowRightIcon />
            </button>
          </div>
        </section>

        <section className={`${styles.section} ${styles.questions}`} aria-labelledby="questions-title">
          <div className={styles.sectionIntro}>
            <h2 className={styles.sectionTitle} id="questions-title">Good questions begin with the evidence.</h2>
            <p>
              A report is there to support your next question. It cannot confirm what was never
              recorded or replace a qualified inspection.
            </p>
          </div>
          <div className={styles.questionGrid}>
            <article>
              <h3>Do the dated readings make sense together?</h3>
              <p>Check the timeline, then ask for supporting service or inspection documents.</p>
            </article>
            <article>
              <h3>What details and evidence are available?</h3>
              <p>Ask what was affected and arrange an independent inspection if needed.</p>
            </article>
            <article>
              <h3>What can&apos;t this history tell me?</h3>
              <p>A gap is a reason to investigate further, not proof for or against a claim.</p>
            </article>
          </div>
        </section>

        <section className={`${styles.section} ${styles.principle}`} aria-labelledby="principle-title">
          <div className={styles.principleStatement}>
            <h2 className={styles.sectionTitle} id="principle-title">
              “It&apos;s not about you. It&apos;s about the other person.”
            </h2>
            <p>Trust is built by showing what is known, being clear about what is missing, and leaving people in control.</p>
          </div>
          <div className={styles.principles}>
            <p><CheckIcon /> Clear sources and available evidence</p>
            <p><CheckIcon /> Personal details treated with care</p>
            <p><CheckIcon /> The final decision stays with you</p>
          </div>
        </section>

        <section className={`${styles.section} ${styles.process}`} id="how-it-works" aria-labelledby="process-title">
          <div className={styles.sectionIntro}>
            <h2 className={styles.sectionTitle} id="process-title">From first question to informed decision.</h2>
            <p>
              This is the intended check journey. Vehicle lookup and payment are not connected in
              this preview, so no search or charge will be made here.
            </p>
          </div>
          <ol className={styles.steps}>
            <li>
              <span>01</span>
              <h3>Identify</h3>
              <p>Enter the VIN or plate shown on the vehicle and its documents.</p>
            </li>
            <li>
              <span>02</span>
              <h3>Review</h3>
              <p>Read the available records, their sources, and any gaps in the history.</p>
            </li>
            <li>
              <span>03</span>
              <h3>Verify</h3>
              <p>Ask follow-up questions and pair the report with physical checks.</p>
            </li>
            <li>
              <span>04</span>
              <h3>Decide</h3>
              <p>Use the context to make your own informed choice.</p>
            </li>
          </ol>
        </section>

        <section className={`${styles.section} ${styles.sources}`} aria-labelledby="sources-title">
          <div className={styles.sectionIntro}>
            <h2 className={styles.sectionTitle} id="sources-title">A vehicle&apos;s story comes from its records.</h2>
            <p>
              Different records may come from different contributors. The categories below describe
              potential sources, not confirmed partners or currently connected services.
            </p>
          </div>
          <ul className={styles.sourceList}>
            <li>Owner-provided documents</li>
            <li>Service and inspection entries</li>
            <li>Insurer or incident records</li>
            <li>Import and registration history</li>
          </ul>
          <p className={styles.recordCaveat}>
            Coverage depends on what is lawfully contributed and available for a particular vehicle.
            No report can guarantee a complete history.
          </p>
        </section>

        <section className={`${styles.section} ${styles.finalCta}`} aria-labelledby="final-cta-title">
          <div>
            <h2 className={styles.sectionTitle} id="final-cta-title">Before you decide, ask what the records say.</h2>
            <p>Start with a VIN or plate when live checks are available.</p>
          </div>
          <div className={styles.finalActions}>
            <button type="button" className={styles.outlineLink} onClick={focusSearch}>
              Check a vehicle <ArrowRightIcon />
            </button>
            <Link to="/owner" className={styles.textLink}>
              I own a vehicle <ArrowRightIcon />
            </Link>
          </div>
        </section>

        <footer className={styles.footer}>
          <Link to="/" className={styles.footerBrand}>AutoArchives</Link>
          <p>It&apos;s not about you. It&apos;s about the other person.</p>
          <button type="button" onClick={focusSearch}>Check a vehicle</button>
        </footer>
      </div>
    </div>
  );
}
