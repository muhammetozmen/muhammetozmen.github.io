// Deneyim kartları (ana sayfa "Projeler ve Deneyim" + /portfolio/ "Deneyim"). Yeni iş/staj: diziye kayıt ekle (en yeni üstte).
// Kaynak: eski site _portfolio/experience.md. Her madde { tr, en } veya { tr, en, url } (url varsa madde link olur).
import { resolveAsset } from "../utils/i18n"
import bahcesehirKapak from "../images/institutions/bahcesehir-ugur-okullari-kapak.jpg"
import wintonBanner from "../images/institutions/winton-yazilim-banner.jpg"

export const experience = [
  {
    current: true, // Portfolyo'da büyük gösterilir (şu an çalıştığı yer)
    title: { tr: "Bahçeşehir Uğur Okulları", en: "Bahçeşehir Uğur Schools" },
    position: { tr: "Robotik Kodlama Uzman Eğitmeni", en: "Robotics and Coding Instructor" },
    date: { tr: "Ekim 2026 – günümüz", en: "October 2026 – present" },
    para: {
      tr: "Mikrodenetleyici, sensör ve motor kontrolü içeren uygulamalı robotik kodlama eğitimleri veriyorum.",
      en: "I teach hands-on robotics coding covering microcontrollers, sensors and motor control.",
    },
    imageSrc: resolveAsset(bahcesehirKapak),
    description: [
      {
        tr: "Mikrodenetleyici, sensör ve motor kontrolü içeren uygulamalı robotik kodlama eğitimleri veriyorum.",
        en: "I teach hands-on robotics coding covering microcontrollers, sensors and motor control.",
      },
      {
        tr: "Ders içeriklerini ve projeleri kendim hazırlıyorum.",
        en: "I design the course content and projects myself.",
      },
    ],
  },
  {
    title: { tr: "Winton Yazılım ve İnovasyon", en: "Winton Software and Innovation" },
    position: { tr: "Stajyer Yazılım Mühendisi", en: "Intern Software Engineer" },
    date: { tr: "Şubat – Temmuz 2025", en: "February – July 2025" },
    para: {
      tr: "NVIDIA Jetson Nano üzerinde headless Linux sistemi kurdum. OpenCV tabanlı görüntü işleme ve donanım kontrolünü C++ ile yazdığım uygulamaya entegre ettim.",
      en: "Set up a headless Linux system on NVIDIA Jetson Nano and integrated OpenCV-based image processing and hardware control into a C++ application.",
    },
    imageSrc: resolveAsset(wintonBanner),
    description: [
      {
        tr: "NVIDIA Jetson Nano üzerinde headless Linux sistemi kurdum. OpenCV tabanlı görüntü işleme ve donanım kontrolünü C++ ile yazdığım uygulamaya entegre ettim.",
        en: "Set up a headless Linux system on NVIDIA Jetson Nano and integrated OpenCV-based image processing and hardware control into a C++ application.",
      },
      {
        tr: "Qt (Widgets/QML) ile çapraz platform kontrol arayüzünü ve arka uç iş akışlarını uçtan uca geliştirdim.",
        en: "Developed the cross-platform control interface and backend workflows end to end with Qt (Widgets/QML).",
      },
      {
        tr: "Üniversiteler için geliştirilen LLM tabanlı notlandırma otomasyonuna API entegrasyonu ve sesli komut desteği ekledim. Sonucu: MÜDEK sesli not giriş uygulaması.",
        en: "Added API integration and voice command support to an LLM-based grading automation system built for universities. Result: the MÜDEK voice-assisted grade entry application.",
        url: "/projects/mudek/",
      },
    ],
  },
  {
    title: { tr: "Winton Yazılım ve İnovasyon", en: "Winton Software and Innovation" },
    position: { tr: "Yazılım Stajyeri, kısa dönem", en: "Software Intern, short-term" },
    date: { tr: "Temmuz – Ağustos 2025", en: "July – August 2025" },
    para: {
      tr: "LLM destekli akıllı ev prototipinde ESP8266 ile Raspberry Pi arasındaki haberleşme mimarisini tasarladım.",
      en: "Designed the communication architecture between ESP8266 and Raspberry Pi for an LLM-powered smart home prototype.",
    },
    imageSrc: resolveAsset(wintonBanner),
    description: [
      {
        tr: "LLM destekli akıllı ev prototipinde ESP8266 ile Raspberry Pi arasındaki haberleşme mimarisini tasarladım.",
        en: "Designed the communication architecture between ESP8266 and Raspberry Pi for an LLM-powered smart home prototype.",
      },
      {
        tr: "UART, I2C ve GPIO üzerinden donanım-yazılım iletişimini doğrulayan entegrasyon testlerini tamamladım.",
        en: "Completed integration tests validating hardware-software communication over UART, I2C and GPIO.",
      },
    ],
  },
]
