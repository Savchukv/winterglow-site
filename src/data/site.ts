// Release facts verified against WinterGlow.app/Contents/Info.plist inside the DMG
// and public/appcast.xml. Update them together when shipping a new version.
export const release = {
  /** Set to false to show the "Coming soon for macOS" state instead of the download button. */
  available: true,
  version: '1.0',
  build: '1',
  tag: 'v1.0',
  minimumMacOS: '26',
  architecture: 'Apple silicon',
  dmgBytes: 3154688,
  bundleId: 'com.vasiliysavchuk.WinterGlow',
  date: '2026-12-19',
} as const;

export const repo = 'Savchukv/winterglow-site';

export const urls = {
  site: 'https://winterglow.app',
  repo: `https://github.com/${repo}`,
  releases: `https://github.com/${repo}/releases`,
  download: `https://github.com/${repo}/releases/latest/download/WinterGlow.dmg`,
  versionedDownload: `https://github.com/${repo}/releases/download/${release.tag}/WinterGlow.dmg`,
  releasesApi: `https://api.github.com/repos/${repo}/releases`,
  appcast: 'https://winterglow.app/appcast.xml',
  support: 'https://pay.cloudtips.ru/p/42635471',
} as const;

export type Lang = 'ru' | 'en';
export type PageKey = 'home' | 'install';

export const paths: Record<PageKey, Record<Lang, string>> = {
  home: { ru: '/', en: '/en/' },
  install: { ru: '/install/', en: '/en/install/' },
};
