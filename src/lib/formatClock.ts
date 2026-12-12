/** Taskbar clock text, e.g. `6:14 AM`. */
export function formatClock(date: Date): string {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const period = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;
  return `${String(hours12)}:${String(minutes).padStart(2, '0')} ${period}`;
}

/** Milliseconds until the next whole minute, so the clock ticks exactly when the minute changes. */
export function msUntilNextMinute(date: Date): number {
  return 60_000 - (date.getSeconds() * 1000 + date.getMilliseconds());
}
