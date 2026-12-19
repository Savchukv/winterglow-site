// Shared by the build (baked-in fallback) and the browser (live counter).
// Counts .dmg assets of published stable releases; drafts, prereleases and
// test releases are skipped. Sparkle updates download the same asset.

export interface Asset { name: string; download_count: number }
export interface Release { tag_name: string; name: string | null; draft: boolean; prerelease: boolean; assets: Asset[] }

const STABLE_TAG = /^v?\d+(\.\d+){0,3}$/;
const TEST_NAME = /\b(test|testing|beta|alpha|rc|preview|nightly|draft)\b/i;
const MAX_PAGES = 10;

export function isStableRelease(r: Release): boolean {
  return !r.draft && !r.prerelease && STABLE_TAG.test(r.tag_name) && !TEST_NAME.test(`${r.tag_name} ${r.name ?? ''}`);
}

export function sumDownloads(releases: Release[]): number {
  return releases
    .filter(isStableRelease)
    .flatMap((r) => r.assets)
    .filter((a) => a.name.toLowerCase().endsWith('.dmg'))
    .reduce((sum, a) => sum + a.download_count, 0);
}

function nextLink(header: string | null): string | null {
  const match = header?.match(/<([^>]+)>;\s*rel="next"/);
  return match ? match[1] : null;
}

/** Fetches every page of releases and returns the DMG download total. Throws on any non-OK response. */
export async function fetchDownloadTotal(api: string, init: RequestInit = {}): Promise<number> {
  const all: Release[] = [];
  let url: string | null = `${api}?per_page=100`;
  for (let page = 0; url && page < MAX_PAGES; page++) {
    const res: Response = await fetch(url, { ...init, headers: { Accept: 'application/vnd.github+json', ...init.headers } });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    all.push(...((await res.json()) as Release[]));
    url = nextLink(res.headers.get('Link'));
  }
  return sumDownloads(all);
}
