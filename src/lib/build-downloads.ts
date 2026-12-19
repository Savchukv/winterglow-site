// Download total fetched once per build and baked into the HTML as a fallback
// for visitors whose IP has exhausted GitHub's anonymous rate limit.
// In CI the workflow passes the repository's automatic GITHUB_TOKEN for this
// server-side request only; the browser never receives a token.
import { urls } from '../data/site';
import { fetchDownloadTotal } from './downloads';

export interface BuildDownloads { total: number; at: string }

let cached: Promise<BuildDownloads | null> | undefined;

export function getBuildDownloads(): Promise<BuildDownloads | null> {
  cached ??= (async () => {
    const token = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.GITHUB_TOKEN;
    try {
      const total = await fetchDownloadTotal(urls.releasesApi, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        signal: AbortSignal.timeout(10_000),
      });
      return { total, at: new Date().toISOString() };
    } catch (error) {
      console.warn(`[downloads] build-time fallback unavailable: ${(error as Error).message}`);
      return null;
    }
  })();
  return cached;
}
