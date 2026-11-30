# Uygulama Planı: Jekyll sitesini referans Astro tasarımına taşıma

> Bu belge bir LLM ajanı (uygulayıcı) için yazıldı. Adımları sırayla uygula. Her aşamanın sonunda **Bitti ölçütü**nü doğrula, sonra commit at. Bir karar bu belgede yoksa veya çelişiyorsa **dur ve kullanıcıya sor**; tahmin etme.

## 0. Bağlam

- **Neden:** Kullanıcının eski kişisel sitesi (Jekyll, SimpleBits görünümlü) yeni bir görünüme geçiyor. Görünüm ve kod iskeleti referans siteden (Astro + React adaları + SCSS + Bootstrap) alınacak; içerik ve özellikler eski siteden taşınacak.
- **Hedef:** `/home/ozmen/Development/website-astro` içinde çok sayfalı, TR/EN iki dilli, kolay güncellenen bir Astro sitesi. Alan adı `https://mozmen.dev`.
- **Dizinler:**
  - `REF` = `/home/ozmen/Development/reference-site` (tasarım + kod kaynağı, yalnızca oku)
  - `OLD` = `/home/ozmen/Development/website-jekyll` (içerik + özellik kaynağı, yalnızca oku)
  - `NEW` = `/home/ozmen/Development/website-astro` (hedef, şu an boş, git deposu değil)

### 0.1 Kullanıcının verdiği kararlar (değiştirme)

| # | Karar |
|---|---|
| K1 | Tasarım tamamen REF'ten. Eski SimpleBits görünümü bırakılır. OLD'dan yalnızca içerik ve özellikler (arama, RSS, resim görüntüleyici, SEO, sitemap, llms.txt) taşınır. |
| K2 | REF'te hazır tasarım varsa onu kullan. OLD'da hazır metin varsa onu kullan. Kendin metin veya tasarım uydurma. |
| K3 | REF'te olup OLD'da karşılığı olmayan her metin alanı **Lorem ipsum** placeholder olur. Her placeholder'ın yanına `// PLACEHOLDER:` yorumu koy (Markdown'da `<!-- PLACEHOLDER: ... -->`). |
| K4 | Çok sayfalı yapı: ana sayfa REF'in tek sayfalık düzenidir; ayrıca `/projects/`, `/blog/`, `/portfolio/`, `/documents/`, `/about/`, `/resume/` ayrı sayfalardır. Menü bu sayfalara gider. |
| K5 | Diller: Türkçe (varsayılan) ve İngilizce. REF'teki `zh` (Çince) her yerde `tr` ile değişir. |
| K6 | REF'teki "NVIDIA Robotics Simulation" bölümü → **Hero Proje** bölümü. Tek ayardan (`heroProject: "/projects/taret/"`) seçilen projeyi gösterir. Başlangıç: `taret`. |
| K7 | Hero Proje alt kartları = projenin front matter'ındaki `hero.highlights` (şimdilik Lorem ipsum). "Tüm görselleri gör" galerisi = projenin `hero.gallery` listesi (Taret'in 12 görseli). |
| K8 | Her proje ve yazının `summary` (özet/giriş) alanı vardır. **Yalnızca kartlarda** görünür (liste kartları, ana sayfa kartları, Hero Proje vitrini). Detay sayfasında görünmez; yalnızca `<meta name="description">` olarak kullanılır. |
| K9 | Blog adresi `/blog/`. Yazı adresi `/blog/:yıl/:slug/`. Eski `/writing/...` adresleri yeni adrese yönlendirilir. |
| K10 | İki dilli içerik dosyaları OLD'daki gibi **tek dosya, iki blok**: `<div lang="tr">…</div>` ve `<div lang="en">…</div>`. |
| K11 | REF'teki "Publications & Talks" bölümü → **Sertifikalar** bölümü. Aynı kart tasarımı, OLD'daki 4 sertifika ile dolar. |

### 0.2 Lisans kuralı (zorunlu)

