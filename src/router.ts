import { useEffect, useState } from 'react';

export type Route = { page: 'home' } | { page: 'work'; projectId?: string };

function parse(hash: string): Route {
  const match = hash.match(/^#\/work(?:\/([\w-]+))?\/?$/);
  if (match) return { page: 'work', projectId: match[1] };
  return { page: 'home' };
}

/** Navigate to a hash route, e.g. go('work') or go('work/alpha-sox'). */
export function go(path: string) {
  window.location.hash = path.startsWith('#') ? path : `#/${path}`;
}

export function useRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
