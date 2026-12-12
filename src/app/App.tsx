import { Analytics } from '@vercel/analytics/react';
import { useEffect, type ReactElement } from 'react';
import { shouldLoadAnalytics } from '@/lib/analytics';
import { Boot } from '@/screens/Boot';
import { Bsod } from '@/screens/Bsod';
import { Splash } from '@/screens/Splash';
import { DesktopSession } from './DesktopSession';
import { documentTitleFor } from './router/documentTitle';
import { RouterProvider } from './router/RouterProvider';
import { useRouter } from './router/useRouter';
import { useBootSequence } from './session/useBootSequence';

function Screens(): ReactElement {
  const { route, navigate } = useRouter();
  const { phase, sessionNumber, advance, restart } = useBootSequence();

  useEffect(() => {
    document.title = documentTitleFor(route);
  }, [route]);

  if (route.name === 'notFound') {
    return (
      <Bsod
        onContinue={() => {
          navigate('/');
        }}
      />
    );
  }
  if (phase === 'boot') return <Boot onDone={advance} />;
  if (phase === 'splash') return <Splash onDone={advance} />;
  return <DesktopSession key={sessionNumber} onShutDown={restart} />;
}

const isAnalyticsOn = shouldLoadAnalytics(window.location.hostname, import.meta.env.PROD);

/** App shell: routing, then boot → splash → desktop, with the BSOD for unknown addresses. */
export function App(): ReactElement {
  return (
    <RouterProvider>
      <Screens />
      {/* Page views only, no cookies; it follows the router's history changes by itself. */}
      {isAnalyticsOn && <Analytics />}
    </RouterProvider>
  );
}