REF `LICENSE`: kod MIT; kişisel içerik "All Rights Reserved". Bu yüzden:
- **Kopyala:** `.astro/.jsx/.js/.scss` kodları, yapılandırma, testler, `src/images/backgroundIcons/`, `src/images/contactIcon/`, `src/images/skillsIcon/`.
- **Asla kopyalama:** `src/images/` kökündeki fotoğraflar (`GoosePhoto.jpg`, `SelfPhoto4.jpg`, `headerphoto2.webp`), `resume.pdf`, `ProjectPhotos/`, `workPhotos/`, `nvidia/`, `publications/`, `company/`, `school/` klasörleri ve `data.js` içindeki tüm metinler (Steven Feng'e ait).
- `NEW/LICENSE` dosyası: REF'in MIT bölümündeki telif satırını (`Copyright (c) 2020-2026 Ji Yuan (Steven) Feng`) ve MIT metnini koru; üstüne kullanıcının içeriği için "All Rights Reserved" bölümü ekle (sahibi: Muhammet Özmen; kapsam: `public/assets/`, `src/content/`, `src/data/` metinleri).

### 0.3 Gizlilik kuralı (OLD `.claude/CLAUDE.md` §7'den)

Yalnızca OLD'da zaten yayınlanmış bilgiyi kullan. `/home/ozmen/Documents/Career` içeriğini siteye koyma. Üçüncü kişilerin adlarını yazma.

---

## 1. Hedef dosya ağacı

Her yeni dosyanın ilk satırına, dosyanın ne işe yaradığını ve nasıl güncelleneceğini anlatan 1–3 satırlık Türkçe yorum yaz (Astro'da frontmatter içinde `//`, SCSS'te `//`, Markdown'da `<!-- -->`).

```
website-astro/
├── .claude/CLAUDE.md            # ajan rehberi: bu ağacın kısa hali + içerik ekleme kuralları (Aşama 9)
├── docs/PLAN.md                 # bu belgenin kopyası (Aşama 0)
├── LICENSE                      # §0.2
├── README.md                    # kurulum, çalıştırma, içerik ekleme (TR)
├── astro.config.mjs             # site, react, sitemap, redirects, scss ayarı
├── package.json                 # REF'ten + @astrojs/rss, @astrojs/sitemap
├── vitest.config.mjs            # REF'ten
├── playwright.config.mjs        # REF'ten + sistem Chromium desteği
├── .github/workflows/deploy.yml # REF'ten uyarlanır, branch: main
├── .github/workflows/pr-check.yml
├── public/
│   ├── CNAME                    # "mozmen.dev" (OLD/CNAME)
│   ├── robots.txt               # OLD/robots.txt, sitemap satırı: /sitemap-index.xml
│   ├── favicon.png              # OLD/assets/img/favicon.png
│   └── assets/                  # OLD/assets/{img,documents} birebir kopyası (yollar aynı kalır)
│       ├── img/{thumbs,projects,posts,portfolio}/…, me-light.png, me-dark.png, og-card.png, icon.png
│       └── documents/{cv-tr.pdf,cv-en.pdf,bachelor-thesis.pdf,certificates/*.pdf}
├── src/
│   ├── content.config.ts        # koleksiyon şemaları (zod): projects, blog, portfolio
│   ├── content/
│   │   ├── projects/            # slug.md → /projects/slug/
│   │   ├── blog/                # YYYY-MM-DD-slug.md → /blog/YYYY/slug/
│   │   └── portfolio/           # bölüm.md (order ile sıralı) → /portfolio/ içinde
│   ├── data/                    # yapılandırılmış içerik, tek kaynak; her dosya {tr,en} nesneleri kullanır
│   │   ├── site.js              # ad, SEO, hero metinleri, heroProject, iletişim, sosyal linkler, openToWork
│   │   ├── i18n.js              # arayüz metinleri (nav, bölüm başlıkları, butonlar, footer, modal)
│   │   ├── nav.js               # menü sırası
│   │   ├── education.js
│   │   ├── experience.js        # stajlar/işler: ana sayfa kartları + portfolyo "Deneyim" bölümü
│   │   ├── certificates.js      # sertifikalar: ana sayfa + /documents/ + portfolyo "Belgeler"
│   │   ├── skills.js
│   │   └── postCategories.js    # teknik / genel
│   ├── utils/
│   │   ├── i18n.js              # getText, LANGS, readLanguage, setLanguage (REF data.js + utils/language.js'ten)
│   │   ├── media.js             # REF'ten (isVideoFile) + resolveAsset
│   │   ├── content.js           # getProjects, getPosts, postUrl, getHeroProject
│   │   └── videoPlayback.js     # REF'ten
│   ├── contexts/                # REF'ten (LanguageContext.js, ThemeContext.js), zh→tr
│   ├── components/
│   │   ├── atoms/               # REF: BilingualText.astro, Card.jsx, HeroTypewriter.jsx, ViewportVideo.jsx
│   │   ├── animations/Fade.jsx  # REF'ten
│   │   ├── Navbar.jsx, LanguageToggle.jsx, ThemeToggle.jsx, BackgroundIcons.jsx   # REF'ten
│   │   ├── Header.astro         # REF hero
│   │   ├── HeroProject.jsx      # REF NVIDIA.jsx'ten
│   │   ├── Education.jsx        # REF'ten
│   │   ├── Certificates.astro   # REF Publications.astro'dan
│   │   ├── Projects.jsx         # REF projects.jsx'ten (projeler + stajlar + modal)
│   │   ├── ProjectCard.astro    # REF .project-card markup'ının statik hali (liste sayfaları için)
│   │   ├── PostCard.astro       # aynı markup, yazı için
│   │   ├── LatestPosts.astro    # ana sayfa "Son Yazılar" (OLD ana sayfasından)
│   │   ├── Skills.astro, Footer.astro   # REF'ten
│   │   ├── Modal.jsx            # REF modal.jsx'ten
│   │   ├── AiNote.astro         # OLD _includes/ai-note.html
│   │   └── Seo.astro            # canonical, OG, Twitter, JSON-LD (REF BaseLayout + OLD head.html)
│   ├── layouts/
│   │   ├── BaseLayout.astro     # REF'ten; Footer da burada (her sayfada)
│   │   └── EntryLayout.astro    # proje ve yazı detay sayfası
│   ├── pages/
│   │   ├── index.astro
│   │   ├── projects/index.astro, projects/[slug].astro
│   │   ├── blog/index.astro, blog/[year]/[slug].astro
│   │   ├── portfolio.astro, documents.astro, about.astro, resume.astro, 404.astro
│   │   ├── feed.xml.js          # RSS (OLD adresi /feed.xml korunur)
│   │   └── llms.txt.js
│   ├── images/                  # yalnızca §0.2'de izin verilen REF ikonları + placeholders/
│   │   └── placeholders/        # hero-bg.svg, logo.svg (nötr gri, metinsiz SVG)
│   ├── scripts/
│   │   ├── enhancements.js      # REF'ten (scroll reveal, video autoplay), dil-link yeniden yazımı silinir
│   │   ├── search.js            # OLD site.js arama bölümü
│   │   └── viewer.js            # OLD site.js resim görüntüleyici bölümü
│   └── styles/                  # REF styles/ + css/ birleşik; yeni: content.scss, portfolio.scss, about.scss, blog.scss
└── tests/
    ├── unit/content.test.js     # REF tests/unit/data.test.js uyarlaması
    └── e2e/smoke.spec.js        # REF smoke + OLD testlerinden seçilenler
```

Ağaçtaki yapı onaylıdır. Bunun dışında yeni klasör veya içerik türü gerekiyorsa kullanıcıya sor.

---

## 2. Ortak kavramlar (tüm aşamalarda geçerli)

### 2.1 İki dilli metin biçimi
- JS verisi ve front matter'da her çevrilen alan `{ tr: "...", en: "..." }` nesnesidir. Dil bağımsız alan düz string olabilir (`getText` ikisini de kabul eder).
- `getText(obj, lang)` REF `data.js` satır 41'deki fonksiyonun kopyasıdır; sıra: `obj[lang] || obj.tr || obj.en || ""`.
- OLD'daki düz `title` + `title_en` çiftleri taşınırken `title: { tr, en }` biçimine çevrilir. Aynısı `description`→`summary`, `result`, `tr_keyword/en_keyword`→`keywords: { tr, en }`.

### 2.2 Dil mekanizması (REF + OLD birleşimi)
- Sunucu her iki dili de HTML'e basar. Görünürlüğü CSS belirler. URL dil değişince değişmez.
- `BilingualText.astro` çıktısı: `<span lang="tr">…</span><span lang="en">…</span>` (REF'teki `data-bilingual` yerine `lang`; Markdown bloklarıyla aynı seçici).
- Gizleme kuralı (OLD CLAUDE.md §5'ten, `mains.scss` başına):
  ```scss
  // Seçicide body şart: yoksa <html lang="en"> kendisi eşleşir ve sayfa gizlenir. JS kapalıysa TR görünür.
  html:not([data-lang="en"]) body [lang="en"],
  html[data-lang="en"] body [lang="tr"] { display: none !important; }
  ```
  REF `mains.scss` içindeki eski `[data-bilingual]` kurallarını sil.
- `<head>` inline script (REF BaseLayout'taki scriptin yerine): dil sırası `?lang=` parametresi → `localStorage.lang` → `navigator.language` `tr` ile başlıyorsa `tr`, değilse `en`. Sonucu `html[data-lang]` ve `html[lang]`'a yaz. Tema için REF'teki mantık aynen kalır (`localStorage.theme` → `prefers-color-scheme`). `document.title` iki dilli başlıktan güncellenir (REF'teki `applyTitle`).
- `setLanguage(lang)` (REF `contexts/LanguageContext.js`): `html` niteliklerini yazar, `localStorage.lang`'a kaydeder (try/catch), `?lang` parametresini URL'den kaldırır, `languagechange` olayı yayar. React adaları REF'teki `useSyncExternalStore` deseniyle `html[data-lang]`'ı okur.
- REF'teki `data-lang-path` / `getLanguageUrl` link yeniden yazımı **silinir** (dil artık localStorage'da; linklere `?lang` eklenmez). `enhancements.js` içindeki `updateLanguageLinks` ve tüm `?lang=en` linkleri kaldırılır.
- `data-aria-label-en/-zh` → `data-aria-label-en/-tr`.

### 2.3 Markdown içerik dönüşümü (OLD → NEW)
Her `.md` dosyasında:
1. Liquid linkleri düz yola çevir: `{{ '/yol' | relative_url }}` → `/yol`. Komut: `sed -E "s#\{\{ '([^']+)' \| relative_url \}\}#\1#g"`.
2. `markdown="1"` niteliğini sil (CommonMark'ta gerekmez). Açılış `<div lang="..">` satırından sonra ve `</div>`'den önce boş satır bulunmalı (OLD'da zaten var; koru).
3. Kalan Liquid (`{%`, `{{`) ve kramdown sözdizimini (`{#id}`, `{:`) `grep -rn "{%\|{{\|{#\|{:" src/content` ile ara. Sonuç boş olmalı. Değilse elle düzelt.
4. HTML blok satırlarında 4 ve üzeri boşluk girintisi bırakma (kod bloğu sayılır).

### 2.4 Proje/yazı URL'leri
- Proje: `/projects/<dosya-adı>/` (OLD ile aynı).
- Yazı: dosya adı `YYYY-MM-DD-slug.md`. `slug` = tarih öneki silinmiş ad. URL `/blog/<date.getFullYear()>/<slug>/`. `src/utils/content.js` içinde tek `postUrl(post)` fonksiyonu; her yer bunu kullanır.

### 2.5 Hero Proje çözümü
- `src/data/site.js`: `heroProject: "/projects/taret/"` (yorum: "Gurur duyduğun projenin linkini yaz; ana sayfanın en üstünde gösterilir.").
- `getHeroProject(projects)`: linkteki slug'ı alır, eşleşen projeyi döndürür. Bulamazsa `throw new Error("heroProject bulunamadı: …")` (build kırılsın; sessizce boş bölüm çıkmasın).

---

## 3. Aşamalar

Her aşama: kod → `npm run build` → ilgili testler → tarayıcıda kontrol (`npm run dev`, Playwright veya Chrome MCP ile ekran görüntüsü) → commit (`feat: <aşama>`). `git push` ve uzak repo işlemleri **kullanıcı onayı olmadan yapılmaz**.

### Aşama 0 — Kurulum
1. `NEW` içinde `git init -b main`.
2. Bu belgeyi `NEW/docs/PLAN.md` olarak kopyala.
3. REF'ten kopyala: `package.json`, `astro.config.mjs`, `vitest.config.mjs`, `playwright.config.mjs`, `.prettierrc`, `.prettierignore`, `.gitignore`, `.vscode/settings.json`.
4. `package.json`: `name: "mozmen-dev"`, `author`, `repository` (`https://github.com/muhammetozmen/muhammetozmen.github.io`), `description` alanlarını kullanıcıya göre değiştir. Bağımlılık ekle: `@astrojs/rss`, `@astrojs/sitemap`. Sürümleri ekleme anında `npm view <paket> version` ile doğrula; REF'teki `astro` ana sürümüyle uyumlu olanı seç.
5. `astro.config.mjs`: `site: "https://mozmen.dev"`, `integrations: [react(), sitemap({ filter: (p) => !p.includes("/404") })]`, `redirects` (Aşama 6), REF'teki `vite.css` ayarı aynen.
6. `playwright.config.mjs`: OLD `playwright.config.js`'teki sistem Chromium mantığını ekle (`/usr/bin/chromium` varsa ve `CI` yoksa `launchOptions.executablePath`, `CHROMIUM_PATH` ile ezilebilir).
7. `public/`: OLD `assets/` klasörünü `public/assets/` olarak **birebir** kopyala (`assets/css`, `assets/js` hariç). `CNAME`, `robots.txt`, `favicon.png` ekle.
8. `npm install`.

**Bitti:** `npm run build` boş bir `src/pages/index.astro` ile hatasız; `git status` temiz commit.

### Aşama 1 — İskelet, dil, tema
1. REF'ten kopyala: `src/layouts/BaseLayout.astro`, `src/components/{Navbar.jsx,LanguageToggle.jsx,ThemeToggle.jsx,BackgroundIcons.jsx}`, `src/components/atoms/*`, `src/components/animations/Fade.jsx`, `src/contexts/*`, `src/utils/{language.js,media.js,videoPlayback.js}` (→ §1 ağacındaki adlara), `src/scripts/enhancements.js`, `src/styles/*`, `src/css/*` (→ `src/styles/`), §0.2'de izin verilen ikon klasörleri.
2. §2.2 dil mekanizmasını uygula. `LanguageToggle.jsx`: etiketler `TR` / `EN`, `aria-label` iki dilli.
3. `src/data/i18n.js` oluştur. REF `data.js` içindeki `nav`, `sections`, `buttons`, `footer`, `modal` anahtarlarını aynı adlarla kur; değerleri aşağıdaki tablodan al (OLD `_data/i18n.yml` öncelikli; yoksa REF metninin Türkçe çevirisi — bu çeviri bir arayüz etiketidir, içerik değildir):

   | Anahtar | tr | en | Kaynak |
   |---|---|---|---|
   | nav.home | Ana Sayfa | Home | OLD |
   | nav.projects | Projelerim | Projects | OLD |
   | nav.blog | Blog | Blog | yeni (K9) |
   | nav.portfolio | Portfolyom | Portfolio | OLD |
   | nav.documents | Belgelerim | Documents | OLD |
   | nav.about | Hakkımda | About | OLD |
   | nav.resume | CV | Resume | REF `resume` |
   | nav.skipToContent | İçeriğe geç | Skip to content | OLD `skip` |
   | sections.heroProject | Öne Çıkan Proje | Featured Project | OLD `featured` uyarlaması |
   | sections.education | Eğitim | Education | OLD about `dt` |
   | sections.certificates | Sertifikalar | Certificates | OLD documents.md |
   | sections.projects | Projeler ve Deneyim | Projects & Experience | REF uyarlaması |
   | sections.internships | Deneyim | Experience | OLD portfolio |
   | sections.latestPosts | Son Paylaşımlar | Recent Posts | OLD `recent_posts` |
   | sections.skills | Yetenekler | Skills | REF `skills` |
   | sections.contact | İletişim | Contact | REF |
   | buttons.* | REF'teki her buton için TR karşılık | | REF |
   | buttons.more | Daha fazla | More | OLD |
   | buttons.readPost | Yazıyı oku | Read post | yeni |
   | buttons.openPdf | PDF'i aç | Open PDF | yeni |
   | footer.rights | Tüm hakları saklıdır | All rights reserved | OLD |
   | resultLabel | Sonuç | Result | OLD |

4. `src/data/nav.js`: `[home "/", projects "/projects/", blog "/blog/", portfolio "/portfolio/", documents "/documents/", about "/about/"]`. Sol üstte REF'teki gibi ayrı `resume` linki (`/resume/`).
5. `Navbar.jsx`: REF'teki hash linkleri (`#nvidia` vb.) yerine `nav.js`'teki sayfa linkleri. Aktif link: `window.location.pathname` ilgili URL ile başlıyorsa `aria-current="page"` (Ana Sayfa tam eşleşme). Navbar'a `client:load` ile `pathname` prop'u geçir (SSR'de doğru sınıf için).
6. **Mobil menü:** REF `nav-link-desktop-only` sınıfıyla mobilde sayfa linklerini gizliyor; çok sayfalı sitede bu sayfaları erişilemez yapar. Mobilde (`navbar.scss` içindeki mobil breakpoint) `.links-wrapper` için `overflow-x: auto; flex-wrap: nowrap; scrollbar-width: none;` uygula, `nav-link-desktop-only` sınıfını kaldır. Tasarımın geri kalanına dokunma.
7. `BaseLayout.astro`: props `title {tr,en}`, `description {tr,en}`, `pathname`, `image?`, `noindex?`, `jsonLd?`. Head içeriğini `Seo.astro`'ya taşı (§Aşama 7). `Footer.astro` her sayfada `<main>` sonrasında. Favicon `/favicon.png`. Google Analytics bloğunu **sil** (OLD'da yok).
8. `src/pages/index.astro` geçici olarak yalnızca `<BaseLayout>` + bir başlık.

**Bitti:** Tema ve dil düğmesi çalışıyor; sayfa yenilenince tercih korunuyor; `?lang=en` ile açılış İngilizce; yüklenirken yanlış dil/tema görünmüyor; 375px'te menü yatay kayıyor ve sayfada yatay kaydırma yok.

### Aşama 2 — İçerik koleksiyonları ve veri dosyaları

1. `src/content.config.ts` (Astro content layer, `glob` loader). Ortak yardımcı: `const bi = z.object({ tr: z.string(), en: z.string() })`.
   - `projects`: `title: bi`, `summary: bi`, `date: z.coerce.date()`, `image?: string`, `tags: string[]` (varsayılan `[]`), `github?: url`, `demo?: url`, `featured: boolean` (varsayılan `false`), `ai_translated: boolean` (varsayılan `false`), `result?: bi`, `hero?: { impact: bi[], highlights: { title: bi, text: bi, image?: string }[], gallery: { src: string, alt: bi }[] }`.
   - `blog`: `title`, `summary`, `date`, `image?`, `category: z.enum(["teknik","genel"])`, `keywords: { tr: string, en: string }`, `ai_translated`.
   - `portfolio`: `title: bi`, `order: number`.
2. **Projeler** (`OLD/_projects/*.md` → `src/content/projects/`): 5 dosya (`browserapi`, `bu-site`, `mudek`, `taret`, `vishand`). Front matter'ı §2.1'e göre çevir (`description`→`summary`), gövdeye §2.3'ü uygula. OLD'da olmayan `date` yoksa ekleme; hepsinde var.
   - `bu-site.md`: metin olduğu gibi kopyalanır ama artık Jekyll'i anlatıyor. En üste `<!-- TODO(kullanıcı): Bu proje artık Astro sitesini anlatmalı; metni güncelle. -->` ekle ve `tags`/`github` değerlerine dokunma.
   - `taret.md` front matter'ına `hero` bloğu ekle:
     - `impact`: 4 madde, Lorem ipsum (REF `nvidiaExperience` karşılığı). `# PLACEHOLDER` yorumu.
     - `highlights`: 3 kart, `title` ve `text` Lorem ipsum, `image` sırasıyla `/assets/img/projects/turret/turet-1.png`, `turet-8.png`, `turet-11.png` (REF `nvidiaCaseStudies` karşılığı). `# PLACEHOLDER` yorumu.
     - `gallery`: `turet-1.png` … `turet-12.png` (12 öğe). `alt` değerleri `taret.md` gövdesindeki aynı görselin TR ve EN `alt` metinleri (gövdede her görsel iki kez geçer: TR blokta ve EN blokta).
3. **Blog** (`OLD/_posts/2026-05-21-fedora-nvidia-driver.md` → `src/content/blog/` aynı adla): `date: 2026-05-21` ekle (Jekyll tarihi dosya adından alıyordu), `category`, `keywords: { tr: <tr_keyword>, en: <en_keyword> }`.
4. **Portfolyo** (`OLD/_portfolio/` → `src/content/portfolio/`): yalnızca `competitions-and-startup.md` (order 2) ve `community-and-leadership.md` (order 3). `experience.md` veriye dönüşür (madde 6).
5. `src/data/site.js` (REF `data.js` kök alanlarının karşılığı):
   | Alan | Değer | Kaynak |
   |---|---|---|
   | `name` | `{ tr: "Muhammet Özmen", en: "Muhammet Özmen" }` | OLD `_config.yml` |
   | `seo.title` | `{ tr: "Muhammet Özmen \| Gömülü Sistemler ve Yapay Zekâ Mühendisi", en: "Muhammet Özmen \| Embedded Systems & AI Engineer" }` | OLD `index.md` title |
   | `seo.description` | OLD `_config.yml` `description` / `description_en` | OLD |
   | `seo.keywords` | OLD `_config.yml` `keywords` | OLD |
   | `heroSpecialties` | `{ tr: ["gömülü sistemler mühendisiyim", "yapay zekâ mühendisiyim", "bilgisayar mühendisiyim"], en: ["embedded systems engineer", "AI engineer", "computer engineer"] }` — Header'daki ön ek "Ben bir" / "I am a" ile birleşir; TR'de cümle akışını kontrol et, gerekirse ön eki boş bırak | OLD index/about |
   | `headerParagraph` | OLD `index.md` TR/EN ilk paragrafı (Markdown'sız düz metin) | OLD |
   | `heroProject` | `"/projects/taret/"` | K6 |
   | `contactEmail` | OLD `_data/links.yml` e-posta adresi | OLD |
   | `contactSubHeading` | OLD i18n `open_title` ("Yeni fırsatlara açığım" / "Open to work") | OLD |
   | `openToWork` | `true` (OLD `_data/profile.yml`); `false` ise `contactSubHeading` gizlenir | OLD |
   | `personalNote` | OLD `about.md` "Boş vakitlerimde video oyunu oynar, film izler ve çizim yaparım." cümlesi ve EN karşılığı | OLD |
   | `social` | OLD `links.yml`: GitHub, LinkedIn, YouTube, E-posta. İkonlar: `contactIcon/github.svg`, `linkedin.png`; YouTube ve e-posta için REF'te ikon yok → `src/images/contactIcon/youtube.svg` ve `mail.svg` olarak basit tek renkli SVG çiz (24×24, `currentColor`) | OLD + REF |
   | `cv` | `{ tr: "/assets/documents/cv-tr.pdf", en: "/assets/documents/cv-en.pdf" }` | OLD |
6. `src/data/experience.js` (REF `projects` dizisinin şeması: `title`, `position`, `para`, `imageSrc`, `date`, `description[]`, `url`). OLD `_portfolio/experience.md` içeriğinden 3 kayıt:
   1. Bahçeşehir Uğur Okulları — Robotik Kodlama Uzman Eğitmeni — Ekim 2026 – günümüz — 2 madde.
   2. Winton Yazılım ve İnovasyon — Stajyer Yazılım Mühendisi — Şubat – Temmuz 2025 — 3 madde. Son maddedeki MÜDEK linki: madde nesnesine `url: "/projects/mudek/"` alanı ekle, Modal bu alan varsa metni link yapar.
   3. Winton Yazılım ve İnovasyon — Yazılım Stajyeri, kısa dönem — Temmuz – Ağustos 2025 — 2 madde.
   - `date` dil bağımlı olduğu için `{tr,en}` nesnesi. `para` (kart özeti) = ilk maddenin kendisi (yeni metin yazma). `imageSrc`: `placeholders/logo.svg` + `// PLACEHOLDER: kurum logosu`. Metinleri **birebir** kopyala.
7. `src/data/education.js` (REF `education` şeması): 1 kayıt, OLD `about.md` "Eğitim" satırından: İskenderun Teknik Üniversitesi, Bilgisayar Mühendisliği Lisans, Ekim 2021 – Ağustos 2025, `description`: GNO 3,30/4,00 ve bitirme projesi (`url: "/projects/taret/"`). `imageSrc`/`workImg`: placeholder + yorum. REF'teki diğer 2 eğitim kaydı için placeholder **ekleme** (OLD'da eğitim zaten var; K3 yalnızca bölüm tamamen yoksa geçerli).
8. `src/data/certificates.js` (REF `publications` şeması: `title`, `subtitle`, `media`, `projectLink`, `type`): OLD `_includes/documents.md` içindeki 4 sertifika. `title` = TR/EN `<span>` metni, `subtitle` = yıl, `media` = `/assets/img/portfolio/certificate-*.png`, `projectLink` = PDF yolu, `type` = kısa etiket (`Teknofest`, `Berlitz`, `Mentörlük`, `Yarışma`; rozet rengi için `publications.scss` `data-type` kurallarını bu değerlere uyarla).
9. `src/data/skills.js` (REF `skills` şeması: `title`, `img`, `para`). OLD `about.md` "Teknik olarak" ve "Araçlar" satırlarından gruplar; yeni teknoloji ekleme:
   | title tr / en | para | ikon |
   |---|---|---|
   | Programlama / Programming | C, C++, Python | `skillsIcon/C_lang.png` |
   | Gömülü Donanım / Embedded Hardware | ESP8266, Raspberry Pi, NVIDIA Jetson Nano, Arduino, STM32 (ARM Cortex-M), FreeRTOS | `skillsIcon/CPU.svg` |
   | Haberleşme / Communication | UART, I2C, SPI, GPIO, MAVLink, MQTT, TCP/IP | `skillsIcon/code.svg` |
   | Görüntü İşleme / Computer Vision | OpenCV, YOLO, MediaPipe | `skillsIcon/OpenCV.png` |
   | Arayüz / Desktop UI | Qt (Widgets/QML) | `skillsIcon/code.svg` |
   | Yapay Zekâ / AI | LLM entegrasyonu, yerel modeller / LLM integration, local models | `skillsIcon/code.svg` |
   | Araçlar / Tools | Git, GitHub, Linux, Bash | `skillsIcon/code.svg` |
   Kullanılmayan REF ikonlarını (`ROS.png`, `isaacsim.png`, `airplane.svg`, `CAD.svg`) kopyalama.
10. `src/data/postCategories.js`: OLD `_data/post_categories.yml` birebir.
11. `src/utils/content.js`: `getProjects()` (tarihe göre yeni→eski), `getPosts()` (aynı), `postSlug`, `postUrl`, `getHeroProject` (§2.5).

**Bitti:** `npm run build` şema hatası vermiyor; `grep -rn "{%\|{{\|{#\|{:" src/content` boş.

### Aşama 3 — Ana sayfa (`src/pages/index.astro`)

Sıra REF `index.astro` ile aynı, araya OLD ana sayfasındaki "Son Paylaşımlar" girer:

`Header` → `HeroProject client:visible` → `Education client:visible` → `Certificates` → `Projects client:visible` → `LatestPosts` → `Skills` → (Footer layout'ta)

1. **Header.astro** (REF): "Merhaba, ben / Hi, I'm" + `name`; typewriter `heroSpecialties`; `headerParagraph`. Arka plan görseli: `src/images/placeholders/hero-bg.svg` + `// PLACEHOLDER: kendi kapak fotoğrafını src/images/hero.webp olarak koy ve import'u değiştir`. Butonlar: birincil "Öne çıkan projeyi gör" → `#hero-project`; ikincil "CV" → `/resume/`; üçüncül LinkedIn ve GitHub (`social`'dan).
2. **HeroProject.jsx** (REF `NVIDIA.jsx` uyarlaması; SCSS'i `NVIDIA.scss` → `heroProject.scss`, sınıf adlarında `nvidia-` → `hero-project-`). Veriyi `index.astro` `getHeroProject` ile çözüp prop olarak geçir (React adası koleksiyon okuyamaz; yalnızca düz JSON geçir).
   | REF alanı | Bizdeki kaynak |
   |---|---|
   | `sections.nvidia` başlık | `sections.heroProject` |
   | `nvidiaTime` alt başlık | proje `tags` ilk 3'ü + `date` yılı (ör. "YOLOv8 · Python · Arduino · 2025") |
   | `nvidiaLead` | bu paragrafı kaldır (`summary` zaten vitrin kartında; aynı metni iki kez basma) |
   | `featuredDemo.media` | proje `image` (video ise `ViewportVideo`, değilse `<img>`; `isVideoFile` ile) |
   | `featuredDemo.badge` | `i18n.sections.heroProject` |
   | `featuredDemo.title/description` | proje `title` / `summary` (vitrin bir karttır, K8 ile uyumlu) |
   | `nvidiaExperience` liste | `hero.impact` |
   | `featuredDemo.tags` | proje `tags` |
   | `nvidiaCaseStudies` kartları | `hero.highlights`; her kartta `link` = proje detay sayfası (`buttons.explore`) |
   | `nvidiaCarouselItems` galeri | `hero.gallery`; buton metni "Tüm görselleri gör (N)" / "View all N images" (N dinamik) |
   Ek: vitrinin altına "Projeyi incele" birincil butonu → `/projects/taret/`; `github` varsa GitHub butonu.
   Bölüm `id="hero-project"`.
3. **Education.jsx** (REF aynen): `data.education` → `src/data/education.js`. Modal `type="education"`.
4. **Certificates.astro** (REF `Publications.astro`): `id="certificates"`, kart görseli PNG, buton `buttons.openPdf` → PDF (`target="_blank"`). Sertifika PNG'leri dikey: `.background-media` için `background-position: top` (OLD'daki "16:10 kutu, üst kısım" kuralı).
5. **Projects.jsx** (REF `projects.jsx`): props `projects` (tüm projeler, kart verisi: `slug, title, summary, image, tags, github, demo, featured`) ve `experience`.
   - Varsayılan görünüm: `featured: true` olanlar **hero proje hariç** (aynı proje iki kez görünmesin).
   - "Tümünü göster" ile tüm projeler + "Deneyim" alt bölümü (`experience.js` kartları + Modal).
   - Kart: `tag` = `tags[0]`, `subtitle` = `tags.slice(1,4).join(" · ")`, `description` = `summary`, butonlar: "Detaylar" → `/projects/<slug>/`, varsa GitHub, Demo.
   - Bölüm sonuna `/projects/` sayfasına "Tüm projeler" linki.
   - `Modal.jsx`: `data.projects` yerine `experience` prop'u; `splitPosition` yerine doğrudan `position` ve `title` alanlarını kullan.
6. **LatestPosts.astro** (yeni, REF `.projects-grid` + `.project-card` sınıflarını kullanır, yeni CSS yazma): son 3 yazı `PostCard` ile + "Daha fazla ››" → `/blog/`.
7. **Skills.astro** (REF aynen) → `skills.js`.
8. **Footer.astro** (REF): başlık `sections.contact`; `openToWork` ise `contactSubHeading`; `personalNote`; e-posta; sosyal ikonlar; "Made by 🦆" satırını **sil** (REF'in kişisel imzası); telif satırı: `© <ilk-yıl>–<yıl> Muhammet Özmen. Tüm hakları saklıdır.` (ilk yıl: OLD git geçmişindeki ilk commit yılı; bulunamazsa yalnızca içinde bulunulan yıl).

**Bitti:** Ana sayfa REF ile yan yana ekran görüntüsünde aynı düzende (REF'i `cd REF && npm run dev -- --port 4400` ile aç); hero proje Taret; `heroProject`'i `/projects/vishand/` yapınca vitrin değişiyor (sonra geri al); Taret "Projeler" bölümünde tekrar çıkmıyor.

### Aşama 4 — Proje sayfaları
1. `projects/index.astro`: başlık `nav.projects` (REF `h2` stili, sayfa başında `h1` olarak); OLD `pages/projects.md` giriş cümlesi ("Yaptığım yazılım ve donanım projeleri."); tüm projeler `ProjectCard.astro` ızgarasında (REF `.projects-grid`). Kartta `summary` görünür.
2. `projects/[slug].astro` + `EntryLayout.astro`:
   - `h1` iki dilli başlık; `AiNote` (`ai_translated` ise, yalnızca `lang="en"`: OLD metni aynen); `result` varsa "Sonuç:" satırı; etiketler REF `.project-tag`/`.nvidia-tag` pill stiliyle; GitHub/Demo butonları REF `.project-link-btn`.
   - `summary` **basılmaz** (K8). `BaseLayout description` = `summary`.
   - Gövde `<article class="entry-content">` içinde `<Content />`.
   - `src/styles/content.scss` (yeni): Markdown gövdesi için tipografi. Yalnızca REF değişkenlerini kullan (`--text-primary`, `--text-secondary`, `--border-subtle`, `--card-bg`, `--accent-blue`, Montserrat). Kapsam: `h2–h4`, `p`, `ul/ol`, `a`, `code/pre` (koyu temada okunur), `img` (max-width 100%, `border-radius` REF kartlarıyla aynı), `table`, `blockquote`. Renk icat etme.

**Bitti:** 5 proje sayfası 200; her birinde tek `h1`; özet metni detay sayfasında görünmüyor; Taret'teki 12 görsel ve tez PDF linki çalışıyor.

### Aşama 5 — Blog
1. `blog/index.astro`: OLD `pages/writing.md` yapısı, REF stiliyle:
   - Arama kutusu (`#post-search`, REF input/pill stili) + gömülü `#post-index` JSON. Dizin alanları: `url, title {tr,en}, keywords {tr,en}, text {tr,en}`. `text`: render edilmiş HTML'i `<div lang="en"` ile ikiye böl (OLD yöntemi), HTML etiketlerini sil. Kategoriler `postCategories.js` sırasıyla; boş kategori gizli; her kategoride `PostCard` ızgarası; `#no-results` notu.
   - `src/scripts/search.js`: OLD `assets/js/site.js` satır 87–130 mantığını birebir taşı (puan: anahtar kelime 100, başlık 50, metin 1; Türkçe karakter ve harf büyüklüğü normalize; tüm sözcükler eşleşmeli). Filtreleme kart öğelerinde `hidden` ile.
2. `blog/[year]/[slug].astro`: `EntryLayout` ile; tarih `dd.mm.yyyy`; `summary` basılmaz; JSON-LD `BlogPosting`.
3. `PostCard.astro`: REF `.project-card`; `tag` = kategori adı; `subtitle` = tarih; `description` = `summary`; buton `buttons.readPost`.

**Bitti:** `/blog/` ve `/blog/2026/fedora-nvidia-driver/` 200; aramada "nvidia" yazınca yazı kalıyor, "xyz" yazınca `#no-results` görünüyor; "surucu" yazınca (ü'süz) yazı bulunuyor.

### Aşama 6 — Diğer sayfalar ve yönlendirmeler
1. `portfolio.astro`: OLD `pages/portfolio.md` yapısı:
   - Üstte bölüm atlama linkleri (REF `.nav-pill` görünümü).
   - Bölüm sırası: (1) **Deneyim** = `experience.js` (REF `Card` + `Modal`, `Projects.jsx` içindeki deneyim ızgarasını ayrı `Experience.jsx` bileşenine çıkar ve iki yerde kullan), (2–3) `portfolio` koleksiyonu `order`'a göre, (4) **Belgeler** = `Certificates.astro` (başlıksız varyant, prop `showHeading={false}`) + `/documents/` linki.
   - Bölümler `<details open>` (OLD davranışı); `#hash` ile gelinince ilgili `<details>` açılır (OLD `site.js` satır 132–145, `src/scripts/enhancements.js`'e ekle).
   - `src/styles/portfolio.scss`: `.when` (REF `--text-muted`, küçük punto), `.pics` (REF kart görsel stiliyle yatay ızgara), `details/summary` başlıkları REF `h2` stiliyle.
2. `documents.astro`: `Certificates.astro` + `id="certificates"` alt başlık adresi korunur.
3. `about.astro`: OLD `pages/about.md` metni **birebir** (TR/EN). Düzen: REF `.section > .container`; solda portre (`me-light.png` / `me-dark.png`, tema seçicisi `html[data-theme="dark"]` ile biri görünür), sağda paragraf; altında `dl` REF kart görünümünde (`src/styles/about.scss`). Linkler `/projects/taret/`, `/portfolio/`, CV PDF'leri.
4. `resume.astro` (REF): iki `<iframe>` — `lang="tr"` → `cv-tr.pdf`, `lang="en"` → `cv-en.pdf` (CSS gizlenen dil iframe'ini zaten gizler; `loading="lazy"`). Altına iki PDF için indirme linkleri.
5. `404.astro` (REF): metin OLD `pages/404.md`. `noindex`.
6. Yönlendirmeler (`astro.config.mjs` `redirects`): `"/writing": "/blog"`, `"/writing/[year]/[slug]": "/blog/[year]/[slug]"`. Build sonrası `dist/writing/2026/fedora-nvidia-driver/index.html` var mı kontrol et; dinamik yönlendirme üretilmediyse bu tek yazı için açık giriş ekle ve yoruma `// shortcut: yeni yazılar için gerekmez, yalnızca OLD'daki adresler` yaz.
7. OLD'daki `drawings` sayfası **taşınmaz** (OLD'da yayında değildi, içeriği yok). README'de "Taşınmayanlar" altında not et.

**Bitti:** Menüdeki her link 200; her sayfada tek `h1`; aktif menü öğesi doğru; `/portfolio/#documents` açılınca Belgeler bölümü açık ve görünür.

### Aşama 7 — SEO, RSS, sitemap, llms.txt, resim görüntüleyici
1. `Seo.astro`: REF BaseLayout head meta'ları + OLD `_includes/head.html`: `description`, `keywords` (sayfa > `site.seo.keywords`), `canonical`, `hreflang` (`tr` = canonical, `en` = canonical + `?lang=en`, `x-default` = canonical), OG (`og:image` varsayılan `/assets/img/og-card.png`; proje/yazıda `image`), Twitter card, JSON-LD (ana sayfa `WebSite` + `Person` [`sameAs` = `social` URL'leri], yazı `BlogPosting`). JSON-LD'ye yalnızca sayfada olan bilgi girer. `noindex` 404'te.
2. `feed.xml.js` (`@astrojs/rss`): adres `/feed.xml` (OLD ile aynı), öğe başlığı TR, `description` TR `summary`, link `postUrl`. Footer'a RSS linki ekle.
3. Sitemap: `@astrojs/sitemap` (Aşama 0); `robots.txt`'te `Sitemap: https://mozmen.dev/sitemap-index.xml`.
4. `llms.txt.js`: OLD `llms.txt` şablonunun Astro karşılığı (site adı, EN açıklama, sayfa listesi `nav.js`'ten, son 10 yazı, RSS).
5. `src/scripts/viewer.js`: OLD `site.js` satır 30–85. Kapsam: `.entry-content` ve `.pics` içindeki görseller (OLD `#left` yerine). Hariçler aynı. Overlay stili REF `modal.scss` değişkenleriyle (`src/styles/viewer.scss`, kısa).
6. `enhancements.js` sonunda `search.js` ve `viewer.js` ilgili eleman varsa çalışır (ayrı `<script>` import'ları da olur; en kısa olanı seç).

**Bitti:** `dist/feed.xml` geçerli XML; `dist/sitemap-index.xml` var ve 404 içermiyor; `dist/llms.txt` var; Taret sayfasında görsele tıklayınca görüntüleyici açılıyor, Esc ile kapanıyor.

### Aşama 8 — Testler ve CI
1. `tests/unit/content.test.js` (REF `data.test.js` uyarlaması, Vitest):
   - `src/data/*.js` içindeki her `{tr,en}` nesnesinde iki dil de dolu.
   - Veri ve front matter'daki her `/assets/...` yolu `public/` altında var.
   - `heroProject` mevcut bir projeye çözülüyor.
   - `postSlug("2026-05-21-fedora-nvidia-driver")` → `"fedora-nvidia-driver"`.
   - Arama normalize fonksiyonu: `"Sürücü"` ve `"surucu"` aynı sonucu veriyor (fonksiyonu `search.js`'ten export et).
2. `tests/e2e/smoke.spec.js` (REF smoke + OLD testlerinden):
   - Her sayfa (`/`, `/projects/`, 5 proje, `/blog/`, yazı, `/portfolio/`, `/documents/`, `/about/`, `/resume/`) 200 ve konsol hatası yok; tek `h1`.
   - Dil: düğmeye basınca EN görünür, yenileyince kalır; `?lang=en` çalışır; `locale: "en-US"` ile ilk açılış EN.
   - Tema: düğme + kalıcılık.
   - Hero proje bölümünde Taret başlığı; galeri butonu 12 görsel açıyor.
   - Proje kartında özet görünür, proje detay sayfasında aynı özet metni **görünmez**.
   - Blog araması (Aşama 5 ölçütleri).
   - `/writing/2026/fedora-nvidia-driver/` → `/blog/2026/fedora-nvidia-driver/`.
   - 375px: `scrollWidth <= clientWidth`, menü linkleri erişilebilir.
   - Not: Görseller `loading="lazy"`; `naturalWidth` için `expect.poll` kullan. İki dilli metinde `:visible` filtrele (OLD CLAUDE.md §12).
3. `package.json` scriptleri REF'teki gibi: `test` (vitest), `test:e2e` (build + playwright).
4. `.github/workflows/deploy.yml` (REF uyarlaması): tetikleyici `push: main`, `pull_request`, `workflow_dispatch`; adımlar `npm ci` → `npm test` → `npx playwright install --with-deps chromium` → `npm run test:e2e` → `upload-pages-artifact` (`dist/`) → `deploy-pages` (yalnızca `main`). `GATSBY_GA_MEASUREMENT_ID` satırlarını sil. Action sürümlerini REF'teki gibi bırak. `pr-check.yml` REF'ten, branch `main`.

**Bitti:** `npm test` ve `npm run test:e2e` yeşil; çıktıyı kullanıcıya göster.

### Aşama 9 — Belgeler ve teslim
1. `README.md` (TR): teknoloji, `npm run dev/build/test/test:e2e`, §1 ağacının kısa hali, **İçerik ekleme** tarifleri:
   - Proje: `src/content/projects/<slug>.md` şablonu (front matter + iki dil bloğu).
   - Yazı: `src/content/blog/YYYY-MM-DD-slug.md`.
   - Hero proje değiştirme: `src/data/site.js` → `heroProject`; projeye `hero:` bloğu ekle.
   - Deneyim / eğitim / sertifika / yetenek: ilgili `src/data/*.js`.
   - Placeholder listesi: `grep -rn "PLACEHOLDER" src` komutu.
   - Taşınmayanlar: Çizimler sayfası.
   - Yayın: GitHub Settings → Pages → Source: GitHub Actions; DNS `mozmen.dev` (OLD CLAUDE.md §10 adımları).
2. `.claude/CLAUDE.md`: ajanlar için 40 satırı geçmeyen rehber (mimari kararlar K1–K11, dil mekanizması §2.2, içerik dönüşüm kuralları, test komutları, onay gerektiren işler: push, DNS, yeni bağımlılık, yeni içerik türü). Yazdıktan sonra `agnix .` çalıştır ve uyarıları raporla.
3. Kullanıcıya rapor: tamamlanan aşamalar, test çıktıları, `PLACEHOLDER` listesi (`grep` çıktısı), açık TODO'lar (`bu-site.md`), push için onay sorusu.

---

## 4. Placeholder özeti (K3 uyarınca Lorem ipsum / nötr görsel)

| Yer | Dosya |
|---|---|
| Hero kapak fotoğrafı | `src/images/placeholders/hero-bg.svg` (Header.astro import'u) |
| Hero proje etki maddeleri (4) | `src/content/projects/taret.md` → `hero.impact` |
| Hero proje alt kartları (3) | `src/content/projects/taret.md` → `hero.highlights` |
| Eğitim kurum görseli/logosu | `src/data/education.js` |
| Deneyim kurum logoları | `src/data/experience.js` |

Bunların dışında Lorem ipsum kullanma. Başka bir boşluk görürsen kullanıcıya sor.

## 5. Doğrulama (uçtan uca)

```bash
cd /home/ozmen/Development/website-astro
npm run build                       # hatasız
npm test                            # vitest yeşil
npm run test:e2e                    # playwright yeşil
grep -rn "{%\|{{ '" src/content     # boş
grep -rn "zh\b\|Steven\|stevenf7\|nvidia-" src --include=*.{js,jsx,astro,scss} | grep -v "fedora-nvidia"   # REF artığı kalmamalı (NVIDIA yazısı geçerli içerik olabilir; tek tek bak)
grep -rn "PLACEHOLDER" src          # yalnızca §4'teki yerler
npm run dev                         # tarayıcıda: TR/EN, açık/koyu, 375px ve 1440px ekran görüntüleri
```
Ana sayfayı REF ile yan yana karşılaştır (aynı genişlikte iki ekran görüntüsü).

## 6. Önerilen iyileştirmeler (kullanıcı onaylarsa ayrı iş olarak)

1. **Montserrat'ı yerel barındır** (`@fontsource/montserrat`): REF Google Fonts'tan çekiyor; yerel barındırma ziyaretçi IP'sini Google'a göndermez (KVKK) ve daha hızlı.
2. **Bootstrap'ı kırp**: REF tüm `bootstrap.min.css`'i yüklüyor; kullanılan birkaç sınıf SCSS'e alınıp bağımlılık silinebilir.
3. **Görsel optimizasyonu**: `public/assets/img` görselleri `src/assets`'e taşınıp Astro `<Image>` ile WebP/boyut üretilebilir (şimdilik yollar OLD ile aynı kalsın diye `public/`'te).
4. **CV PDF'lerini yeniden dışa aktar**: OLD notuna göre PDF'lerde ölü `muhammetozmen.org` adresi var.
