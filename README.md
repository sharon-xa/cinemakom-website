<p align="center">
  <img src="src/assets/brand/app-icon.svg" width="96" height="96" alt="">
</p>

<h1 align="center">Cinemakom · سينماكم</h1>

<p align="center">
  The website of <a href="https://github.com/sharon-xa/cinemakom">Cinemakom</a>, a free, unofficial app for Cinemana on Android, Android TV, Windows and Linux.<br>
  <a href="https://cinemakom.sharon-xa.com/"><strong>cinemakom.sharon-xa.com</strong></a>
</p>

<p align="center"><a href="#العربية">العربية</a> · <a href="#english">English</a> · <a href="#development">Development</a></p>

<div dir="rtl" lang="ar">

## العربية

**سينمانا، بس أحلى.** سينماكم تطبيق مجاني وغير رسمي لمشاهدة أفلام ومسلسلات سينمانا على الهاتف والتلفزيون والكمبيوتر.

**للتحميل:** افتح **[cinemakom.sharon-xa.com](https://cinemakom.sharon-xa.com/)** واختر جهازك. تجد هناك أحدث إصدار وخطوات التثبيت. على التلفزيون، اكتب <code dir="ltr">cinemakom.sharon-xa.com/tv</code> في تطبيق Downloader أو في المتصفح.

| الجهاز | المتطلبات |
| --- | --- |
| هاتف أو جهاز لوحي أندرويد | أندرويد 7.0 أو أحدث |
| Android TV أو Google TV أو TV Box | أندرويد 7.0 أو أحدث |
| كمبيوتر ويندوز | 64 بت، جُرّب على ويندوز 11 |
| كمبيوتر لينكس | 64 بت (x86-64)، والأنظمة المدعومة مذكورة في الموقع |

- **يعمل عبر إيرثلنك في العراق فقط**، مثل سينمانا نفسها. أما ما تحمّله فتشاهده دون إنترنت وفي أي مكان.
- **بلا حساب ولا إعلانات ولا تتبّع.** المفضلة وسجلّ المشاهدة يبقيان على جهازك.
- **لا يوجد إصدار لآيفون أو ماك.**

مشكلة أو اقتراح؟ افتح [بلاغاً في مستودع التطبيق](https://github.com/sharon-xa/cinemakom/issues)، واذكر جهازك ورقم الإصدار.

> سينماكم مشروع مستقل، ليس من صنع إيرثلنك أو شبكتي أو سينمانا ولا يتبع لأيٍّ منها.

</div>

## English

**Cinemana, from a better seat.** Cinemakom is a free, unofficial app for watching Cinemana's movies and series on your phone, TV and computer.

**To download:** open **[cinemakom.sharon-xa.com/en](https://cinemakom.sharon-xa.com/en/)** and pick your device. You'll find the latest version and the install steps there. On a TV, type `cinemakom.sharon-xa.com/tv` into the Downloader app or the browser.

| Device | Needs |
| --- | --- |
| Android phone or tablet | Android 7.0 or newer |
| Android TV, Google TV or TV box | Android 7.0 or newer |
| Windows computer | 64-bit, tested on Windows 11 |
| Linux computer | 64-bit (x86-64); the site lists the supported systems |

- **It works only on Earthlink in Iraq**, like Cinemana itself. Titles you download play offline, anywhere.
- **No account, ads or tracking.** Favorites and history stay on your device.
- **There's no iPhone or Mac version.**

Found a problem? [Open an issue in the app's repository](https://github.com/sharon-xa/cinemakom/issues) and say which device and version you use.

> Cinemakom is an independent project. It isn't made by, or affiliated with, Earthlink, Shabakaty or Cinemana.

## Development

A static site built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com), hosted on [Render](https://render.com). Arabic is at `/`, English at `/en/`. Needs Node 26.

```bash
npm install
npm run dev        # dev server at http://localhost:4321/
npm run check      # type check
npm test           # unit tests
npm run lint:rtl   # fails on physical left/right classes and properties
npm run build      # static site in dist/
npm run budgets    # checks CSS and JS sizes (after build)
npm run preview    # serve dist/
```

Render runs check, test, `lint:rtl`, build and budgets on every deploy; all five must pass.

The build reads the latest release from the GitHub API. Set `GITHUB_TOKEN` to raise the rate limit, or `RELEASE_SAMPLE=1` to work offline with a saved release.

### How downloads stay up to date

No version, file name, size or link is hardcoded.

1. **At build time**, `src/lib/release.ts` reads the app's latest release. On Render, a failed fetch or a release with missing Android files stops the build, and the last good version stays online.
2. **When the app publishes a release**, its workflow tells Render to rebuild the site. A check every 6 hours (`.github/workflows/release-check.yml`) catches a missed call.
3. **In the browser**, a small script updates the links if the page is older than the latest release. The site works fully without it.

### Where things are

| Path | What's there |
| --- | --- |
| `src/i18n/` | Every string, in `ar.ts` and `en.ts`. Change both together: the tests fail if their keys differ. |
| `src/pages/`, `src/views/` | Routes, and the page bodies both languages share |
| `src/components/` | The sections of the pages |
| `src/lib/` | Release data, the in-page refresh, SEO and helpers |
| `src/styles/global.css` | Design tokens |
| `scripts/` | Checks, and rebuilding the generated fonts, link-preview images and screenshot previews |
| `render.yaml` | Hosting: build command, headers and redirects |

### Contributing

Read [`AGENTS.md`](AGENTS.md) first: it has the rules for design, languages, performance and privacy. The full brief is in [`docs/GUIDE.md`](docs/GUIDE.md).

## Licence

The code is under the [MIT License](LICENSE). The typefaces (Big Shoulders Display, Reem Kufi, IBM Plex Sans and IBM Plex Sans Arabic) are under the [SIL Open Font License](public/licenses/). The logo and screenshots come from the [app's repository](https://github.com/sharon-xa/cinemakom).
