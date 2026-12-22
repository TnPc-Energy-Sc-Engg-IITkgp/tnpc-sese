import { useMemo, useState } from 'react';
import type { ChartDatum } from '../data/seseData';
import { useInViewOnce } from '../hooks/useMotion';

interface DonutChartCardProps {
  title: string;
  subtitle: string;
  data: ChartDatum[];
  reduced: boolean;
  delayMs?: number;
}

export function DonutChartCard({
  title,
  subtitle,
  data,
  reduced,
  delayMs = 0,
}: DonutChartCardProps) {
  const [hostRef, inView] = useInViewOnce<HTMLDivElement>(0.18);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const total = useMemo(() => data.reduce((sum, item) => sum + item.value, 0), [data]);
  const topIndex = useMemo(() => {
    let best = 0;
    for (let i = 1; i < data.length; i++) {
      if (data[i].value > data[best].value) best = i;
    }
    return best;
  }, [data]);

  const segments = useMemo(() => {
    let cumulative = 0;
    return data.map((item) => {
      const pct = (item.value / total) * 100;
      const offset = 25 - cumulative;
      cumulative += pct;
      return { ...item, pct, offset };
    });
  }, [data, total]);

  const displayed = activeIndex === null ? data[topIndex] : data[activeIndex];
  const shouldDraw = reduced || inView;

  return (
    <div
      ref={hostRef}
      style={{ transitionDelay: `${delayMs}ms` }}
      className="chart-card stagger-item"
    >
      <div className="chart-head">
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>

      <div className="chart-body">
        <div className="donut-wrap">
          <svg viewBox="0 0 42 42" className="donut-svg" role="img" aria-label={title}>
            <circle cx="21" cy="21" r="15.9154943" className="donut-track" />
            {segments.map((seg, idx) => {
              const isActive = activeIndex === idx;
              const isDim = activeIndex !== null && !isActive;
              return (
                <circle
                  key={seg.label}
                  cx="21"
                  cy="21"
                  r="15.9154943"
                  className={`donut-seg${isActive ? ' is-active' : ''}${isDim ? ' is-dim' : ''}`}
                  stroke={seg.color}
                  strokeDasharray={shouldDraw ? `${seg.pct} ${100 - seg.pct}` : '0 100'}
                  strokeDashoffset={seg.offset}
                  style={{
                    transitionDelay: shouldDraw && activeIndex === null ? `${idx * 90}ms` : '0ms',
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                />
              );
            })}
          </svg>

          <div className="donut-center">
            <span className="donut-center-value">{displayed.value}%</span>
            <span className="donut-center-label">{displayed.label}</span>
          </div>
        </div>

        <ul className="legend-list">
          {data.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <li key={item.label}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(idx)}
                  onBlur={() => setActiveIndex(null)}
                  onClick={() => setActiveIndex((prev) => (prev === idx ? null : idx))}
                  className={`legend-btn${isActive ? ' is-active' : ''}`}
                >
                  <span className="legend-left">
                    <span
                      className="legend-swatch"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span className="legend-label">{item.label}</span>
                  </span>
                  <span className="legend-value">{item.value}%</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
