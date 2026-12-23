import type { CSSProperties } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  Building2,
  Cpu,
  FlaskConical,
  Globe,
  Leaf,
  Settings,
  Sun,
  Thermometer,
  TrendingUp,
} from 'lucide-react';
import campusSolarImg from '../assets/images/sese_campus_solar_1797946998243.jpg';
import {
  CAREER_DOMAINS_DATA,
  CORE_BACKGROUND_DATA,
  CURRICULUM_SEMESTERS,
  EXP_AREA_DATA,
  EXP_DURATION_DATA,
  KEY_JOB_ROLES,
  PACKAGE_HIGHLIGHTS,
  RESEARCH_AREAS,
  RESEARCH_EQUIPMENT,
  SOFTWARE_TOOLS,
  TECHNICAL_EXPERTISE,
  WHY_HIRE_US,
} from '../data/seseData';
import type { ExpertiseItem, PackageHighlight } from '../data/seseData';
import { getRouteHref } from '../hooks/useHashRoute';
import { useCountUp, useInViewOnce, useTiltTransform } from '../hooks/useMotion';
import { DonutChartCard } from './DonutChartCard';
import { PageHeader } from './PageHeader';

interface PageProps {
  reduced: boolean;
}

function ExpertiseIcon({ name }: { name: ExpertiseItem['iconName'] }) {
  switch (name) {
    case 'sun':
      return <Sun size={20} />;
    case 'battery':
      return <BatteryCharging size={20} />;
    case 'thermometer':
      return <Thermometer size={20} />;
    case 'building':
      return <Building2 size={20} />;
    case 'leaf':
      return <Leaf size={20} />;
    case 'cpu':
      return <Cpu size={20} />;
  }
}

function WhyIcon({ name }: { name: 'flask' | 'trending' | 'globe' | 'settings' }) {
  switch (name) {
    case 'flask':
      return <FlaskConical size={20} />;
    case 'trending':
      return <TrendingUp size={20} />;
    case 'globe':
      return <Globe size={20} />;
    case 'settings':
      return <Settings size={20} />;
  }
}

function PackageCard({
  item,
  active,
  reduced,
  delayMs,
}: {
  item: PackageHighlight;
  active: boolean;
  reduced: boolean;
  delayMs: number;
}) {
  const val = useCountUp(item.value, active, item.decimals, reduced, 1300);
  const tilt = useTiltTransform(reduced);

  return (
    <div
      style={{
        ...tilt.style,
        borderTopColor: item.accentColor,
        transitionDelay: active ? `${delayMs}ms` : '0ms',
      }}
      onMouseMove={tilt.handleMouseMove}
      onMouseLeave={tilt.handleMouseLeave}
      className="package-card stagger-item"
    >
      <p className="package-kicker">Package Highlight</p>
      <div
        className="package-value"
        style={
          {
            '--pkg-accent': item.accentColor,
            '--pkg-accent-dark': item.darkAccentColor,
          } as CSSProperties
        }
      >
        {item.prefix}
        {val}
        {item.suffix}
      </div>
      <p className="package-label">{item.label}</p>
    </div>
  );
}

const RESEARCH_ACCENTS = ['#116A43', '#1684A7', '#E69119', '#0C3B78', '#3D8E33', '#4EA8DE'];

