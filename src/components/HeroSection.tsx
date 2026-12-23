import type { CSSProperties } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useRef } from 'react';
import heroBackdrop from '../assets/images/sese_hero_backdrop_1797946994879.jpg';
import { CONTACT_INFO, HOME_DIRECTORY, MARQUEE_TOPICS, SCHOOL_STATS } from '../data/seseData';
import type { StatItem } from '../data/seseData';
import { getRouteHref } from '../hooks/useHashRoute';
import { useCountUp, useInViewOnce, useTiltTransform } from '../hooks/useMotion';
import { EnergyNetworkCanvas } from './EnergyNetworkCanvas';

interface HeroSectionProps {
  reduced: boolean;
}

function StatCounterCard({
  stat,
  active,
  reduced,
}: {
  stat: StatItem;
  active: boolean;
  reduced: boolean;
}) {
  const formatted = useCountUp(stat.value, active, 0, reduced, 1150);
  const tilt = useTiltTransform(reduced);

  return (
    <div
      style={{ ...tilt.style, borderTopColor: stat.accentColor }}
      onMouseMove={tilt.handleMouseMove}
      onMouseLeave={tilt.handleMouseLeave}
      className="stat-card"
    >
      <div className="stat-value">
        {formatted}
        {stat.suffix ?? ''}
      </div>
      <div className="stat-label">{stat.label}</div>
    </div>
  );
}

export function HeroSection({ reduced }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [statsRef, statsInView] = useInViewOnce<HTMLDivElement>(0.2);
  const [dirRef, dirInView] = useInViewOnce<HTMLDivElement>(0.08);

  return (
    <>
      <section ref={heroRef} className="hero">
        <img
          src={heroBackdrop}
          alt="Modern solar-integrated energy science research building at dusk"
          referrerPolicy="no-referrer"
          className="hero-bg-img"
        />

        <div aria-hidden="true" className="hero-scrim" />
        <div aria-hidden="true" className="hero-orb hero-orb-teal" />
        <div aria-hidden="true" className="hero-orb hero-orb-green" />
        <div aria-hidden="true" className="hero-orb hero-orb-amber" />

        <EnergyNetworkCanvas hostRef={heroRef} disabled={reduced} />

        <div className="container hero-content-wrap">
          <div className="hero-copy">
            <p className="hero-kicker hero-enter" style={{ animationDelay: '60ms' }}>
              Training &amp; Placement Cell
              <span className="hero-kicker-sep" aria-hidden="true">
                ·
              </span>
              Established 2013
            </p>

            <h1 className="hero-title hero-enter" style={{ animationDelay: '160ms' }}>
              School of Energy Science &amp; Engineering
            </h1>

            <p className="hero-inst hero-enter" style={{ animationDelay: '240ms' }}>
              Indian Institute of Technology Kharagpur
            </p>

            <p className="hero-desc hero-enter" style={{ animationDelay: '330ms' }}>
              A national and international hub for interdisciplinary energy research, technology
              demonstration, and academic excellence — connecting future energy leaders with
              industry and innovation.
            </p>

            <div className="hero-cta-row hero-enter" style={{ animationDelay: '430ms' }}>
              <a href={getRouteHref('outcomes')} className="btn-primary btn-shine">
                Explore Outcomes
                <ArrowRight size={16} />
              </a>

              <a href={getRouteHref('recruiters')} className="btn-glass">
                Past Recruiters
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-text-link"
              >
                LinkedIn
                <ExternalLink size={14} />
              </a>
            </div>

            <div className="hero-meta hero-enter" style={{ animationDelay: '520ms' }}>
              <span>3rd Floor, Sir J. C. Bose Laboratory Complex, IIT Kharagpur</span>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
            </div>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="marquee-bar">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-group">
              {MARQUEE_TOPICS.map((topic) => (
                <span key={`${dup}-${topic}`} className="marquee-item">
                  <span>{topic}</span>
                  <span className="marquee-dot" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section aria-label="School highlights" className="stats-band">
        <div ref={statsRef} className="container stats-grid">
          {SCHOOL_STATS.map((stat) => (
            <StatCounterCard
              key={stat.label}
              stat={stat}
              active={statsInView}
              reduced={reduced}
            />
          ))}
        </div>
      </section>

      <section className="section section-canvas">
        <div ref={dirRef} className={`container${dirInView ? ' is-visible' : ''}`}>
          <div className="section-head section-head-center reveal-block">
            <p className="eyebrow eyebrow-green">Explore SESE</p>
            <h2 className="section-title">Browse Every Section</h2>
            <p className="section-subtitle">
              Navigate directly to our academic profile, lab infrastructure, placement outcomes,
              global partnerships, and contact details.
            </p>
          </div>

          <div className="directory-grid">
            {HOME_DIRECTORY.map((item, idx) => (
              <a
                key={item.route}
                href={getRouteHref(item.route)}
                style={
                  {
                    '--dir-accent': item.accentColor,
                    transitionDelay: `${idx * 55}ms`,
                  } as CSSProperties
                }
                className="directory-card stagger-item"
              >
                <div>
                  <p className="directory-kicker">{item.kicker}</p>
                  <h3 className="directory-title">{item.title}</h3>
                  <p className="directory-desc">{item.description}</p>
                </div>
                <span className="directory-link-row">
                  Explore page
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
