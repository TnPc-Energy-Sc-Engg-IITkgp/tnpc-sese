import { ArrowRight, ArrowUp, Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CONTACT_INFO, FOOTER_LINKS, GLOBAL_FOOTPRINT, PAST_RECRUITERS } from '../data/seseData';
import { getRouteHref } from '../hooks/useHashRoute';
import { useInViewOnce } from '../hooks/useMotion';
import { PageHeader } from './PageHeader';

type FilterScope = 'all' | 'international' | 'national';

const FILTER_OPTIONS: { value: FilterScope; label: string }[] = [
  { value: 'all', label: 'All Partners' },
  { value: 'international', label: 'International' },
  { value: 'national', label: 'National' },
];

export function HeadOfSchoolSection() {
  const [leaderRef, leaderInView] = useInViewOnce<HTMLDivElement>(0.1);

  return (
    <section className="section section-band">
      <div ref={leaderRef} className={`container${leaderInView ? ' is-visible' : ''}`}>
        <div className="section-head reveal-block">
          <p className="eyebrow eyebrow-teal">02 / Leadership</p>
          <h2 className="section-title">Head of School</h2>
        </div>

        <article className="leader-card reveal-block">
          <div className="leader-avatar-col">
            <div aria-label="Dr. Chirodeep Bakli monogram" className="leader-avatar">
              CB
            </div>
            <p className="leader-role">Chairperson, SESE</p>
          </div>

          <div>
            <h3 className="leader-name">Dr. Chirodeep Bakli</h3>
            <p className="leader-subtitle">
              Associate Professor &amp; Chairperson, School of Energy Science &amp; Engineering
            </p>
            <p className="leader-bio">
              Dr. Chirodeep Bakli is an Associate Professor and current Chairperson of the School
              of Energy Science &amp; Engineering (SESE) at the Indian Institute of Technology
              Kharagpur. He heads the Thermofluidics &amp; Nanotechnology for Sustainable Energy
              Systems (TeNSoRE) research lab. His research bridges fundamental thermal-fluid
              sciences, nanoscale transport physics, and functional materials to solve critical
              challenges in renewable energy and clean technology.
            </p>

            <div className="leader-lab">
              <strong>Research Laboratory: </strong>
              <span>
                Thermofluidics &amp; Nanotechnology for Sustainable Energy Systems (TeNSoRE)
              </span>
            </div>

            <div className="leader-actions">
              <a href={`mailto:${CONTACT_INFO.chairpersonEmail}`} className="btn-chip">
                <Mail size={14} />
                {CONTACT_INFO.chairpersonEmail}
              </a>
              <a href={`tel:${CONTACT_INFO.chairpersonPhone}`} className="btn-chip tabular">
                <Phone size={14} />
                {CONTACT_INFO.chairpersonPhone}
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export function CollaborationsPage() {
  const [filter, setFilter] = useState<FilterScope>('all');
  const [filterKey, setFilterKey] = useState(0);
  const [fpRef, fpInView] = useInViewOnce<HTMLDivElement>(0.06);

  const visibleGroups = GLOBAL_FOOTPRINT.filter(
    (group) => filter === 'all' || group.scope === filter
  );

  const handleFilterChange = (next: FilterScope) => {
    setFilter(next);
    setFilterKey((k) => k + 1);
  };

  return (
    <>
      <PageHeader
        crumb="Collaborations"
        eyebrow="05 / Global Footprint"
        title="Global & National Collaborations"
        description="International universities, research centers, government agencies, IITs, and PSUs actively collaborating with the School of Energy Science & Engineering."
      />

      <section className="section section-canvas">
        <div ref={fpRef} className={`container${fpInView ? ' is-visible' : ''}`}>
          <div className="footprint-header-row">
            <div className="section-head reveal-block">
              <p className="eyebrow eyebrow-green">Partner Network</p>
              <h2 className="section-title">Global Footprint</h2>
              <p className="section-subtitle">
                Filter partners by international or national research collaborations.
              </p>
            </div>

            <div role="group" aria-label="Filter collaborations" className="filter-group">
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleFilterChange(opt.value)}
                    className={`filter-btn${active ? ' is-active' : ''}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div key={filterKey} className="footprint-grid">
            {visibleGroups.map((group, idx) => (
              <article
                key={group.region}
                style={{ animationDelay: `${idx * 50}ms` }}
                className={`fp-card fp-pop-in${
                  group.scope === 'national' ? ' fp-card-national' : ''
                }`}
              >
                <p
                  className={`fp-scope ${
                    group.scope === 'international' ? 'fp-scope-intl' : 'fp-scope-nat'
                  }`}
                >
                  {group.scope === 'international' ? 'International' : 'National'}
                </p>
                <h3>{group.region}</h3>
                <ul className="clean-list">
                  {group.partners.map((partner) => (
                    <li key={partner}>{partner}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cross-link-section is-band">
        <div className="container">
          <div className="cross-link-panel">
            <div className="cross-link-copy">
              <h3>Explore our industry recruiting partners</h3>
              <p>
                See the organizations across automotive, energy storage, renewables, technology,
                and consulting that hire SESE graduates.
              </p>
            </div>
            <div className="cross-link-row">
              <a href={getRouteHref('recruiters')} className="cross-link-btn">
                Past Recruiters
                <ArrowRight size={15} />
              </a>
              <a href={getRouteHref('contact')} className="cross-link-btn is-secondary">
                Partner With Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function RecruitersPage() {
  const [recRef, recInView] = useInViewOnce<HTMLDivElement>(0.06);

  return (
    <>
      <PageHeader
        crumb="Recruiters"
        eyebrow="06 / Industry Partners"
        title="Past Recruiters"
        description="Leading organizations across automotive, energy storage, renewables, technology, and consulting that have recruited from SESE."
      />

      <section className="section section-canvas">
        <div ref={recRef} className={`container${recInView ? ' is-visible' : ''}`}>
          <div className="section-head section-head-center reveal-block">
            <p className="eyebrow eyebrow-teal">22 Recruiting Organizations</p>
            <h2 className="section-title">Companies That Hire From SESE</h2>
            <p className="section-subtitle">
              Spanning electric mobility, battery engineering, solar, grid analytics, and energy
              consulting.
            </p>
          </div>

          <div className="recruiters-grid">
            {PAST_RECRUITERS.map((company, idx) => (
              <div
                key={company}
                style={{ transitionDelay: `${Math.min(idx * 28, 360)}ms` }}
                className="recruiter-tile stagger-item"
              >
                <span>{company}</span>
                <span aria-hidden="true" className="recruiter-underline" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cross-link-section is-band">
        <div className="container">
          <div className="cross-link-panel">
            <div className="cross-link-copy">
              <h3>See global collaborations and placement statistics</h3>
              <p>
                Review our academic and PSU partnerships or inspect detailed batch outcome charts.
              </p>
            </div>
            <div className="cross-link-row">
              <a href={getRouteHref('collaborations')} className="cross-link-btn">
                Global Footprint
                <ArrowRight size={15} />
              </a>
              <a href={getRouteHref('outcomes')} className="cross-link-btn is-secondary">
                Career Outcomes
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [contactRef, contactInView] = useInViewOnce<HTMLDivElement>(0.08);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
    } catch {
      const input = document.createElement('input');
      input.value = CONTACT_INFO.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <PageHeader
        crumb="Contact"
        eyebrow="07 / Get in Touch"
        title="Contact TNPC SESE"
        description="Reach out to the Training & Placement Cell at the School of Energy Science & Engineering for campus placements, internships, and industry collaborations."
      />

      <section className="section section-canvas">
        <div ref={contactRef} className={`container${contactInView ? ' is-visible' : ''}`}>
          <div className="contact-grid">
            <div className="contact-card stagger-item">
              <div className="icon-tile" style={{ backgroundColor: '#116A43' }}>
                <Mail size={20} />
              </div>
              <h3>TNPC Email</h3>
              <a href={`mailto:${CONTACT_INFO.email}`} className="contact-link">
                {CONTACT_INFO.email}
              </a>
              <div className="contact-actions">
                <a href={`mailto:${CONTACT_INFO.email}`} className="btn-chip">
                  Send Email
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`btn-chip${copied ? ' is-copied' : ''}`}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy Address'}
                </button>
              </div>
            </div>

            <div className="contact-card stagger-item" style={{ transitionDelay: '70ms' }}>
              <div className="icon-tile" style={{ backgroundColor: '#1684A7' }}>
                <ExternalLink size={20} />
              </div>
              <h3>LinkedIn</h3>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                {CONTACT_INFO.linkedinLabel}
              </a>
              <div className="contact-actions">
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-chip"
                >
                  Visit Page
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="contact-card stagger-item" style={{ transitionDelay: '140ms' }}>
              <div className="icon-tile" style={{ backgroundColor: 'var(--icon-navy-bg)' }}>
                <MapPin size={20} />
              </div>
              <h3>Office Address</h3>
              <p className="contact-address">
                <strong>TNPC SESE</strong>
                <br />
                3rd Floor, Sir J. C. Bose Laboratory Complex,
                <br />
                Indian Institute of Technology Kharagpur,
                <br />
                Kharagpur, West Bengal, India &ndash; 721302
              </p>
              <div className="contact-actions">
                <a
                  href={CONTACT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-chip"
                >
                  Open in Maps
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cross-link-section is-band">
        <div className="container">
          <div className="cross-link-panel">
            <div className="cross-link-copy">
              <h3>Want to speak with the School Chairperson?</h3>
              <p>
                Find Dr. Chirodeep Bakli&apos;s leadership profile, TeNSoRE lab overview, and
                direct office contact details on the About Us page.
              </p>
            </div>
            <div className="cross-link-row">
              <a href={getRouteHref('about')} className="cross-link-btn">
                About &amp; Leadership
                <ArrowRight size={15} />
              </a>
              <a href={getRouteHref('outcomes')} className="cross-link-btn is-secondary">
                Career Outcomes
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function SiteFooter() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <h3>Training &amp; Placement Cell — SESE</h3>
              <p>
                School of Energy Science &amp; Engineering, Indian Institute of Technology
                Kharagpur, West Bengal, India &ndash; 721302.
              </p>
            </div>

            <nav aria-label="Footer navigation" className="footer-nav">
              {FOOTER_LINKS.map((link) => (
                <a key={link.route} href={getRouteHref(link.route)}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} TNPC SESE, IIT Kharagpur.</span>
            <span>
              Chairperson:{' '}
              <a href={`mailto:${CONTACT_INFO.chairpersonEmail}`}>
                {CONTACT_INFO.chairpersonEmail}
              </a>
            </span>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`back-to-top${showTop ? ' is-visible' : ''}`}
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
}
