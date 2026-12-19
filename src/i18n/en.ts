// English copy. Every user-facing string lives here or in ar.ts (same keys).
// Strings marked "html" may hold <em>, <strong>, <code> and <a>: they are ours,
// and rendered with set:html. "{name}" placeholders are filled by fill().

const en = {
  meta: {
    lang: 'en',
    dir: 'ltr',
    // The search title leads with what people search for, in at most 60 characters
    // (Google cuts the rest); social cards get the tagline.
    title: 'Cinemakom: free Cinemana app for Android, TV and PC',
    ogTitle: 'Cinemakom: Cinemana, from a better seat',
    description:
      'A free, unofficial app for watching Cinemana’s movies and series on Android phones (APK), Android TV and PCs with Windows or Linux. Works on Earthlink in Iraq.',
    ogAlt: 'Cinemakom: a free, unofficial app for Cinemana',
    tvTitle: 'Cinemakom for Android TV and TV boxes: free Cinemana app',
    tvDescription:
      'Download Cinemakom free for Android TV, Google TV and TV boxes: the APK and how to install it. An unofficial app for Cinemana that works on Earthlink in Iraq.',
    pcTitle: 'Cinemakom for PC: free Cinemana app for Windows and Linux',
    pcDescription:
      'Download Cinemakom free for Windows and Linux computers: a real desktop app, no Android emulator. An unofficial app for Cinemana that works on Earthlink in Iraq.',
    notFoundTitle: 'This screen is dark · Cinemakom',
  },
  brand: {
    name: 'Cinemakom',
    latin: 'CINEMAKOM',
    arabic: 'سينماكم',
    home: 'Cinemakom, home',
  },
  nav: {
    skip: 'Skip to content',
    download: 'Download',
    questions: 'Questions',
    github: 'GitHub',
    githubLabel: 'Cinemakom on GitHub',
    switchTo: 'العربية',
    switchLabel: 'اقرأ هذه الصفحة بالعربية',
    switchLang: 'ar',
    menu: 'Main',
  },
  hero: {
    eyebrow: 'Now showing',
    // One entry per line of the sign.
    headline: ['Cinemana,', 'from a better seat.'],
    lede: 'Cinemakom is a free, unofficial app for watching Cinemana’s movies and series on your phone, TV and computer.',
    cta: 'Download',
    // The second button: straight to the web version, for devices without an app.
    web: 'Watch in the browser',
    caption: 'Version {version} · {date}',
    platformsLabel: 'Runs on',
    platforms: ['Android', 'Android TV', 'Windows', 'Linux'],
    earthlinkTitle: 'Earthlink only',
    earthlink: 'Works only on an Earthlink connection in Iraq. Titles you download play anywhere.',
    phoneAlt: 'Cinemakom’s Home screen on a phone: a large banner, a Play button and rows of posters.',
    desktopAlt: 'Cinemakom on a computer: the Home screen with a top bar, a large banner, Continue watching and rows of posters.',
  },
  ticket: {
    eyebrow: 'Before you download',
    title: 'Is this for you?',
    stub: ['Admit one', 'Earthlink', 'Iraq'],
    stubLabel: 'Admission: Earthlink, Iraq',
    facts: [
      {
        title: 'You need Earthlink in Iraq',
        body: 'Browsing and streaming only work on an Earthlink connection, because that’s the only way to reach Cinemana.',
      },
      {
        title: 'Downloads go anywhere',
        body: 'Movies and episodes you download play offline, on any network, in any country.',
      },
      {
        title: 'Free. No account.',
        body: 'Nothing to pay and nothing to sign up for. Install it and watch.',
      },
    ],
  },
  features: {
    eyebrow: 'Tonight’s programme',
    title: 'What it does',
    items: [
      {
        title: 'All of Cinemana',
        body: 'Browse movies and series by genre and language, or search by title, actor or director. Even very long anime seasons come in tidy blocks.',
      },
      {
        title: 'A player that knows the job',
        body: 'Up to 4K, Arabic and English subtitles, playback speed, Skip intro and next episode. It picks up where you stopped.',
      },
      {
        title: 'Downloads that hold on',
        body: 'Choose the quality (sizes shown) or take whole seasons. If the connection drops or the app closes, a download carries on from where it stopped, and every finished video is checked. Subtitles are saved too.',
      },
      {
        title: 'Cinemana down? Keep watching',
        body: 'When Cinemana can’t be reached, the app tells you why and puts your downloads first. After one episode comes the next one you have.',
      },
      {
        title: 'At home on every screen',
        body: 'Android TV and TV boxes get their own interface, driven entirely by the remote. On a computer: full keyboard control, context menus, and search always in reach.',
      },
      {
        title: 'Yours, and private',
        body: 'No ads, no account, no tracking. Continue watching and Favorites stay on your device. In English or Arabic, fully right to left.',
      },
    ],
  },
  screens: {
    eyebrow: 'Stills',
    title: 'A look inside',
    hint: 'Swipe for more',
    tv: {
      file: 'tv-details-en',
      caption: 'On the TV: the whole app by remote',
      alt: 'A series on Android TV: the poster and story, a highlighted Resume button, the seasons and a list of episodes with download buttons.',
    },
    items: [
      {
        file: 'phone-movie-en',
        caption: 'A movie’s page',
        alt: 'A movie’s page on a phone: the poster, title, year and genres, Resume, Favorites and Download buttons, the story and the cast.',
      },
      {
        file: 'phone-downloads-en',
        caption: 'Downloads that carry on',
        alt: 'The Downloads screen on a phone: one download running with its speed and time left, one waiting with what it has saved, and finished downloads below.',
      },
      {
        file: 'phone-episodes-en',
        caption: 'Episodes, or the whole season',
        alt: 'A season’s episodes on a phone: season buttons, Download season, and a list where each episode has its own download button.',
      },
      {
        file: 'phone-person-en',
        caption: 'Search by actor',
        alt: 'An actor’s page on a phone: their photo and name, then posters of their titles.',
      },
      {
        file: 'phone-library-en',
        caption: 'Pick up where you stopped',
        alt: 'The Library on a phone, showing Continue watching: each title with its progress and how much is left.',
      },
    ],
  },
  download: {
    eyebrow: 'Box office',
    title: 'Download',
    pick: 'Pick the device you’ll watch on',
    pickNote: 'You can download here and install it on another device.',
    stepDevice: 'Step 1',
    stepFile: 'Step 2',
    devicesLabel: 'Device',
    devices: {
      phone: { name: 'Android phone or tablet', note: 'Android 7.0 or newer' },
      tv: { name: 'Android TV, Google TV or TV box', note: 'Android 7.0 or newer' },
      windows: { name: 'Windows computer', note: '64-bit Windows, tested on Windows 11' },
      linux: { name: 'Linux computer', note: '64-bit (x86-64)' },
      web: { name: 'iPhone, iPad, Mac or another device', note: 'In the browser, nothing to install' },
    },
    buttons: {
      phone: 'Download for Android phones',
      tv1: 'Download for TV',
      tv2: 'Download Option 2',
      windows: 'Download for Windows',
      linux: 'Download for Linux',
      windowsZip: 'Download the portable zip',
      appImage: 'Download the AppImage',
      web: 'Open the web version',
    },
    tv: {
      option1: 'Option 1',
      option1Why: 'Works on nearly every TV. Many TVs run 32-bit Android, even with a 64-bit chip.',
      option2: 'Option 2',
      option2Why: 'Use this only if Option 1 says <em>App not installed</em>. Some newer TVs run 64-bit apps only.', // html
    },
    web: {
      lead: 'There’s no app for iPhone, iPad or Mac, but Cinemakom also runs in the browser. Open it on the device you’ll watch on.',
      notes: [
        'Like the apps, it works only on an Earthlink connection in Iraq.',
        'It can’t download titles: everything plays online.',
        'Your favorites and Continue watching stay in that browser, on that device.',
        'On an iPhone or iPad, open it in Safari, tap <em>Share</em>, then <em>Add to Home Screen</em> to open it like an app.', // html
      ],
    },
    other: {
      title: 'Other versions',
      armv7: {
        title: 'For older phones',
        why: 'Try it if the main file says <em>App not installed</em>.', // html
      },
      x86: { title: 'Chromebooks and emulators', why: 'For Android on Intel or AMD processors.' },
    },
    tech: 'File',
    notYet: 'Not in this release yet.',
    notYetLink: 'See every version on GitHub',
    allVersions: 'All versions on GitHub',
    install: 'How to install',
    update: 'Updating',
    remove: 'Uninstalling',
    copy: 'Copy',
    copied: 'Copied',
    check: 'Check the file',
    checkNote:
      'If you want to be sure the file arrived whole, compare its SHA-256 checksum with this one.',
    checkCommand: 'On a computer:',
    checkLinux: 'Linux:',
    checkWindows: 'Windows (Command Prompt):',
    recommended: 'Recommended',
    qr: 'On a computer? Scan this with your phone to open this download there.',
    qrAlt: 'QR code that opens the Android download on this site',
    tvAddressLead: 'On the TV, type this address:',
    sample: 'Sample release data: this local build couldn’t reach GitHub.',
    steps: {
      android: [
        'Open the file you downloaded (tap the notification, or find it in your browser’s downloads).',
        'If Android asks, let your browser <strong>Install unknown apps</strong>, then go back and tap <em>Install</em>.',
        'If Play Protect warns you, choose <em>Install anyway</em>. It warns about every app that isn’t from the Play Store.',
      ],
      androidUpdate: [
        'Download the new version here and install it over the old one. Your favorites, history and downloads stay.',
      ],
      tvWays: 'Three ways to get the file onto the TV:',
      tv: [
        '<strong>Downloader app</strong> (by AFTVnews, free on the TV’s Play Store): open it, type the address above, then pick the TV file on the page that opens.',
        '<strong>A USB stick:</strong> download the file on a computer, copy it to the stick, plug it into the TV and open the file with the TV’s file manager.',
        '<strong>A file-sending app</strong> such as <em>Send Files to TV</em>, installed on both the phone and the TV: download on the phone, then send it.',
      ],
      tvAfter: [
        'When the TV asks, allow the app that opens the file (Downloader, the file manager…) to install unknown apps.',
        'If you see <em>App not installed</em>, download Option 2 instead.',
      ],
      windows: [
        'Right-click the downloaded zip and choose <em>Extract all</em>. Put it in a folder you’ll keep, such as <code dir="ltr">Documents\\Cinemakom</code>. Keep all its files together: the app needs every one of them.',
        'Open <code dir="ltr">cinemakom.exe</code> in that folder.',
      ],
      smartScreen:
        'If you see <em>Windows protected your PC</em>, choose <em>More info</em>, then <em>Run anyway</em>. Windows shows this for apps without a paid signature.', // html
      windowsSetup: [
        'Open the file you downloaded.',
        'Follow the setup, in English or Arabic. It installs for your user only (no admin rights needed) and adds Cinemakom to the Start menu, and to the desktop if you tick that box.',
      ],
      windowsPortable: 'Portable version (zip)',
      windowsPortableWhy: 'Nothing to install: extract it and run it from its folder.',
      windowsSetupUpdate:
        'Download the new installer here and open it: it installs over the old version. If Cinemakom is open, the installer offers to close it: keep that choice and continue. Your favorites, history and downloads stay.',
      windowsRemove:
        'Open <em>Settings</em> → <em>Apps</em> → <em>Installed apps</em> and uninstall Cinemakom. It asks before deleting your library and settings, and never deletes the videos you downloaded. The portable version: delete its folder.', // html
      windowsUpdate:
        'Close Cinemakom, then extract the new zip over the old folder. Your favorites and history are stored elsewhere, so they stay.',
      linuxScriptLead: 'Open a terminal and run this. It installs Cinemakom for your user, with no <code dir="ltr">sudo</code>:', // html
      linuxScriptAfter:
        'Cinemakom then appears in your app menu, or run <code dir="ltr">cinemakom</code>. The command downloads the AppImage below, checks its checksum and sets it up: nothing else to install.', // html
      linuxNeeds:
        'For 64-bit (x86-64) Linux from 2024 on with Wayland (X11 isn’t supported), such as Ubuntu 24.04+, Debian 13+, Fedora 40+ or an up-to-date Arch. It brings its own video player, so there’s nothing else to install, and uses the GPU to decode video where it can (tested on NVIDIA).',
      linuxOlder:
        'On an older system, such as Ubuntu 22.04 or Debian 12, stay on version 2.0.0. The install command stops there and keeps the version you have, but AppImage managers don’t check: turn off updates for Cinemakom in them.',
      linuxAppImage: 'Or use the AppImage',
      linuxChmod: 'Make it executable and run it:',
      linuxAppImageNotes: [
        'If it doesn’t start, add <code dir="ltr">--appimage-extract-and-run</code> to the end of the command, or use the install command, which needs no FUSE.',
        'AppImage managers such as Gear Lever, AppImageLauncher and AppImageUpdate can keep it up to date, downloading only what changed.',
      ],
      linuxScriptUpdate:
        'Close Cinemakom, then run the same command again: it replaces the old version with the new one. Your favorites, history and downloads stay.',
      linuxAppImageUpdate:
        'With the AppImage: let your AppImage manager update it, or download the new one here and make it executable.',
      linuxScriptRemove: 'Run:',
      linuxScriptRemoveNote:
        'It removes the app, its menu entry and the <code dir="ltr">cinemakom</code> command. Your library and downloads stay.', // html
      linuxAppImageRemove: 'With the AppImage: delete the file. Your library and downloads stay.',
      linuxScriptChecks: 'The install command checks the download against these checksums by itself.',
    },
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Good questions',
    items: [
      {
        q: 'Why does it only work on Earthlink?',
        a: 'Cinemana, Shabakaty’s streaming service, only opens on Earthlink’s network in Iraq. Cinemakom shows Cinemana’s library, so it works wherever Cinemana works and nowhere else.',
      },
      {
        q: 'Is it official?',
        a: 'No. Cinemakom is an independent project. It isn’t made by, or affiliated with, Earthlink, Shabakaty or Cinemana. It’s a different app for the same library.',
      },
      { q: 'Is it free?', a: 'Yes, completely. No ads, no subscription, nothing to buy.' },
      {
        q: 'Do I need an account?',
        a: 'No. There’s no sign-in. Your favorites and history are stored only on your device.',
      },
      {
        q: 'Which Android file (APK) do I need?',
        a: 'For a phone or tablet, the main phone file. For a TV or TV box, Option 1. If a file says <em>App not installed</em>, try the other one: a wrong file does no harm. <a href="#download">Go to the downloads</a>.',
      },
      {
        q: 'Does it work outside Iraq, or on another provider?',
        a: 'Browsing and streaming don’t: they need Earthlink. Titles you downloaded while on Earthlink play anywhere, offline.',
      },
      {
        q: 'Is there an iPhone or Mac version?',
        a: 'There’s no app for iPhone, iPad or Mac, but the web version works in the browser: <a href="{web}">watch.cinemakom.com</a>. Like the apps, it works only on Earthlink in Iraq, and it can’t download titles.',
      },
      {
        q: 'How do I update?',
        a: 'Download the new version from this page and install it over the old one. Your favorites, history and downloads stay. This page always offers the newest version.',
      },
      {
        q: 'Where do I report a problem?',
        a: 'On GitHub: <a href="{issues}">open an issue</a> and say which device and version you use.',
      },
    ],
  },
  footer: {
    disclaimer:
      'Cinemakom is an independent project. It isn’t made by, or affiliated with, Earthlink, Shabakaty or Cinemana.',
    pages: { tv: 'Cinemakom for TVs', pc: 'Cinemakom for PC' },
    source: 'Source code on GitHub',
    built: 'This page offers Cinemakom {tag}, released {date}.',
    fonts: 'Typefaces: Big Shoulders Display, Reem Kufi, IBM Plex Sans and IBM Plex Sans Arabic, under the SIL Open Font License.',
    licences: 'Font licences',
    switchLead: 'Language:',
  },
  tvPage: {
    lead: 'A free, unofficial app for Cinemana. It works only on an Earthlink connection in Iraq.',
    option2: 'Option 2: if Option 1 says <em>App not installed</em>', // html
    option2Note: 'Some newer TVs run 64-bit apps only.',
    after: 'When it has downloaded, open the file and allow this app to install unknown apps.',
    other: 'Phone, Windows or Linux? Open the full site',
    // The rest of the page: for people who land here from a search, and for
    // anyone whose install didn't work.
    installTitle: 'How to install it',
    install: [
      'On the TV, open the <strong>Downloader</strong> app (by AFTVnews, free on the TV’s Play Store) or the TV’s browser, and type <bdi dir="ltr">{address}</bdi>.',
      'Choose <em>Download for TV</em> (Option 1).',
      'When it has downloaded, open the file. The first time, the TV asks you to let that app install unknown apps: allow it, go back and choose <em>Install</em>.',
      'Cinemakom then appears with your other apps on the TV.',
    ], // html
    installOther:
      'No Downloader or browser on the TV? Download the file on a computer, copy it to a USB stick and open it with the TV’s file manager. Or send it from your phone with an app such as <em>Send Files to TV</em>.', // html
    failTitle: 'If it won’t install',
    fail: [
      '<em>App not installed</em>: download Option 2 instead. Some newer TVs run 64-bit apps only. A wrong file does no harm, so it’s safe to try both.',
      'The TV blocks the file: allow the app that opened it (Downloader, the browser or the file manager) to install unknown apps. On most TVs that’s in <em>Settings</em> → <em>Apps</em> → <em>Security &amp; restrictions</em> → <em>Unknown sources</em>.',
      'It needs Android 7.0 or newer: older TVs and boxes can’t run it.',
    ], // html
    devicesTitle: 'Which TVs it works on',
    devices:
      'Android TV and Google TV televisions, and TV boxes or sticks that run Android TV. Samsung (Tizen) and LG (webOS) TVs can’t install Android apps, so it won’t run on them.',
    featuresTitle: 'Made for the remote',
    features: [
      'Its own TV interface: tabs across the top (Home, Search, Library, Downloads, Settings), driven by the arrow keys, OK and Back.',
      'Search in Arabic or English with the TV’s keyboard.',
      'Subtitles, Skip intro and the next episode, all from the remote.',
      'Download movies, episodes or whole seasons. Downloaded titles play even when Cinemana can’t be reached.',
    ],
    updateTitle: 'Updating',
    update:
      'Open this page again on the TV and install the new version over the old one. Your favorites, history and downloads stay.',
  },
  pcPage: {
    eyebrow: 'Windows and Linux',
    title: 'Cinemana on your PC',
    lead: 'Cinemakom is a free, unofficial app for watching Cinemana’s movies and series on your computer. It’s a real desktop app, so you don’t need an Android emulator.',
    downloadTitle: 'Download and install',
    linuxAfter:
      'Cinemakom then appears in your app menu, or run <code dir="ltr">cinemakom</code>. The command downloads the newest version, checks it and sets it up.', // html
    more: 'Other versions, uninstalling and checking the file',
    featuresTitle: 'Made for the computer',
    features: [
      'Up to 4K, in a window or full screen, with Arabic and English subtitles.',
      'Right-click menus, full keyboard control, and search always at the top.',
      'Download movies, episodes or whole seasons to a folder you choose. They play anywhere, without internet.',
      'It remembers where you stopped, with Favorites, Skip intro and the next episode. No account and no ads.',
    ],
    other: 'Phone, TV or another device? See every download',
  },
  notFound: {
    eyebrow: 'Error 404',
    title: 'This screen is dark',
    body: 'The page you were looking for isn’t showing here. It may have moved, or the address may have a typo.',
    home: 'Back to the home page',
  },
};

export default en;
export type Dict = typeof en;
