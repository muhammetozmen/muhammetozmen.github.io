// Sertifikalar (ana sayfa, /documents/, /portfolio/ Belgeler). Yeni sertifika: PDF'i public/assets/documents/certificates/, önizlemeyi public/assets/img/portfolio/ içine koy, kayıt ekle.
// `type` çift dilli rozet etiketidir (tr değeri CSS renk seçicisinde kullanılır). Kaynak: eski site _includes/documents.md.
const doc = (f) => `/assets/documents/certificates/${f}.pdf`
const img = (f) => `/assets/img/portfolio/certificate-${f}.png`

export const certificates = [
  {
    id: "tourism",
    title: { tr: "Turizm Teknolojileri Yarışması, başarılı finalist", en: "Tourism Technologies Competition, finalist" },
    subtitle: { tr: "2022", en: "2022" },
    media: img("2022-tourism-technologies-finalist"),
    projectLink: doc("2022-tourism-technologies-finalist"),
    type: { tr: "TEKNOFEST", en: "TEKNOFEST" },
  },
  {
    id: "berlitz",
    title: { tr: "Berlitz Level 5 (Upper-Intermediate) İngilizce", en: "Berlitz Level 5 (Upper-Intermediate) English" },
    subtitle: { tr: "2024", en: "2024" },
    media: img("2024-berlitz-level-5-english"),
    projectLink: doc("2024-berlitz-level-5-english"),
    type: { tr: "Berlitz", en: "Berlitz" },
  },
  {
    id: "mentor",
    title: { tr: "Eğitmen Mentör Burs Programı teşekkürü", en: "Instructor Mentor Scholarship Programme appreciation" },
    subtitle: { tr: "2024", en: "2024" },
    media: img("2024-instructor-mentor-appreciation"),
    projectLink: doc("2024-instructor-mentor-appreciation"),
    type: { tr: "Mentörlük", en: "Mentorship" },
  },
  {
    id: "helicopter",
    title: { tr: "Helikopter Tasarım Yarışması", en: "Helicopter Design Competition" },
    subtitle: { tr: "2024", en: "2024" },
    media: img("2024-helicopter-design-competition"),
    projectLink: doc("2024-helicopter-design-competition"),
    type: { tr: "TEKNOFEST", en: "TEKNOFEST" },
  },
]
