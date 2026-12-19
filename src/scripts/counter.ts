// Total WinterGlow downloads from the public GitHub REST API (no token).
// Counts .dmg assets of published stable releases; drafts, prereleases and
// test releases are skipped. Sparkle updates download the same asset, so they
// are included. The last successful total is cached to respect the
// 60 requests/hour anonymous rate limit and to survive API outages.

interface Asset { name: string; download_count: number }
interface Release { tag_name: string; name: string | null; draft: boolean; prerelease: boolean; assets: Asset[] }
interface Cached { total: number; at: number }

const CACHE_KEY = 'wg-downloads';
const FRESH_MS = 15 * 60 * 1000;
const MAX_PAGES = 10;
const STABLE_TAG = /^v?\d+(\.\d+){0,3}$/;
const TEST_NAME = /\b(test|testing|beta|alpha|rc|preview|nightly|draft)\b/i;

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

async function fetchTotal(api: string): Promise<number> {
  const all: Release[] = [];
  let url: string | null = `${api}?per_page=100`;
  for (let page = 0; url && page < MAX_PAGES; page++) {
    const res: Response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    all.push(...((await res.json()) as Release[]));
    url = nextLink(res.headers.get('Link'));
  }
  return sumDownloads(all);
}

function readCache(): Cached | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    const data = raw ? (JSON.parse(raw) as Cached) : null;
    return data && Number.isFinite(data.total) && Number.isFinite(data.at) ? data : null;
  } catch {
    return null;
  }
}

function writeCache(total: number) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ total, at: Date.now() } satisfies Cached));
  } catch {
    /* storage unavailable */
  }
}

function render(el: HTMLElement, total: number, animate: boolean) {
  const inner = el.querySelector<HTMLElement>('.cta__count-inner');
  const valueEl = el.querySelector<HTMLElement>('[data-count-value]');
  const labelEl = el.querySelector<HTMLElement>('[data-count-label]');
  if (!inner || !valueEl || !labelEl) return;
  if (total <= 0) {
    inner.hidden = true;
    return;
  }

  const locale = el.dataset.locale === 'en' ? 'en-US' : 'ru-RU';
  const forms = JSON.parse(el.dataset.forms ?? '{}') as Record<string, string>;
  const fmt = new Intl.NumberFormat(locale);
  const label = forms[new Intl.PluralRules(locale).select(total)] ?? forms.other ?? '';
  const previous = Number(el.dataset.shown ?? 0);
  el.dataset.shown = String(total);
  labelEl.textContent = label;
  inner.hidden = false;
  requestAnimationFrame(() => inner.classList.add('is-in'));

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!animate || reduce || previous === total) {
    valueEl.textContent = fmt.format(total);
    return;
  }
  const start = performance.now();
  const from = previous;
  const duration = 900;
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    valueEl.textContent = fmt.format(Math.round(from + (total - from) * eased));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function init() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-download-count]')];
  if (!els.length) return;
  const api = els[0].dataset.api!;
  const cached = readCache();
  if (cached) els.forEach((el) => render(el, cached.total, true));
  if (cached && Date.now() - cached.at < FRESH_MS) return;

  fetchTotal(api)
    .then((total) => {
      writeCache(total);
      els.forEach((el) => render(el, total, true));
    })
    .catch(() => {
      /* keep the cached value if there is one; otherwise the counter stays hidden */
    });
}

const start = () => ('requestIdleCallback' in window ? requestIdleCallback(init, { timeout: 2000 }) : setTimeout(init, 200));
if (document.readyState === 'complete') start();
else window.addEventListener('load', start, { once: true });
