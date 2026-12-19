// Text follows media-src/FIRST_LAUNCH_RU.md and media-src/FIRST_LAUNCH_EN.md.
// Inline HTML is limited to <strong> and <em>, mirroring the Markdown emphasis.
import type { Lang } from './site';

export interface InstallStep {
  title: string;
  items: string[];
  note?: string;
  after?: string;
}

export interface InstallGuide {
  title: string;
  intro: string;
  whyTitle: string;
  why: string[];
  needTitle: string;
  need: string[];
  steps: InstallStep[];
  doneTitle: string;
  done: string[];
  troubleTitle: string;
  trouble: { q: string; a: string }[];
}

const ru: InstallGuide = {
  title: 'Как открыть WinterGlow в первый раз',
  intro: 'При первом запуске macOS покажет предупреждение и не откроет WinterGlow. Это нормально, приложение не повреждено. Ниже — почему так происходит и что сделать. Понадобится это один раз и займёт около минуты.',
  whyTitle: 'Почему появляется предупреждение',
  why: [
    'Apple проверяет приложения, которые скачаны из интернета, а не из App Store. Для этого разработчик должен подписать приложение платным сертификатом Apple и отправить его в Apple на проверку (нотаризацию). У WinterGlow такой подписи пока нет, поэтому macOS не может подтвердить, кто выпустил приложение, и на всякий случай блокирует первый запуск.',
    'Предупреждение не значит, что в приложении нашли вирус. Оно значит только, что Apple приложение не проверяла. Открывайте WinterGlow, только если скачали его с официального сайта.',
  ],
  needTitle: 'Что понадобится',
  need: [
    'Mac с процессором Apple (M1 или новее).',
    'macOS 26 или новее.',
    'Пароль от вашей учётной записи на Mac или Touch ID.',
  ],
  steps: [
    {
      title: 'Установите приложение',
      items: [
        'Откройте скачанный файл <strong>WinterGlow.dmg</strong>: обычно он лежит в папке «Загрузки».',
        'Появится окно с иконкой WinterGlow и папкой «Программы». Перетащите иконку WinterGlow на папку «Программы».',
        'Закройте окно. Слева в Finder рядом с «WinterGlow» нажмите значок извлечения ⏏.',
      ],
    },
    {
      title: 'Попробуйте открыть приложение',
      items: [
        'Откройте папку «Программы» и дважды нажмите на <strong>WinterGlow</strong>.',
        'Появится сообщение примерно такого содержания: <em>«Не удалось проверить „WinterGlow“ на наличие вредоносного ПО…»</em>.',
        'Нажмите <strong>«Готово»</strong>.',
      ],
      note: 'Не нажимайте «Переместить в Корзину»: тогда приложение удалится, и его придётся скачивать заново.',
      after: 'Этот шаг обязателен. Кнопка, которая нужна дальше, появляется только после такой попытки открыть приложение.',
    },
    {
      title: 'Разрешите запуск в настройках',
      items: [
        'Нажмите на значок Apple в левом верхнем углу экрана и выберите <strong>«Системные настройки…»</strong>.',
        'В списке слева выберите <strong>«Конфиденциальность и безопасность»</strong>.',
        'Прокрутите правую часть окна вниз до раздела <strong>«Безопасность»</strong>.',
        'Там будет строка о том, что WinterGlow заблокирован для защиты Mac. Рядом нажмите <strong>«Всё равно открыть»</strong>.',
        'Введите пароль от учётной записи на Mac или приложите палец к Touch ID.',
        'Если macOS ещё раз спросит, точно ли открыть приложение, подтвердите.',
      ],
    },
  ],
  doneTitle: 'Готово',
  done: [
    'WinterGlow запустится, и в строке меню вверху экрана появится значок снежинки ❄. Нажмите на него, чтобы включить снег и гирлянды или открыть настройки.',
    'WinterGlow не появляется в Dock, это задумано так: приложение живёт в строке меню.',
    'Запуск разрешается один раз. Дальше WinterGlow будет открываться без предупреждений.',
  ],
  troubleTitle: 'Если что-то не получается',
  trouble: [
    {
      q: 'Кнопки «Всё равно открыть» нет.',
      a: 'Она появляется только после попытки открыть приложение и пропадает примерно через час. Снова дважды нажмите на WinterGlow в папке «Программы», нажмите «Готово» и сразу вернитесь в «Конфиденциальность и безопасность».',
    },
    {
      q: 'Я нажал правой кнопкой мыши → «Открыть», но это не помогло.',
      a: 'В новых версиях macOS этот способ больше не работает. Используйте «Всё равно открыть» в Системных настройках, как описано выше.',
    },
    {
      q: 'Случайно нажал «Переместить в Корзину».',
      a: 'Скачайте WinterGlow.dmg с сайта заново и начните с шага 1.',
    },
    {
      q: 'Значка снежинки не видно.',
      a: 'Если в строке меню много значков, снежинка может не поместиться, особенно на MacBook с вырезом в экране. Откройте WinterGlow из папки «Программы» ещё раз: откроется окно настроек.',
    },
  ],
};

