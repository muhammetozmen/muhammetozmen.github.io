# Ajan rehberi: mozmen.dev (Astro)

Tek doğru kaynak. Kararlar burada; eksik ya da çelişen kararda kullanıcıya sor.

## Mimari (değişmez)
- Astro 5 statik çıktı; React adaları yalnızca etkileşim için (`client:visible`/`client:load`).
- Dil: her çevrilen alan `{ tr, en }`. Görünürlük CSS ile (`html[lang]` + `body [lang]`); URL dil değişince değişmez. Dil `localStorage.lang` + `?lang=` ile.
- Tema: `localStorage.theme`, yoksa `prefers-color-scheme`.
- Adresler yalnızca `src/utils/content.js` içinde: `projectUrl`, `postUrl`. Yazı adresi `/blog/<yıl>/<slug>/`.
- Hero proje `src/data/site.js` içindeki `heroProject` ile seçilir; `hero:` bloğu yoksa build hata verir.
- Özet (`summary`) yalnızca kartlarda görünür; detay sayfasında basılmaz, `meta description` olur.

## Kurallar
- Yeni içerik türü, yeni bağımlılık, DNS, `git push`, `main` birleştirme: kullanıcı onayı.
- Ham modül görseli veri dosyasında `resolveAsset(...)` ile URL'ye çevrilir (`src/utils/i18n.js`).
- Kart ızgaraları: projeler 2 sütun, diğerleri 3 sütun (`src/styles/mains.scss`). `gap` `!important`; sub-pixel satır kırılmasına karşı genişlikte pay bırakılır.
- Yeni görsel: `src/images/<konu>/` veya `public/assets/`. Üçüncü taraf logo/banner için kaynak URL'yi dosya yorumuna yaz.
- Placeholder: `// PLACEHOLDER:` yorumu; `grep -rn PLACEHOLDER src` ile listelenir.

## Komutlar
- `npm run dev` · `npm run build` · `npm test` (Vitest) · `npm run test:e2e` (build + Playwright).
- E2E önce `dist/` ister; dev sunucusu açıkken 4321 portu çakışır: önce kapat.
- Commit: kullanıcı istemedikçe atma; gerekirse kısa Türkçe özet.
