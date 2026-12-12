const LOCAL_HOSTS: ReadonlySet<string> = new Set(['localhost', '127.0.0.1', '[::1]']);

/**
 * Vercel Web Analytics only on the deployed site: the dev server and the local preview the
 * tests run against have no `/_vercel/insights/` endpoint, so loading it there would only
 * log errors and count test runs as visits.
 */
export function shouldLoadAnalytics(hostname: string, isProduction: boolean): boolean {
  return isProduction && !LOCAL_HOSTS.has(hostname);
}