export function AboutSchoolContent() {
  const [aboutRef, aboutInView] = useInViewOnce<HTMLDivElement>();

  return (
    <section className="section section-canvas">
      <div ref={aboutRef} className={`container${aboutInView ? ' is-visible' : ''}`}>
        <div className="section-head reveal-block">
          <p className="eyebrow eyebrow-green">01 / Our Story</p>
          <h2 className="section-title">About the School</h2>
        </div>

        <div className="about-grid">
          <div className="about-prose-card reveal-block">
            <div className="about-prose">
              <p>
                School of Energy Science &amp; Engineering (SESE) was founded in 2013 at IIT
                Kharagpur to inspire innovation, collaboration, and awareness in the field of
                energy technologies. It brings together passionate students, researchers, and
                professionals for shaping a cleaner and energy-secure future.
              </p>
              <p>
                The School serves as a national and international hub for interdisciplinary energy
                research, technology demonstration, and academic excellence. By integrating
                research inputs from foundational engineering and science departments, SESE
                delivers comprehensive solutions spanning renewable energy generation, energy
                storage, grid integration, and clean energy conversion.
              </p>
            </div>
            <div className="about-pillars-line">
              Renewable Energy Generation · Energy Storage · Grid Integration · Clean Energy
              Conversion
            </div>
          </div>

          <div className="why-column">
            <h3 className="why-heading reveal-block">Why Hire Us</h3>
            <div className="why-grid">
              {WHY_HIRE_US.map((item, idx) => (
                <div
                  key={item.title}
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  className="why-card stagger-item"
                >
                  <div
                    className="icon-tile"
                    style={{ backgroundColor: item.iconBg }}
                    aria-hidden="true"
                  >
                    <WhyIcon name={item.iconName} />
                  </div>
                  <h4>{item.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExpertisePage() {
  const [expRef, expInView] = useInViewOnce<HTMLDivElement>();
  const [equipRef, equipInView] = useInViewOnce<HTMLDivElement>();

  return (
    <>
      <PageHeader
        crumb="Expertise"
        eyebrow="02 / Capabilities & Infrastructure"
        title="Technical Expertise & Labs"
        description="Core interdisciplinary competencies and sixteen specialized instruments supporting hands-on experimentation across four dedicated energy research facilities."
      />

      <section className="section section-canvas">
        <div className="container">
          <div ref={expRef} className={expInView ? 'is-visible' : ''}>
            <div className="section-head reveal-block">
              <p className="eyebrow eyebrow-teal">Core Competencies</p>
              <h2 className="section-title">Key Technical Expertise</h2>
            </div>

            <div className="expertise-grid">
              {TECHNICAL_EXPERTISE.map((item, idx) => (
                <article
                  key={item.title}
                  style={{ transitionDelay: `${idx * 60}ms` }}
                  className="expertise-card stagger-item"
                >
                  <div
                    className="icon-tile"
                    style={{ backgroundColor: item.iconBg }}
                    aria-hidden="true"
                  >
                    <ExpertiseIcon name={item.iconName} />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div ref={equipRef} className={`container${equipInView ? ' is-visible' : ''}`}>
          <div className="section-head reveal-block">
            <p className="eyebrow eyebrow-green">Laboratory Infrastructure</p>
            <h2 className="section-title">Research Equipment</h2>
            <p className="section-subtitle">
              Sixteen specialized instruments across four experimental facilities.
            </p>
          </div>

          <div className="equipment-grid">
            {RESEARCH_EQUIPMENT.map((group, idx) => (
              <div
                key={group.category}
                style={{
                  borderTopColor: group.accentColor,
                  transitionDelay: `${idx * 70}ms`,
                }}
                className="list-card stagger-item"
              >
                <h3>{group.category}</h3>
                <ul className="clean-list">
                  {group.items.map((equip) => (
                    <li key={equip}>{equip}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cross-link-section">
        <div className="container">
          <div className="cross-link-panel">
            <div className="cross-link-copy">
              <h3>See how these capabilities translate into courses and careers</h3>
              <p>
                Explore the MTech Renewable Energy Technologies curriculum or review placement
                statistics from recent cohorts.
              </p>
            </div>
            <div className="cross-link-row">
              <a href={getRouteHref('curriculum')} className="cross-link-btn">
                Curriculum &amp; Research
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

export function OutcomesPage({ reduced }: PageProps) {
  const [outcomesRef, outcomesInView] = useInViewOnce<HTMLDivElement>(0.08);
  const [chartsRef, chartsInView] = useInViewOnce<HTMLDivElement>(0.06);
  const [rolesRef, rolesInView] = useInViewOnce<HTMLDivElement>(0.08);

  return (
    <>
      <PageHeader
        crumb="Outcomes"
        eyebrow="03 / Batch Profile & Placements"
        title="Career Outcomes (2020–26)"
        description="Package highlights, interdisciplinary cohort composition, work experience metrics, and target roles recruited across clean energy and technology sectors."
      />

      <section className="section section-canvas">
        <div className="container">
          <div ref={outcomesRef} className={outcomesInView ? 'is-visible' : ''}>
            <div className="section-head section-head-center reveal-block">
              <p className="eyebrow eyebrow-green">Compensation Snapshot</p>
              <h2 className="section-title">Package Highlights</h2>
              <p className="section-subtitle">
                Placement outcomes across recruiting cycles from 2020 to 2026.
              </p>
            </div>

            <div className="packages-grid">
              {PACKAGE_HIGHLIGHTS.map((item, idx) => (
                <PackageCard
                  key={item.label}
                  item={item}
                  active={outcomesInView}
                  reduced={reduced}
                  delayMs={idx * 80}
                />
              ))}
            </div>
          </div>

          <div
            ref={chartsRef}
            className={`charts-grid${chartsInView ? ' is-visible' : ''}`}
          >
            <DonutChartCard
              title="Core Background"
              subtitle="Academic discipline mix · hover or click to inspect"
              data={CORE_BACKGROUND_DATA}
              reduced={reduced}
              delayMs={0}
            />
            <DonutChartCard
              title="Career Domains"
              subtitle="Industry sectors joined by graduates"
              data={CAREER_DOMAINS_DATA}
              reduced={reduced}
              delayMs={80}
            />
            <DonutChartCard
              title="Work Experience — Duration"
              subtitle="Includes internships"
              data={EXP_DURATION_DATA}
              reduced={reduced}
              delayMs={120}
            />
            <DonutChartCard
              title="Work Experience — Area"
              subtitle="Includes internships"
              data={EXP_AREA_DATA}
              reduced={reduced}
              delayMs={180}
            />
          </div>

          <div
            ref={rolesRef}
            className={`roles-panel${rolesInView ? ' is-visible' : ''}`}
          >
            <h3 className="subsection-title">Key Job Roles</h3>
            <div className="roles-grid">
              {KEY_JOB_ROLES.map((role, idx) => (
                <div
                  key={role}
                  style={{ transitionDelay: `${idx * 45}ms` }}
                  className="role-item stagger-item"
                >
                  {role}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cross-link-section is-band">
        <div className="container">
          <div className="cross-link-panel">
            <div className="cross-link-copy">
              <h3>Interested in recruiting from our next batch?</h3>
              <p>
                View organizations that have partnered with SESE or connect directly with the
                Training &amp; Placement Cell.
              </p>
            </div>
            <div className="cross-link-row">
              <a href={getRouteHref('recruiters')} className="cross-link-btn">
                Past Recruiters
                <ArrowRight size={15} />
              </a>
              <a href={getRouteHref('contact')} className="cross-link-btn is-secondary">
                Contact TNPC
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function CurriculumPage() {
  const [currRef, currInView] = useInViewOnce<HTMLDivElement>(0.08);
  const [swRef, swInView] = useInViewOnce<HTMLDivElement>(0.08);

  return (
    <>
      <PageHeader
        crumb="Curriculum"
        eyebrow="04 / Academics & Research"
        title="Curriculum, Softwares & Research"
        description="Structured coursework, computational tools, and active research themes under the MTech in Renewable Energy Technologies program."
      />

      <figure className="editorial-figure">
        <div className="editorial-frame">
          <img
            src={campusSolarImg}
            alt="Solar photovoltaic arrays integrated alongside sustainable research pavilion"
            referrerPolicy="no-referrer"
            className="editorial-img"
          />
        </div>
        <figcaption className="editorial-caption">
          Interdisciplinary training across photovoltaics, energy storage, grid integration, and
          clean energy conversion.
        </figcaption>
      </figure>

      <section className="section section-band section-spaced">
        <div className="container">
          <div ref={currRef} className={currInView ? 'is-visible' : ''}>
            <div className="section-head reveal-block">
              <p className="eyebrow eyebrow-teal">Academic Structure</p>
              <h2 className="section-title">MTech, Renewable Energy Technologies</h2>
              <p className="program-note">
                Core modules, electives, and thesis progression across four semesters.
              </p>
            </div>

            <div className="curriculum-grid">
              {CURRICULUM_SEMESTERS.map((block, idx) => (
                <div
                  key={block.semester}
                  style={{
                    borderTopColor: block.accentColor,
                    transitionDelay: `${idx * 75}ms`,
                  }}
                  className="list-card stagger-item"
                >
                  <h3>{block.semester}</h3>
                  <ul className="clean-list">
                    {block.courses.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div
            ref={swRef}
            className={`subsection-spacer${swInView ? ' is-visible' : ''}`}
          >
            <h3 className="subsection-title reveal-block">Softwares &amp; Tools</h3>
            <div className="software-grid">
              {SOFTWARE_TOOLS.map((tool, idx) => (
                <div
                  key={tool}
                  style={{ transitionDelay: `${idx * 45}ms` }}
                  className="software-card stagger-item"
                >
                  {tool}
                </div>
              ))}
            </div>

            <h3 className="subsection-title reveal-block subsection-spacer">Research Areas</h3>
            <div className="research-grid">
              {RESEARCH_AREAS.map((area, idx) => (
                <div
                  key={area}
                  style={{
                    borderTopColor: RESEARCH_ACCENTS[idx % RESEARCH_ACCENTS.length],
                    transitionDelay: `${Math.min(idx * 35, 360)}ms`,
                  }}
                  className="research-card stagger-item"
                >
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cross-link-section">
        <div className="container">
          <div className="cross-link-panel">
            <div className="cross-link-copy">
              <h3>Research extending across global and national institutions</h3>
              <p>
                Discover SESE&apos;s international university, industry, IIT, and PSU
                collaborations, or explore laboratory equipment.
              </p>
            </div>
            <div className="cross-link-row">
              <a href={getRouteHref('collaborations')} className="cross-link-btn">
                Global Footprint
                <ArrowRight size={15} />
              </a>
              <a href={getRouteHref('expertise')} className="cross-link-btn is-secondary">
                Expertise &amp; Labs
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
