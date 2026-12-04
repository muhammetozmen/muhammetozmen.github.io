// İçerik kontrolleri: iki dil dolu mu, görsel yolları var mı, arama normalizasyonu doğru mu.
import { describe, it, expect } from "vitest"
import { existsSync } from "node:fs"
import { join } from "node:path"
import * as site from "../../src/data/site.js"
import * as i18n from "../../src/data/i18n.js"
import { certificates } from "../../src/data/certificates.js"
import { skills } from "../../src/data/skills.js"
import { education } from "../../src/data/education.js"
import { experience } from "../../src/data/experience.js"
import { fold, score } from "../../src/utils/search.js"

// Bilingual nesneleri (tr/en) bul ve iki dilin de dolu olduğunu doğrula.
const bilingualLeaves = (value, path = "") => {
  if (value && typeof value === "object" && !Array.isArray(value) && ("tr" in value || "en" in value)) {
    return [[path, value]]
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => bilingualLeaves(v, `${path}.${k}`))
  }
  return []
}

describe("iki dilli alanlar", () => {
  it("i18n ve site verisinde tr ve en dolu", () => {
    for (const [path, obj] of [...bilingualLeaves(i18n, "i18n"), ...bilingualLeaves(site, "site")]) {
      expect(obj.tr?.toString().trim(), path).toBeTruthy()
      expect(obj.en?.toString().trim(), path).toBeTruthy()
    }
  })
  it("eğitim, deneyim, sertifika ve yetenek verisinde tr ve en dolu", () => {
    for (const list of [education, experience, certificates, skills]) {
      for (const item of list) {
        for (const [path, obj] of bilingualLeaves(item, "item")) {
          if (Array.isArray(obj)) continue
          expect(obj.tr, path).toBeTruthy()
          expect(obj.en, path).toBeTruthy()
        }
      }
    }
  })
})

describe("görsel yolları", () => {
  it("sertifika PDF ve önizlemeleri public/ altında var", () => {
    for (const c of certificates) {
      expect(existsSync(join("public", c.projectLink)), c.projectLink).toBe(true)
      expect(existsSync(join("public", c.media)), c.media).toBe(true)
    }
  })
  it("CV PDF'leri public/ altında var", () => {
    expect(existsSync(join("public", site.cv.tr))).toBe(true)
    expect(existsSync(join("public", site.cv.en))).toBe(true)
  })
})

describe("arama normalizasyonu", () => {
  it("Türkçe karakter ve büyük/küçük harf farkını yok sayar", () => {
    expect(fold("Sürücü")).toBe(fold("surucu"))
    expect(fold("İSKENDERUN")).toBe(fold("iskenderun"))
  })
  it("tüm sözcükler eşleşmeden puan vermez", () => {
    const post = { kw: "nvidia fedora", title: "fedora rehberi", body: "" }
    expect(score(post, ["nvidia", "xyz"])).toBe(0)
    expect(score(post, ["nvidia", "fedora"])).toBeGreaterThan(0)
  })
})

describe("menü ve bağlantılar", () => {
  it("her menü adresi geçerli: iç yollar / ile başlar, dış adresler http(s) ile", async () => {
    const { navItems } = await import("../../src/data/nav.js")
    for (const item of navItems) {
      if (item.external) expect(item.url, item.key).toMatch(/^https:\/\//)
      else expect(item.url, item.key).toMatch(/^\/[^/]*/)
    }
  })
})

describe("yazı dosyaları", () => {
  it("blog klasöründeki her .md ya _ ile başlar ya da YYYY-MM-DD-slug.md biçimindedir", async () => {
    const { readdirSync } = await import("node:fs")
    for (const f of readdirSync("src/content/blog").filter((f) => f.endsWith(".md"))) {
      if (f.startsWith("_")) continue
      expect(f, f).toMatch(/^\d{4}-\d{2}-\d{2}-.+\.md$/)
    }
  })
})
