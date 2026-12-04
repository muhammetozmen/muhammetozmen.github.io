# Muhammet Özmen · Kişisel Site

Astro ile üretilen, iki dilli (Türkçe / İngilizce) kişisel site. Yayın adresi: `https://mozmen.dev`.

Bu site, Ji Yuan (Steven) Feng'in [stevenf7/stevenf7.github.io](https://github.com/stevenf7/stevenf7.github.io) (MIT) deposundan ilham alınarak oluşturulmuştur; kodun bir kısmı o depodan uyarlanmıştır. Telif satırı için [LICENSE](LICENSE) dosyasına bakın.

## Teknoloji

- Astro 5 (statik çıktı) + React adaları (`client:visible`, `client:load`)
- SCSS + Bootstrap, açık/koyu tema
- İçerik: `src/content/` (Markdown koleksiyonları) ve `src/data/` (yapılandırılmış veri)
- Testler: Vitest (içerik kontrolleri), Playwright (duman testleri)

## Çalıştırma

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # dist/
npm test             # Vitest içerik testleri
npm run test:e2e     # build + Playwright duman testleri (sistem Chromium: CHROMIUM_PATH ile değişir)
```

## Dizin yapısı (kısa)

```
src/
  content/
    projects/   # <slug>.md  -> /projects/<slug>/
    blog/       # YYYY-MM-DD-<slug>.md -> /blog/<yıl>/<slug>/
    portfolio/  # yarışmalar ve topluluk bölümleri (order ile sıralı)
    pages/      # about.md -> /about/
  data/         # site.js, i18n.js, nav.js, education.js, experience.js, certificates.js, skills.js, postCategories.js
  components/   # .astro (statik) ve .jsx (React adaları)
  pages/        # rotalar
  layouts/, utils/, scripts/, styles/
public/         # assets/ (görseller, PDF'ler), CNAME, robots.txt, favicon.png
```

## İçerik ekleme

**Proje** — `src/content/projects/<slug>.md`:

```markdown
---
title: { tr: "Proje adı", en: "Project name" }
summary: { tr: "Kartlarda görünen kısa özet.", en: "Short summary shown on cards." }
date: 2026-01-01
image: /assets/img/thumbs/<slug>.webp
tags: [Python, Arduino]
featured: true            # ana sayfada "Projeler ve Deneyim" içinde görünür
github: https://github.com/...
ai_translated: false
---
<div lang="tr">

Türkçe içerik.

</div>
<div lang="en">

English content.

</div>
```

**Yazı** — `src/content/blog/YYYY-MM-DD-<slug>.md`: aynı yapı; ek olarak `category: teknik|genel` ve `keywords: { tr: "...", en: "..." }`.

**Öne çıkan proje (hero)** — `src/data/site.js` içinde `heroProject: "/projects/<slug>/"`. Projeye `hero:` bloğu eklenmeli (`impact`, `highlights`, `gallery`); yoksa build hata verir.

**Deneyim, eğitim, sertifika, yetenek** — `src/data/experience.js`, `education.js`, `certificates.js`, `skills.js`.

**Çizimler** — ayrı sayfa yok; menüdeki "Çizimlerim" bağlantısı ve footer bağlantısı Instagram profiline gider (`src/data/nav.js` içindeki `url`, `src/data/site.js` içindeki `drawingsLink`).

## Placeholder'lar

Eksik içerikler `PLACEHOLDER` yorumuyla işaretli:

```bash
grep -rn "PLACEHOLDER" src
```

Kapak görseli (`src/components/Header.astro`) ve bazı hero metinleri henüz kullanıcı içeriği değil.

## Yayın

1. GitHub → Settings → Pages → Source: **GitHub Actions**.
2. Custom domain: `public/CNAME` (`mozmen.dev`); DNS kayıtları GitHub Pages dokümantasyonuna göre.
3. `main` dalına push: önce testler, sonra yayın.

## Lisans

Kaynak kodu MIT lisanslıdır (Ji Yuan (Steven) Feng'in referans deposundan uyarlanan kısımlar dahil). Kişisel içerik (görseller, CV, yazılar) tüm hakları saklıdır; bkz. [LICENSE](LICENSE).
