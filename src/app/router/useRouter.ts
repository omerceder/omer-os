import { use } from 'react';
import { RouterContext, type RouterValue } from './context';

/** The current route, `navigate`, and Back/Forward within the site's own history. */
export function useRouter(): RouterValue {
  const router = use(RouterContext);
  if (!router) throw new Error('useRouter must be used inside <RouterProvider>');
  return router;
}
