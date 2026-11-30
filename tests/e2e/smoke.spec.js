// Duman testleri: her ana sayfa yükleniyor, tek h1 var, konsolda hata yok, eski /writing adresi yönleniyor.
import { test, expect } from "@playwright/test"

const pages = ["/", "/projects/", "/projects/taret/", "/blog/", "/portfolio/", "/documents/", "/about/", "/resume/", "/drawings/"]

for (const path of pages) {
  test(`${path} yüklenir, tek h1 ve konsol hatası yok`, async ({ page }) => {
    const errors = []
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()) })
    const res = await page.goto(path)
    expect(res.status()).toBe(200)
    await expect(page.locator("h1")).toHaveCount(1)
    expect(errors).toEqual([])
  })
}

test("eski /writing adresi /blog'a yönlenir", async ({ page }) => {
  await page.goto("/writing/2026/fedora-nvidia-driver/")
  await expect(page).toHaveURL(/\/blog\/2026\/fedora-nvidia-driver\/?$/)
})

test("blog araması Türkçe karakter farkını yok sayar", async ({ page }) => {
  await page.goto("/blog/")
  await page.fill("#post-search", "surucu")
  await expect(page.locator("[data-url]:visible")).toHaveCount(1)
  await page.fill("#post-search", "xyzxyz")
  await expect(page.locator("#no-results")).toBeVisible()
})

test.use({ locale: "tr-TR" })

test("dil düğmesi İngilizceye geçirir ve tercihi saklar", async ({ page }) => {
  await page.goto("/")
  await page.locator(".language-toggle").click()
  await page.reload()
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
})
