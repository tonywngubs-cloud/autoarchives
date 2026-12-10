import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useToastHelpers } from '../../components/ui';
import { Button, Input } from '../../components/ui';
import { extractVin, isValidVin } from '@autoarchives/shared';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import styles from './BuyerPortal.module.css';
import '../../styles/motion.css';

export function BuyerPortal() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { success, error } = useToastHelpers();
  const [searchValue, setSearchValue] = useState(
    searchParams.get('vin') || searchParams.get('plate') || ''
  );
  const [isSearching, setIsSearching] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    const stored = localStorage.getItem('recentSearches');
    return stored ? JSON.parse(stored) : [];
  });

  const howItWorksRef = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  const aboutRef = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  const testimonialsRef = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  const handleSearch = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const vin = extractVin(searchValue);
    if (!vin || !isValidVin(vin)) {
      error('Invalid VIN', 'Please enter a valid 17-character VIN');
      return;
    }

    setIsSearching(true);
    try {
      navigate(`/report/${vin}`);
      const updated = [vin, ...recentSearches.filter(value => value !== vin)].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      success('Searching...', `Looking up ${vin}`);
    } catch {
      error('Search failed', 'Please try again');
    } finally {
      setIsSearching(false);
    }
  };

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const focusSearch = () => {
    scrollToSection('check');
    document.getElementById('vin-search')?.focus();
  };

  return (
    <div className={styles.page}>
      <div className={styles.poster}>
        {/* Navigation Header */}
        <header className={styles.header}>
          <Link to="/" className={styles.logo} aria-label="AutoArchives home">
            <span className={styles.logoMark} aria-hidden="true">✓</span>
            <span>Auto<span>Archives</span></span>
          </Link>

          <nav className={styles.nav} aria-label="Main navigation">
            <button
              type="button"
              className={styles.navLink}
              onClick={() => scrollToSection('check')}
            >
              Check
            </button>
            <button
              type="button"
              className={styles.navLink}
              onClick={() => scrollToSection('how-it-works')}
            >
              How It Works
            </button>
            <button
              type="button"
              className={styles.navLink}
              onClick={() => scrollToSection('about')}
            >
              About Us
            </button>
            <Link to="/owner" className={styles.navPrimary}>
              Owner Portal
            </Link>
            <button
              type="button"
              className={styles.menuButton}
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
              <span className={styles.menuHeading}>Quick links</span>
              <button type="button" onClick={() => scrollToSection('check')}>Check a vehicle</button>
              <button type="button" onClick={() => scrollToSection('how-it-works')}>How It Works</button>
              <button type="button" onClick={() => scrollToSection('about')}>About Us</button>
              <button type="button" onClick={() => scrollToSection('testimonials')}>Testimonials</button>
              <Link to="/owner" onClick={() => setMenuOpen(false)}>Owner Portal</Link>
              <Link to="/admin" onClick={() => setMenuOpen(false)}>Administration</Link>
            </div>
          )}
        </header>

        {/* Section 1: Lookup Hero - Staggered Entrance */}
        <section id="check" className={styles.hero} aria-label="Vehicle history search">
          <div className={styles.heroContent}>
            <p className={`${styles.eyebrow} motion-entrance-fade-up-tight`}>Botswana &amp; SADC <span>•</span> Verified Reports</p>
            <h1 className={`${styles.title} motion-entrance-fade-up motion-stagger-1`}>
              <span>Check Any</span>
              <span>Vehicle&apos;s History</span>
            </h1>
            <p className={`${styles.subtitle} motion-entrance-fade-up motion-stagger-2`}>
              Enter a VIN or number plate. Get a verified report in 2 minutes.
              No account needed. <strong>P49 per check.</strong>
            </p>

            <div className={`${styles.trustBadges} motion-entrance-fade-up motion-stagger-3`} aria-label="Report features">
              <span className="motion-entrance-fade-up-tight"><i />Immutable Ledger</span>
              <span className="motion-entrance-fade-up-tight motion-stagger-1"><i />AI-Powered</span>
              <span className="motion-entrance-fade-up-tight motion-stagger-2"><i />Botswana &amp; SADC</span>
            </div>

            <form onSubmit={handleSearch} className={`${styles.form} motion-entrance-fade-up motion-stagger-4`}>
              <label htmlFor="vin-search" className={styles.visuallyHidden}>
                VIN or number plate
              </label>
              <Input
                id="vin-search"
                type="search"
                placeholder="Enter VIN (e.g. WBAXXXXXXXXXXXXXX) or Number Plate"
                value={searchValue}
                onChange={event => setSearchValue(event.target.value.toUpperCase().replace(/\s+/g, ''))}
                autoComplete="off"
                inputMode="text"
                aria-label="VIN or number plate"
              />
              <Button
                type="submit"
                size="lg"
                loading={isSearching}
                className={styles.searchButton}
              >
                Check Vehicle · P49
              </Button>
            </form>

            <p className={`${styles.priceNote} motion-entrance-fade-up motion-stagger-5`}>
              Secure payment via Orange Money, MyZaka, or Card. No subscription.
            </p>

            {recentSearches.length > 0 && (
              <div className={`${styles.recentSearches} motion-entrance-fade-up motion-stagger-6`}>
                <span>Recent</span>
                {recentSearches.map((vin, index) => (
                  <button
                    key={vin}
                    type="button"
                    onClick={() => setSearchValue(vin)}
                    className={`${styles.recentItem} motion-entrance-fade-up-tight`}
                    style={{ animationDelay: `${(index + 1) * 40}ms` }}
                    aria-label={`Enter ${vin}`}
                  >
                    {vin}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 2: How It Works - Scroll Reveal */}
        <section
          id="how-it-works"
          ref={howItWorksRef.ref}
          className={`${styles.section} motion-reveal-up motion-stagger-children`}
          aria-label="How it works"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>Simple 3-Step Process</p>
            <h2 className={styles.sectionTitle}>How It Works</h2>
            <p className={styles.sectionSubtitle}>
              Frictionless and fast verification built for Botswana and the SADC region.
            </p>
          </div>

          <div className={styles.stepsGrid}>
            <div className={`${styles.stepCard} motion-card-lift`}>
              <div className={styles.stepNumber}>01</div>
              <h3 className={styles.stepTitle}>Enter VIN or Plate</h3>
              <p className={styles.stepDesc}>
                Provide any 17-character VIN or Botswana registration plate to start the verification lookup instantly.
              </p>
            </div>

            <div className={`${styles.stepCard} motion-card-lift`}>
              <div className={styles.stepNumber}>02</div>
              <h3 className={styles.stepTitle}>Pay P49 Securely</h3>
              <p className={styles.stepDesc}>
                Pay once using Orange Money, MyZaka, or Card. No monthly subscriptions or hidden creation fees.
              </p>
            </div>

            <div className={`${styles.stepCard} motion-card-lift`}>
              <div className={styles.stepNumber}>03</div>
              <h3 className={styles.stepTitle}>Get Verified Report</h3>
              <p className={styles.stepDesc}>
                Receive a 1-page tamper-evident report covering mileage curves, accident logs, ownership history, and AI fraud risk analysis.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: About Us - Scroll Reveal */}
        <section
          id="about"
          ref={aboutRef.ref}
          className={`${styles.section} motion-reveal-up motion-stagger-children`}
          aria-label="About AutoArchives"
        >
          <div className={styles.aboutGrid}>
            <div className={`${styles.aboutContent} motion-card-lift`}>
              <p className={styles.sectionEyebrow}>Our Mission</p>
              <h2 className={styles.sectionTitle}>Building Trust Across Botswana &amp; SADC</h2>
              <p className={styles.aboutText}>
                AutoArchives was created to eliminate automotive fraud, odometer tampering, and information asymmetry across Botswana and the SADC region. Western platforms ignore local imported vehicles and regional registries. AutoArchives bridges this blind spot through an immutable append-only ledger and intelligent cross-referencing.
              </p>

              <div className={styles.complianceBox}>
                <div className={styles.complianceBadge}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                  <span>Botswana Data Protection Act (Act No. 18 of 2024) Compliant</span>
                </div>
                <p className={styles.complianceText}>
                  We prioritize user privacy by strictly keeping personal identifiers off the ledger. All records utilize cryptographic hashes and pseudonymous references, adhering to minimization and lawful data practices.
                </p>
              </div>
            </div>

            <div className={`${styles.missionCard} motion-card-lift`}>
              <h3 className={styles.missionMotto}>&ldquo;It&apos;s Not About You, It&apos;s About The Other Person&rdquo;</h3>
              <p className={styles.missionDesc}>
                Every report generated serves to protect honest vehicle buyers and sellers, fostering safety, integrity, and transparency in our automotive community.
              </p>
              <div className={styles.missionPillars}>
                <div><strong>Integrity</strong><span>100% Hash-Chain Audit</span></div>
                <div><strong>Safety</strong><span>AI Anomaly Detection</span></div>
                <div><strong>Privacy</strong><span>Anonymized Identifiers</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Testimonials - Scroll Reveal */}
        <section
          id="testimonials"
          ref={testimonialsRef.ref}
          className={`${styles.section} motion-reveal-up motion-stagger-children`}
          aria-label="Testimonials"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.sectionEyebrow}>Verified Community Stories</p>
            <h2 className={styles.sectionTitle}>Trusted by Buyers &amp; Sellers</h2>
          </div>

          <div className={styles.testimonialsGrid}>
            <div className={`${styles.testimonialCard} motion-card-lift`}>
              <div className={styles.quoteMark}>&ldquo;</div>
              <p className={styles.quoteText}>
                The report flagged a 40,000 km odometer rollback on an imported sedan before I made a deposit in Gaborone. Saved me over P25,000 in potential repairs and heartaches.
              </p>
              <div className={styles.quoteAuthor}>
                <strong>Kagiso M.</strong>
                <span>Private Buyer · Gaborone</span>
              </div>
            </div>

            <div className={`${styles.testimonialCard} motion-card-lift`}>
              <div className={styles.quoteMark}>&ldquo;</div>
              <p className={styles.quoteText}>
                Showing an AutoArchives verified history report allowed me to sell my SUV for top market value within two days. Buyers appreciated the full transparency.
              </p>
              <div className={styles.quoteAuthor}>
                <strong>Tshepo K.</strong>
                <span>Vehicle Owner · Francistown</span>
              </div>
            </div>

            <div className={`${styles.testimonialCard} motion-card-lift`}>
              <div className={styles.quoteMark}>&ldquo;</div>
              <p className={styles.quoteText}>
                Having verified mileage logs from local service centers gives our dealership a clear competitive edge. Highly recommended for any serious seller.
              </p>
              <div className={styles.quoteAuthor}>
                <strong>Naledi S.</strong>
                <span>Fleet Owner · Maun</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Footer */}
        <footer className={styles.footer} aria-label="Page footer">
          <button type="button" className={styles.playButton} onClick={focusSearch} aria-label="Start a vehicle check">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h5m-5 5 5-5m5 5-5-5"/></svg>
          </button>
          <div className={`${styles.footerStats} motion-stagger-children`}>
            <div className="motion-count-up" data-count="1"><span>Built by</span><strong>AutoArchives Botswana</strong></div>
            <div className="motion-count-up" data-count="49"><span>Price</span><strong>P49 per check</strong></div>
            <div className="motion-count-up" data-count="2"><span>Delivery</span><strong>Report in 2 minutes</strong></div>
          </div>
          <button type="button" className={styles.nextButton} onClick={focusSearch} aria-label="Start a vehicle check">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14m0 0l-6-6m6 6l-6 6"/></svg>
          </button>
        </footer>
      </div>
    </div>
  );
}
