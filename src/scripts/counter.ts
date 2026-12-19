// Total WinterGlow downloads from the public GitHub REST API (no token).
// Anonymous requests are limited to 60/hour per IP, so the script:
// - shows the newest known value right away: the localStorage cache or the
//   total baked into the HTML at build time;
// - checks /rate_limit first (it doesn't count against the limit) and skips the
//   releases request when the quota can't cover it, so the browser never logs a 403;
// - remembers the reset time and doesn't ask again before it;
// - after a click on a download button, refetches on the next visit even if the
//   cache is still fresh (GitHub itself updates download_count with a delay).

import { fetchDownloadTotal } from '../lib/downloads';

interface Cached { total: number; at: number; retryAt?: number; stale?: boolean }

const CACHE_KEY = 'wg-downloads';
const FRESH_MS = 5 * 60 * 1000;
const RATE_LIMIT_URL = 'https://api.github.com/rate_limit';

function readCache(): Cached | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    const data = raw ? (JSON.parse(raw) as Cached) : null;
    return data && Number.isFinite(data.total) && Number.isFinite(data.at) ? data : null;
  } catch {
    return null;
  }
}

function writeCache(data: Cached) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable */
  }
}

/** Returns the reset time (ms) when the anonymous quota can't cover `needed` requests, otherwise null. */
async function quotaBlockedUntil(needed: number): Promise<number | null> {
  const res = await fetch(RATE_LIMIT_URL, { headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) return Date.now() + FRESH_MS;
  const core = ((await res.json()) as { resources?: { core?: { remaining: number; reset: number } } }).resources?.core;
  if (!core) return Date.now() + FRESH_MS;
  return core.remaining >= needed ? null : core.reset * 1000;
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

async function init() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-download-count]')];
  if (!els.length) return;
  const api = els[0].dataset.api!;
  const showAll = (total: number) => els.forEach((el) => render(el, total, true));

  const cached = readCache();
  const baked = Number(els[0].dataset.fallback);
  const bakedAt = Date.parse(els[0].dataset.fallbackAt ?? '');
  const bakedKnown = Number.isFinite(baked) && baked > 0 && Number.isFinite(bakedAt);
  const known = cached && (!bakedKnown || cached.at >= bakedAt) ? cached : bakedKnown ? { total: baked, at: bakedAt } : null;
  if (known) showAll(known.total);

  const now = Date.now();
  if (cached && !cached.stale && now - cached.at < FRESH_MS) return;
  if (cached?.retryAt && now < cached.retryAt) return;

  try {
    // One releases page covers up to 100 releases; ask for headroom of 2.
    const blockedUntil = await quotaBlockedUntil(2);
    if (blockedUntil) {
      if (known) writeCache({ total: known.total, at: known.at, retryAt: blockedUntil, stale: cached?.stale });
      return;
    }
    const total = await fetchDownloadTotal(api);
    writeCache({ total, at: Date.now() });
    showAll(total);
  } catch {
    /* network or API failure: keep the cached or baked value, or stay hidden */
  }
}

function markStale() {
  const cached = readCache();
  if (cached) writeCache({ ...cached, stale: true });
}

document.addEventListener('click', (e) => {
  if ((e.target as Element | null)?.closest?.('[data-download]')) markStale();
});

const start = () => ('requestIdleCallback' in window ? requestIdleCallback(() => void init(), { timeout: 2000 }) : setTimeout(init, 200));
if (document.readyState === 'complete') start();
else window.addEventListener('load', start, { once: true });
