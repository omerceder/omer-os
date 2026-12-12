import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { CASE_STUDY_SLUGS } from './caseStudySlugs';
import { RouterContext, type RouterValue } from './context';
import {
  canGoBack,
  canGoForward,
  entryState,
  FIRST_POSITION,
  moveToIndex,
  pushPosition,
  readEntryIndex,
  type HistoryPosition,
} from './historyPosition';
import { matchRoute } from './routes';

/**
 * Where in the site's history the visitor landed. After a reload the forward entries are
 * unknown, so Forward stays off until the visitor goes back.
 */
function startingPosition(): HistoryPosition {
  const index = readEntryIndex(window.history.state);
  return index === null ? FIRST_POSITION : { index, length: index + 1 };
}

export interface RouterProviderProps {
  children: ReactNode;
}

/**
 * A tiny History-API router: three kinds of route don't need a library. The build writes a
 * page for each real address, and any other address gets 404.html, which boots the same app.
 */
export function RouterProvider({ children }: RouterProviderProps): ReactElement {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [position, setPosition] = useState(startingPosition);
  // The callbacks stay stable for memoised consumers, so they read the position from a ref
  // that changes together with the state.
  const positionRef = useRef(position);
  const updatePosition = useCallback((next: HistoryPosition) => {
    positionRef.current = next;
    setPosition(next);
  }, []);

  // Tags the entry the visitor landed on, so Back knows where the site's history starts.
  useEffect(() => {
    if (readEntryIndex(window.history.state) === null) {
      window.history.replaceState(entryState(0), '');
    }
  }, []);

  useEffect(() => {
    function handlePopState(event: PopStateEvent): void {
      setPathname(window.location.pathname);
      updatePosition(moveToIndex(positionRef.current, readEntryIndex(event.state) ?? 0));
    }
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [updatePosition]);

  const navigate = useCallback<RouterValue['navigate']>(
    (path, options) => {
      const current = positionRef.current;
      // The blue screen replaces the page it came from, so Back skips it instead of landing on it.
      const isNotFound = matchRoute(path, CASE_STUDY_SLUGS).name === 'notFound';
      if (path !== window.location.pathname) {
        if (options?.replace || isNotFound) {
          window.history.replaceState(entryState(current.index), '', path);
        } else {
          const next = pushPosition(current);
          window.history.pushState(entryState(next.index), '', path);
          updatePosition(next);
        }
      }
      setPathname(path);
    },
    [updatePosition],
  );

  const goBack = useCallback(() => {
    if (canGoBack(positionRef.current)) window.history.back();
  }, []);
  const goForward = useCallback(() => {
    if (canGoForward(positionRef.current)) window.history.forward();
  }, []);

  const route = useMemo(() => matchRoute(pathname, CASE_STUDY_SLUGS), [pathname]);
  const value = useMemo<RouterValue>(
    () => ({
      route,
      navigate,
      canGoBack: canGoBack(position),
      canGoForward: canGoForward(position),
      goBack,
      goForward,
    }),
    [route, navigate, position, goBack, goForward],
  );
  return <RouterContext value={value}>{children}</RouterContext>;
}
