import { release } from '../data/site';
import type { Lang } from '../data/site';

const ru = {
  htmlLang: 'ru',
  ogLocale: 'ru_RU',
  skip: 'Перейти к содержимому',
  nav: {
    label: 'Основное меню',
    features: 'Возможности',
    settings: 'Настройки',
    install: 'Инструкция по установке',
    download: 'Скачать',
    menu: 'Меню',
    home: 'WinterGlow — на главную',
    support: { label: 'Поддержать проект', newTab: '(откроется в новой вкладке)' } as { label: string; newTab: string } | null,
  },
  lang: { label: 'Язык сайта', ru: 'Русский', en: 'English' },
  theme: { label: 'Тёмная тема', light: 'Светлая', dark: 'Тёмная' },
  meta: {
    homeTitle: 'WinterGlow — новогодние гирлянды и снег на экране Mac',
    homeDescription: `WinterGlow для macOS: тёплые гирлянды у строки меню и вокруг Dock и падающий снег на рабочем столе. Версия ${release.version}, macOS ${release.minimumMacOS} и новее.`,
    installTitle: 'Инструкция по установке WinterGlow для macOS',
    installDescription: 'Как установить WinterGlow и открыть его в первый раз без сертификата Apple Developer ID: пошаговая инструкция для macOS 26 и новее.',
  },
  cta: {
    download: 'Скачать для macOS',
    soon: 'Скоро для macOS',
    soonNote: 'Первый стабильный релиз готовится к выходу',
    meta: `Версия ${release.version} · macOS ${release.minimumMacOS}+ · Apple silicon`,
    guide: 'Инструкция по установке',
    countLabel: (n: number): string => {
      const rule = new Intl.PluralRules('ru').select(n);
      return rule === 'one' ? 'скачивание' : rule === 'few' ? 'скачивания' : 'скачиваний';
    },
  },
  hero: {
    eyebrow: 'Приложение для macOS',
    title: 'Новогодние гирлянды и снег на экране Mac',
    lead: 'WinterGlow развешивает тёплые гирлянды у строки меню и вокруг Dock и запускает мягкий снегопад поверх рабочего стола. Всё управляется из строки меню.',
    imageAlt: 'Рабочий стол Mac с WinterGlow: гирлянда вдоль строки меню, гирлянда у Dock и падающий снег над заснеженным домиком',
  },
  features: {
    title: 'Праздник на всём экране',
    lead: 'Гирлянды светятся там, где вы их видите весь день, а снег идёт поверх обоев и не мешает работе.',
    menubar: {
      title: 'Гирлянда у строки меню',
      text: 'Разноцветные лампочки тянутся вдоль верхнего края экрана и мерцают или бегут волной.',
      alt: 'Крупный план: гирлянда из красных, зелёных и жёлтых лампочек вдоль верхнего края экрана Mac',
    },
    dock: {
      title: 'Гирлянда вокруг Dock',
      text: 'Гирлянда точно повторяет размер и положение Dock — лампочки висят прямо над значками приложений.',
      alt: 'Крупный план Dock в macOS, над значками приложений висит гирлянда из цветных лампочек',
    },
    snow: {
      title: 'Снег поверх рабочего стола',
      text: 'Снежинки падают над обоями и окнами. Над полноэкранными приложениями эффекты можно скрывать.',
      alt: 'Снег падает на фоне заснеженных елей на рабочем столе Mac',
    },
  },
  video: {
    title: 'Посмотрите в движении',
    lead: 'Восемь секунд зимы: снегопад и мерцающие гирлянды на настоящем рабочем столе.',
    play: 'Смотреть видео: снег и гирлянды WinterGlow',
    duration: '0:07',
    unsupported: 'Ваш браузер не поддерживает встроенное видео.',
  },
  settings: {
    title: 'Настройте зиму под себя',
    lead: 'В настройках четыре раздела: «Основные», «Снег», «Гирлянды» и «Производительность».',
    garlands: {
      title: 'Гирлянды',
      alt: 'Окно настроек WinterGlow, раздел «Гирлянды»: расположение вверху экрана и вокруг Dock, тема, размер лампочек, интервал, провисание провода, яркость, режим анимации и скорость',
      caption: 'Раздел «Гирлянды»',
      items: [
        'Расположение: вверху экрана и вокруг Dock',
        'Тема, размер лампочек, интервал и провисание провода',
        'Яркость гирлянды',
        'Анимация: без анимации, мерцание или волна — с регулировкой скорости',
      ],
    },
    general: {
      title: 'Основные',
      alt: 'Окно настроек WinterGlow, раздел «Основные»: язык, открытие при входе, переключатели снега и гирлянд, скрытие эффектов над полноэкранными приложениями, версия 1.0 (1) и проверка обновлений',
      caption: 'Раздел «Основные»',
      items: [
        'Язык приложения и запуск при входе в систему',
        'Отдельные переключатели снега, гирлянды сверху и гирлянды у Dock',
        'Скрытие эффектов над полноэкранными приложениями',
        'Автоматическая проверка обновлений и сброс настроек',
      ],
    },
  },
  menubarApp: {
    title: 'Живёт в строке меню',
    text: 'После запуска в строке меню появляется значок снежинки ❄. Нажмите на него, чтобы включить снег и гирлянды или открыть настройки. В Dock приложение не появляется — так задумано.',
  },
  updates: {
    title: 'Обновления приходят сами',
    text: 'WinterGlow проверяет новые версии через Sparkle и предлагает установить их из приложения.',
  },
  download: {
    title: 'Скачайте WinterGlow',
    lead: 'Бесплатная загрузка с GitHub. Перед первым запуском загляните в инструкцию: приложение пока не подписано сертификатом Apple Developer ID, поэтому macOS один раз попросит подтвердить запуск.',
    specs: [
      ['Версия', `${release.version} (${release.build})`],
      ['Система', `macOS ${release.minimumMacOS} и новее`],
      ['Процессор', 'Apple silicon (M1 и новее)'],
      ['Размер', '3,2 МБ'],
    ] as [string, string][],
  },
  footer: {
    rights: 'WinterGlow',
    source: 'Исходный код сайта',
    releases: 'Все версии',
    install: 'Инструкция по установке',
  },
  install: {
    breadcrumbHome: 'Главная',
    eyebrow: 'Инструкция',
    stepLabel: 'Шаг',
    downloadTitle: 'Ещё не скачали?',
    downloadText: 'Скачайте WinterGlow.dmg и вернитесь к шагу 1.',
    back: 'На главную',
  },
};

