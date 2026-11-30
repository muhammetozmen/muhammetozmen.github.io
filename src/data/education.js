// Eğitim kartları. Yeni okul/kurs: diziye kayıt ekle. Kaynak: eski site about.md "Eğitim" satırı.
import logo from "../images/placeholders/logo.svg"
import isteLogo from "../images/institutions/iste-logo.png"

export const education = [
  {
    title: { tr: "İskenderun Teknik Üniversitesi", en: "İskenderun Technical University" },
    date: { tr: "Lisans · Bilgisayar Mühendisliği", en: "B.Sc. · Computer Engineering" },
    para: {
      tr: "Bilgisayar Mühendisliği, Lisans (Ekim 2021 – Ağustos 2025)",
      en: "B.Sc. in Computer Engineering (October 2021 – August 2025)",
    },
    imageSrc: isteLogo,
    workImg: isteLogo,
    url: "/projects/taret/",
    description: [
      { tr: "GNO: 3,30 / 4,00", en: "GPA: 3.30 / 4.00" },
      {
        tr: "Bitirme projesi: otonom taret.",
        en: "Capstone: the autonomous turret.",
        url: "/projects/taret/",
      },
    ],
  },
]
