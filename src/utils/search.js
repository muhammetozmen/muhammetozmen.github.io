// Blog arama mantığı (DOM'suz, test edilebilir). Puan: anahtar kelime 100, başlık 50, metin 1; tüm sözcükler geçmeli.
// Büyük/küçük harf ve Türkçe karakter farkı yok (ı/i, ö/o, ş/s...).
export const fold = (s) =>
  String(s ?? "").toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i")

export const score = (post, terms) => {
  let total = 0
  for (const t of terms) {
    const s = (post.kw.includes(t) ? 100 : 0) + (post.title.includes(t) ? 50 : 0) + (post.body.includes(t) ? 1 : 0)
    if (!s) return 0
    total += s
  }
  return total
}