const en: InstallGuide = {
  title: 'How to open WinterGlow for the first time',
  intro: 'The first time you open WinterGlow, macOS shows a warning and doesn’t open it. This is normal, and the app is not damaged. Below is why it happens and what to do. You only need to do this once, and it takes about a minute.',
  whyTitle: 'Why the warning appears',
  why: [
    'Apple checks apps that are downloaded from the internet rather than from the App Store. For this, the developer has to sign the app with a paid Apple certificate and send it to Apple for a check (notarization). WinterGlow doesn’t have this signature yet, so macOS can’t confirm who made the app and blocks the first launch just in case.',
    'The warning doesn’t mean a virus was found in the app. It only means Apple hasn’t checked the app. Open WinterGlow only if you downloaded it from the official website.',
  ],
  needTitle: 'What you need',
  need: [
    'A Mac with Apple silicon (M1 or later).',
    'macOS 26 or later.',
    'Your Mac user account password or Touch ID.',
  ],
  steps: [
    {
      title: 'Install the app',
      items: [
        'Open the downloaded file <strong>WinterGlow.dmg</strong>. It is usually in your Downloads folder.',
        'A window opens with the WinterGlow icon and the Applications folder. Drag the WinterGlow icon onto the Applications folder.',
        'Close the window. In the Finder sidebar, click the eject button ⏏ next to “WinterGlow”.',
      ],
    },
    {
      title: 'Try to open the app',
      items: [
        'Open the Applications folder and double-click <strong>WinterGlow</strong>.',
        'A message appears saying something like: <em>“Apple could not verify “WinterGlow” is free of malware…”</em>.',
        'Click <strong>Done</strong>.',
      ],
      note: 'Don’t click <strong>Move to Trash</strong>: that deletes the app, and you would have to download it again.',
      after: 'This step is required. The button you need next appears only after this attempt to open the app.',
    },
    {
      title: 'Allow the app in System Settings',
      items: [
        'Click the Apple menu in the top-left corner of the screen and choose <strong>System Settings…</strong>.',
        'In the sidebar, choose <strong>Privacy &amp; Security</strong>.',
        'Scroll the right side of the window down to the <strong>Security</strong> section.',
        'There you’ll see a line saying WinterGlow was blocked to protect your Mac. Next to it, click <strong>Open Anyway</strong>.',
        'Enter your Mac user account password or use Touch ID.',
        'If macOS asks once more whether you’re sure you want to open the app, confirm.',
      ],
    },
  ],
  doneTitle: 'Done',
  done: [
    'WinterGlow starts, and a snowflake icon ❄ appears in the menu bar at the top of the screen. Click it to turn snow and lights on or to open Settings.',
    'WinterGlow doesn’t appear in the Dock, and that’s by design: the app lives in the menu bar.',
    'You only need to allow the app once. After that, WinterGlow opens without warnings.',
  ],
  troubleTitle: 'If something doesn’t work',
  trouble: [
    {
      q: 'There is no “Open Anyway” button.',
      a: 'It appears only after you try to open the app and disappears after about an hour. Double-click WinterGlow in the Applications folder again, click <strong>Done</strong>, and go straight back to <strong>Privacy &amp; Security</strong>.',
    },
    {
      q: 'I right-clicked the app and chose “Open”, but it didn’t help.',
      a: 'This no longer works in newer versions of macOS. Use <strong>Open Anyway</strong> in System Settings as described above.',
    },
    {
      q: 'I accidentally clicked “Move to Trash”.',
      a: 'Download WinterGlow.dmg from the website again and start from Step 1.',
    },
    {
      q: 'I can’t see the snowflake icon.',
      a: 'If the menu bar has many icons, the snowflake may not fit, especially on a MacBook with a notch. Open WinterGlow from the Applications folder again: the Settings window opens.',
    },
  ],
};

export const installGuides: Record<Lang, InstallGuide> = { ru, en };
