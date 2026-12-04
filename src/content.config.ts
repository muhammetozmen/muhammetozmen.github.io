// İçerik şemaları. Yeni alan eklemek için ilgili z.object'e yaz; build, şemaya uymayan front matter'da hata verir.
import { defineCollection, z } from "astro:content"
import { glob } from "astro/loaders"

// Çevrilen her alan { tr, en } biçimindedir.
const bi = z.object({ tr: z.string(), en: z.string() })

const projects = defineCollection({
  loader: glob({ pattern: ["*.md", "!_*.md"], base: "./src/content/projects" }), // _ ile başlayan şablonlar hariç
  schema: z.object({
    title: bi,
    summary: bi, // yalnızca kartlarda görünür
    date: z.coerce.date(),
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
    featured: z.boolean().default(false),
    ai_translated: z.boolean().default(false),
    result: bi.optional(),
    // Hero Proje olarak seçilirse (src/data/site.js -> heroProject) ana sayfa vitrini bu alanları kullanır.
    hero: z
      .object({
        impact: z.array(bi),
        highlights: z.array(z.object({ title: bi, text: bi, image: z.string().optional() })),
        gallery: z.array(z.object({ src: z.string(), alt: bi })),
      })
      .optional(),
  }),
})

const blog = defineCollection({
  loader: glob({ pattern: ["*.md", "!_*.md"], base: "./src/content/blog" }), // _ ile başlayan şablonlar hariç
  schema: z.object({
    title: bi,
    summary: bi, // yalnızca kartlarda görünür
    date: z.coerce.date(),
    image: z.string().optional(),
    category: z.enum(["teknik", "genel"]),
    keywords: bi,
    ai_translated: z.boolean().default(false),
  }),
})

const portfolio = defineCollection({
  loader: glob({ pattern: ["*.md", "!_*.md"], base: "./src/content/portfolio" }), // _ ile başlayan şablonlar hariç
  schema: z.object({ title: bi, order: z.number() }),
})

// Tek seferlik sayfalar (ör. Hakkımda). Dosya: src/content/pages/<slug>.md
const pages = defineCollection({
  loader: glob({ pattern: ["*.md", "!_*.md"], base: "./src/content/pages" }), // _ ile başlayan şablonlar hariç
  schema: z.object({ title: bi, description: bi }),
})

export const collections = { projects, blog, portfolio, pages }
