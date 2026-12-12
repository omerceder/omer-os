import { useEffect, useRef, type ReactElement } from 'react';
import { osBrand, osName } from '@/content/content';
import { useAnyKey } from '@/hooks/useAnyKey';
import { OsLogo } from '@/ui';
import { ScreenSkipButton } from './ScreenSkipButton';
import { createStars } from './stars';

const STARS = createStars(80);
/** Ignore the jitter of a hand resting on the mouse. */
const WAKE_DISTANCE_PX = 8;

export interface ScreensaverProps {
  onWake: () => void;
}

/** Starfield with a bouncing logo. Moving the mouse, a click or a key wakes it. */
export function Screensaver({ onWake }: ScreensaverProps): ReactElement {
  useAnyKey(onWake);
  const firstPointerRef = useRef<{ x: number; y: number } | null>(null);
  const onWakeRef = useRef(onWake);

  useEffect(() => {
    onWakeRef.current = onWake;
  }, [onWake]);

  useEffect(() => {
    function handlePointerMove(event: PointerEvent): void {
      const first = firstPointerRef.current;
      if (!first) {
        firstPointerRef.current = { x: event.clientX, y: event.clientY };
        return;
      }
      if (Math.hypot(event.clientX - first.x, event.clientY - first.y) > WAKE_DISTANCE_PX) {
        onWakeRef.current();
      }
    }
    window.addEventListener('pointermove', handlePointerMove);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <main className="fixed inset-0 z-(--z-screensaver) overflow-hidden bg-black font-ui">
      <h1 className="sr-only">{osName} screen saver</h1>
      {STARS.map((star, index) => (
        <div
          // Stars are generated once, in a fixed order, and never change.
          key={index}
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 size-0"
          style={{ transform: `rotate(${String(star.angle)}deg)` }}
        >
          <span
            className="absolute top-0 left-0 animate-warp"
            style={{
              width: star.size,
              height: star.size,
              background: star.color,
              animationDuration: `${String(star.durationS)}s`,
              animationDelay: `${String(star.delayS)}s`,
            }}
          />
        </div>
      ))}
      <div aria-hidden="true" className="absolute top-0 left-120 h-dvh w-330 animate-bounce-logo">
        <div className="absolute top-80 left-0 flex animate-float-logo items-center gap-16">
          <OsLogo size={72} />
          <span className="font-pixel text-[48px] leading-none font-bold whitespace-nowrap text-gold">
            {osBrand.owner} {osBrand.product}
          </span>
        </div>
      </div>
      <p className="absolute inset-x-0 bottom-20 m-0 text-center font-terminal text-22 text-screensaver-hint">
        Move the mouse or click to wake up
      </p>
      <ScreenSkipButton label="Wake up and return to the desktop" onSkip={onWake} />
    </main>
  );
}
