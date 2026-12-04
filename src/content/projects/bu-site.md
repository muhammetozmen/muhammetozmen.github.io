---
title:
  tr: Kişisel Web Sitesi
  en: Personal Website
summary:
  tr: Astro ile üretilen, iki dilli portfolyo ve yazı sitesi. Markdown koleksiyonları, React adaları, arama, RSS ve Playwright testleriyle GitHub Actions üzerinden yayınlanır.
  en: A bilingual portfolio and writing site built with Astro. Markdown collections, React islands, search, RSS, and Playwright tests, published through GitHub Actions.
date: 2026-11-01
image: /assets/img/thumbs/bu-site.jpg
tags:
- Astro
- React
- SCSS
- Vitest
- Playwright
- GitHub Actions
github: https://github.com/muhammetozmen/muhammetozmen.github.io
---
<div lang="tr">

## Amaç

Portfolyomu ve yazılarımı tek yerde, bakımı kolay bir yapıda yayınlamak.

## Özellikler

- **Tek dosyada iki dil.** Her yazının ve projenin Türkçe ve İngilizce metni aynı Markdown dosyasında durur. Dil düğmesi adresi değiştirmeden görünen bloğu değiştirir.
- **Açık ve koyu tema.** Sayfa çizilmeden önce uygulanır; yanlış temanın bir an görünmesi engellenir.
- **Tipli içerik.** Projeler, yazılar ve portfolyo bölümleri Astro içerik şemalarıyla doğrulanır; eksik alan build'i durdurur.
- **Arama ve RSS.** Yazılar Türkçe karakter farkını yok sayarak aranır; `/feed.xml` ile RSS yayınlanır.
- **Testli yayın.** Vitest içerik testleri ve Playwright duman testleri GitHub Actions'ta çalışır; testler geçmeden yayın yapılmaz.

</div>
<div lang="en">

## Purpose

To publish my portfolio and writing in one place, in a structure that needs as little maintenance as possible.

## Features

- **Two languages in one file.** The Turkish and English text of each project and post lives in the same Markdown file. The language button swaps the visible block without changing the address.
- **Light and dark theme.** Applied before the first paint, so the wrong theme never flashes.
- **Typed content.** Projects, posts and portfolio sections are validated by Astro content schemas; a missing field stops the build.
- **Search and RSS.** Posts can be searched ignoring Turkish character differences; RSS is published at `/feed.xml`.
- **Tested deploys.** Vitest content tests and Playwright smoke tests run in GitHub Actions; nothing is published unless they pass.

</div>
