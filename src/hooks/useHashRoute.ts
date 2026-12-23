import { useCallback, useEffect, useState } from 'react';

export type PageRoute =
  | 'home'
  | 'about'
  | 'expertise'
  | 'outcomes'
  | 'curriculum'
  | 'collaborations'
  | 'recruiters'
  | 'contact';

const ROUTE_TO_HASH: Record<PageRoute, string> = {
  home: '#/',
  about: '#/about',
  expertise: '#/expertise',
  outcomes: '#/outcomes',
  curriculum: '#/curriculum',
  collaborations: '#/collaborations',
  recruiters: '#/recruiters',
  contact: '#/contact',
};

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'TNPC SESE | IIT Kharagpur',
  about: 'About Us | TNPC SESE — IIT Kharagpur',
  expertise: 'Expertise & Labs | TNPC SESE — IIT Kharagpur',
  outcomes: 'Career Outcomes | TNPC SESE — IIT Kharagpur',
  curriculum: 'Curriculum & Research | TNPC SESE — IIT Kharagpur',
  collaborations: 'Collaborations | TNPC SESE — IIT Kharagpur',
  recruiters: 'Past Recruiters | TNPC SESE — IIT Kharagpur',
  contact: 'Contact Us | TNPC SESE — IIT Kharagpur',
};

function parseHashRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase().trim();
  switch (cleaned) {
    case 'about':
    case 'leadership':
      return 'about';
    case 'expertise':
      return 'expertise';
    case 'outcomes':
      return 'outcomes';
    case 'curriculum':
      return 'curriculum';
    case 'collaborations':
    case 'footprint':
      return 'collaborations';
    case 'recruiters':
      return 'recruiters';
    case 'contact':
      return 'contact';
    default:
      return 'home';
  }
}

export function getRouteHref(route: PageRoute): string {
  return ROUTE_TO_HASH[route];
}

export function useHashRoute(): [PageRoute, (route: PageRoute) => void] {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute(window.location.hash));

  useEffect(() => {
    const syncFromHash = () => {
      const next = parseHashRoute(window.location.hash);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  const navigate = useCallback((target: PageRoute) => {
    const targetHash = ROUTE_TO_HASH[target];
    if (window.location.hash === targetHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = targetHash;
  }, []);

  return [route, navigate];
}
