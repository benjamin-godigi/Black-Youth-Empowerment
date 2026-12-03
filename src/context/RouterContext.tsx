import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  navigate: () => {},
});

function parseDestination(to: string): { pathname: string; search: string } {
  if (!to) return { pathname: '/', search: '' };
  const qIndex = to.indexOf('?');
  const rawPath = qIndex >= 0 ? to.slice(0, qIndex) : to;
  const search = qIndex >= 0 ? to.slice(qIndex) : '';
  const trimmed = rawPath.replace(/\/+$/, '');
  return { pathname: trimmed === '' ? '/' : trimmed, search };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState<{ pathname: string; search: string }>(() =>
    typeof window !== 'undefined'
      ? parseDestination(window.location.pathname + window.location.search)
      : { pathname: '/', search: '' }
  );

  useEffect(() => {
    const onPopState = () => {
      setLocationState(parseDestination(window.location.pathname + window.location.search));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const next = parseDestination(to);
    const fullTarget = next.pathname + next.search;
    if (typeof window !== 'undefined') {
      if (window.location.pathname + window.location.search !== fullTarget) {
        window.history.pushState({}, '', fullTarget);
      }
      setLocationState(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <RouterContext.Provider
      value={{ pathname: locationState.pathname, search: locationState.search, navigate }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({
  to,
  children,
  className = '',
  onClick,
  ariaCurrent,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  ariaCurrent?: 'page' | undefined;
}) {
  const { pathname, navigate } = useRouter();
  const isCurrent = parseDestination(to).pathname === pathname;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onClick?.();
    navigate(to);
  };

  return (
    <a
      href={to}
      onClick={handleClick}
      className={className}
      aria-current={ariaCurrent ?? (isCurrent ? 'page' : undefined)}
    >
      {children}
    </a>
  );
}
