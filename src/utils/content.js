// İçerik yardımcıları: sıralama, adresler, hero proje çözümü. Adresler yalnızca burada üretilir.
import { getCollection } from "astro:content"
import { heroProject } from "../data/site"

const newestFirst = (a, b) => b.data.date.valueOf() - a.data.date.valueOf()

export const getProjects = async () => (await getCollection("projects")).sort(newestFirst)
export const getPosts = async () => (await getCollection("blog")).sort(newestFirst)

export const projectUrl = (project) => `/projects/${project.id}/`

// Dosya adı YYYY-MM-DD-slug.md -> slug
export const postSlug = (post) => post.id.replace(/^\d{4}-\d{2}-\d{2}-/, "")
export const postUrl = (post) => `/blog/${post.data.date.getUTCFullYear()}/${postSlug(post)}/`

// heroProject ("/projects/<slug>/") ayarını projeye çözer; bulunamazsa build'i kırar.
export const getHeroProject = (projects) => {
  const slug = heroProject.split("/").filter(Boolean).pop()
  const found = projects.find((p) => p.id === slug)
  if (!found || !found.data.hero) {
    throw new Error(`heroProject bulunamadı ya da 'hero:' bloğu yok: ${heroProject}`)
  }
  return found
}

export const formatDate = (date) =>
  `${String(date.getUTCDate()).padStart(2, "0")}.${String(date.getUTCMonth() + 1).padStart(2, "0")}.${date.getUTCFullYear()}`