export type Strings = typeof ru;

const en: Strings = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  skip: 'Skip to content',
  nav: {
    label: 'Main menu',
    features: 'Features',
    settings: 'Settings',
    install: 'Installation Guide',
    download: 'Download',
    menu: 'Menu',
    home: 'WinterGlow home',
    support: null,
  },
  lang: { label: 'Site language', ru: 'Русский', en: 'English' },
  theme: { label: 'Dark theme', light: 'Light', dark: 'Dark' },
  meta: {
    homeTitle: 'WinterGlow — holiday lights and snow for your Mac',
    homeDescription: `WinterGlow for macOS hangs warm string lights along the menu bar and around the Dock and lets snow fall across your desktop. Version ${release.version}, macOS ${release.minimumMacOS} or later.`,
    installTitle: 'How to install WinterGlow on macOS',
    installDescription: 'Install WinterGlow and open it for the first time without an Apple Developer ID certificate: a step-by-step guide for macOS 26 or later.',
  },
  cta: {
    download: 'Download for macOS',
    soon: 'Coming soon for macOS',
    soonNote: 'The first stable release is on its way',
    meta: `Version ${release.version} · macOS ${release.minimumMacOS}+ · Apple silicon`,
    guide: 'Installation Guide',
    countLabel: (n: number) => (n === 1 ? 'download' : 'downloads'),
  },
  hero: {
    eyebrow: 'An app for macOS',
    title: 'Holiday lights and snow on your Mac screen',
    lead: 'WinterGlow strings warm lights along the menu bar and around the Dock, and lets soft snow fall over your desktop. You control it all from the menu bar.',
    imageAlt: 'A Mac desktop with WinterGlow: string lights along the menu bar and above the Dock, with snow falling over a snowy cabin',
  },
  features: {
    title: 'The holidays, all over your screen',
    lead: 'The lights glow where you look all day, and the snow falls over your wallpaper without getting in the way.',
    menubar: {
      title: 'Lights along the menu bar',
      text: 'Colorful bulbs run along the top edge of the screen and twinkle or ripple in a wave.',
      alt: 'Close-up of red, green and yellow string lights along the top edge of a Mac screen',
    },
    dock: {
      title: 'Lights around the Dock',
      text: 'The string follows the exact size and position of your Dock, with bulbs hanging right above the app icons.',
      alt: 'Close-up of the macOS Dock with colorful string lights hanging above the app icons',
    },
    snow: {
      title: 'Snow over your desktop',
      text: 'Snowflakes drift over your wallpaper and windows. You can hide the effects over full-screen apps.',
      alt: 'Snow falling in front of snow-covered fir trees on a Mac desktop',
    },
  },
  video: {
    title: 'See it in motion',
    lead: 'A few seconds of winter: falling snow and twinkling lights on a real desktop.',
    play: 'Play video: WinterGlow snow and lights',
    duration: '0:07',
    unsupported: 'Your browser does not support embedded video.',
  },
  settings: {
    title: 'Make winter your own',
    lead: 'Settings has four sections: General, Snow, Lights and Performance.',
    garlands: {
      title: 'Lights',
      alt: 'WinterGlow Settings, Lights section: position at the top of the screen and around the Dock, theme, bulb size, spacing, wire sag, brightness, animation mode and speed',
      caption: 'Lights section',
      items: [
        'Position: along the top of the screen and around the Dock',
        'Theme, bulb size, spacing and wire sag',
        'Brightness',
        'Animation: none, twinkle or wave, with adjustable speed',
      ],
    },
    general: {
      title: 'General',
      alt: 'WinterGlow Settings, General section: language, open at login, switches for snow and lights, hiding effects over full-screen apps, version 1.0 (1) and update checks',
      caption: 'General section',
      items: [
        'App language and open at login',
        'Separate switches for snow, top lights and Dock lights',
        'Hide effects over full-screen apps',
        'Automatic update checks and a reset to defaults',
      ],
    },
  },
  menubarApp: {
    title: 'Lives in the menu bar',
    text: 'Once launched, WinterGlow adds a snowflake icon ❄ to the menu bar. Click it to turn snow and lights on or to open Settings. It doesn’t appear in the Dock, and that’s by design.',
  },
  updates: {
    title: 'Updates arrive on their own',
    text: 'WinterGlow checks for new versions with Sparkle and offers to install them right from the app.',
  },
  download: {
    title: 'Get WinterGlow',
    lead: 'A free download from GitHub. Read the guide before the first launch: the app isn’t signed with an Apple Developer ID certificate yet, so macOS will ask you to confirm it once.',
    specs: [
      ['Version', `${release.version} (${release.build})`],
      ['System', `macOS ${release.minimumMacOS} or later`],
      ['Chip', 'Apple silicon (M1 or later)'],
      ['Size', '3.2 MB'],
    ],
  },
  footer: {
    rights: 'WinterGlow',
    source: 'Website source code',
    releases: 'All releases',
    install: 'Installation Guide',
  },
  install: {
    breadcrumbHome: 'Home',
    eyebrow: 'Guide',
    stepLabel: 'Step',
    downloadTitle: 'Haven’t downloaded it yet?',
    downloadText: 'Download WinterGlow.dmg, then come back to Step 1.',
    back: 'Back to home',
  },
};

export const strings: Record<Lang, Strings> = { ru, en };
