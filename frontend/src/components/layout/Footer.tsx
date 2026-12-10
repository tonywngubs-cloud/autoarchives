import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: 'Check Vehicle', href: '/' },
      { label: 'For Owners', href: '/owner' },
      { label: 'For Partners', href: '/partner' },
      { label: 'Pricing', href: '/pricing' },
    ],
    company: [
      { label: 'About', href: '/about' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Data Protection', href: '/data-protection' },
    ],
    support: [
      { label: 'Help Center', href: '/help' },
      { label: 'Contact', href: '/contact' },
      { label: 'Dispute a Report', href: '/dispute' },
      { label: 'API Docs', href: '/api-docs' },
    ],
  };

  const socialLinks = [
    { label: 'Twitter', href: 'https://twitter.com/autoarchives', icon: '𝕏' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/autoarchives', icon: 'in' },
    { label: 'WhatsApp', href: 'https://wa.me/267XXXXXXXX', icon: '⬤' },
  ];

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo} aria-label="AutoArchives Home">
              <svg width="32" height="32" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                <rect width="100" height="100" rx="20" fill="url(#navyGradient)"/>
                <path d="M25 50 L40 65 L75 30" stroke="#C8A951" strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <defs>
                  <linearGradient id="navyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#080808"/>
                    <stop offset="100%" stopColor="#1B1B1B"/>
                  </linearGradient>
                </defs>
              </svg>
              <span>AutoArchives</span>
            </Link>
            <p className={styles.tagline}>
              Vehicle history verification for Botswana and SADC.
              Safe. Luxurious. Easy-going.
            </p>
            <div className={styles.social}>
              {socialLinks.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  className={styles.socialLink}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <nav className={styles.links} aria-label="Product links">
            <h4>Product</h4>
            <ul>
              {footerLinks.product.map(link => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.links} aria-label="Company links">
            <h4>Company</h4>
            <ul>
              {footerLinks.company.map(link => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.links} aria-label="Legal links">
            <h4>Legal</h4>
            <ul>
              {footerLinks.legal.map(link => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.links} aria-label="Support links">
            <h4>Support</h4>
            <ul>
              {footerLinks.support.map(link => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} AutoArchives. Built in Botswana 🇧🇼 for SADC.
          </p>
          <p className={styles.motto}>
            "It's Not About You, It's About The Other Person"
          </p>
        </div>
      </div>
    </footer>
  );
}