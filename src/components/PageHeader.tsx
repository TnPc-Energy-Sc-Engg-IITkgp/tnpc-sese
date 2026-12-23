import { ChevronRight } from 'lucide-react';
import { getRouteHref } from '../hooks/useHashRoute';

interface PageHeaderProps {
  crumb: string;
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ crumb, eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="page-header">
      <div aria-hidden="true" className="page-header-glow" />
      <div className="container page-header-inner">
        <nav aria-label="Breadcrumb" className="breadcrumb hero-enter" style={{ animationDelay: '30ms' }}>
          <a href={getRouteHref('home')}>TNPC SESE</a>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{crumb}</span>
        </nav>

        <p className="page-header-eyebrow hero-enter" style={{ animationDelay: '90ms' }}>
          {eyebrow}
        </p>
        <h1 className="page-header-title hero-enter" style={{ animationDelay: '150ms' }}>
          {title}
        </h1>
        <p className="page-header-desc hero-enter" style={{ animationDelay: '220ms' }}>
          {description}
        </p>
      </div>
    </section>
  );
}
