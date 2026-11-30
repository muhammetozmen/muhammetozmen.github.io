// Eğitim kartları. Yeni okul/kurs: diziye kayıt ekle. Kaynak: eski site about.md "Eğitim" satırı.
import { resolveAsset } from "../utils/i18n"
import isteBanner from "../images/institutions/iste-teknoversite-gunleri-2016.jpg"

export const education = [
  {
    title: { tr: "İskenderun Teknik Üniversitesi", en: "İskenderun Technical University" },
    date: { tr: "Lisans · Bilgisayar Mühendisliği", en: "B.Sc. · Computer Engineering" },
    para: {
      tr: "Bilgisayar Mühendisliği, Lisans (Ekim 2021 – Ağustos 2025)",
      en: "B.Sc. in Computer Engineering (October 2021 – August 2025)",
    },
    imageSrc: resolveAsset(isteBanner), // Kaynak: iste.edu.tr/haber-merkezi/2016/05
    workImg: resolveAsset(isteBanner),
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
