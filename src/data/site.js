// Site geneli bilgiler: ad, SEO, hero metinleri, hero proje seçimi, iletişim. Çoğu içerik güncellemesi buradan başlar.
import githubIcon from "../images/contactIcon/github.svg"
import linkedinIcon from "../images/contactIcon/linkedin.png"
import youtubeIcon from "../images/contactIcon/youtube.svg"
import mailIcon from "../images/contactIcon/mail.svg"

export { SITE_URL } from "./siteUrl.js"

// Gurur duyduğun projenin linkini yaz; ana sayfanın en üstünde (Öne Çıkan Proje) gösterilir.
// Projenin front matter'ında `hero:` bloğu olmalı (bkz. src/content/projects/taret.md).
export const heroProject = "/projects/taret/"

export const name = { tr: "Muhammet Özmen", en: "Muhammet Özmen" }

export const seo = {
  title: {
    tr: "Muhammet Özmen | Gömülü Sistemler ve Yapay Zekâ Mühendisi",
    en: "Muhammet Özmen | Embedded Systems & AI Engineer",
  },
  description: {
    tr: "Muhammet Özmen: gömülü sistemler ve bilgisayar mühendisi. Portfolyo, projeler ve yazılar.",
    en: "Muhammet Özmen: embedded systems and computer engineer. Portfolio, projects and writing.",
  },
  keywords:
    "Muhammet Özmen, gömülü sistemler, embedded systems, bilgisayar mühendisi, computer engineer, portfolyo, portfolio, Jetson Nano, Raspberry Pi, Qt, Python, C++, Teknofest",
  defaultImage: "/assets/img/og-card.png",
}

export const heroPrefix = { tr: "Ben bir", en: "I am" }
export const heroGreeting = { tr: "Merhaba, ben", en: "Hi, I'm" }
export const heroSpecialties = {
  tr: ["gömülü sistemler mühendisiyim", "yapay zekâ mühendisiyim", "yazılım mühendisiyim", "otomasyon mühendisiyim", "bilgisayar mühendisiyim"],
  en: ["an embedded systems engineer", "an AI engineer", "a software engineer", "an automation engineer", "a computer engineer"],
}

export const headerParagraph = {
  tr: "Gömülü sistemler ve yapay zekâ odaklı çalışan bir bilgisayar mühendisiyim. Burası, hakkımda birçok şeyi öğrenebileceğiniz kişisel sitem.",
  en: "I'm a computer engineer focused on embedded systems and AI. This is my personal website, where you can learn a lot about me.",
}

// openToWork: false yapılırsa iletişim bölümündeki "Yeni fırsatlara açığım" satırı kaybolur.
export const openToWork = true
export const contactSubHeading = { tr: "Yeni fırsatlara açığım", en: "Open to work" }
export const contactEmail = "ozmen.muhammet@outlook.com"

export const personalNote = {
  tr: "İş dışında video oyunu oynar, film izler ve çizim yaparım. Yarışmalarda ve gönüllü programlarda yer almayı, yeni teknolojileri denemeyi severim. Çizimlerimin tamamı için",
  en: "Outside of work, I play video games, watch films and draw. I enjoy taking part in competitions and volunteer programmes, and trying out new technologies. For all my drawings,",
}
export const drawingsLink = { tr: "Instagram'a bakın.", en: "see my Instagram." }

export const cv = {
  tr: "/assets/documents/cv-tr.pdf",
  en: "/assets/documents/cv-en.pdf",
}

export const social = [
  { img: githubIcon, label: "GitHub", url: "https://github.com/muhammetozmen", home: true },
  { img: linkedinIcon, label: "LinkedIn", url: "https://linkedin.com/in/muhammetozmen/", home: true },
  { img: youtubeIcon, label: "YouTube", url: "https://www.youtube.com/@ozmen-muhammet" },
  { img: mailIcon, label: "E-posta / Email", url: `mailto:${contactEmail}` },
]
