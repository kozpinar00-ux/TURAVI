# TURAVI

TÜBİTAK Türkçe oyunu projesi kapsamında geliştirilen, **8 sözcük türünü** eğlenerek pekiştiren web tabanlı kart ve küp oyunu.

> *"Başarı, zorluklarla yüzleşip onları aşabilme gücündedir."*

---

## Özellikler
- **60 Oyun Kartı:** `İsim`, `Fiil`, `Sıfat`, `Zarf`, `Bağlaç`, `Edat`, `Zamir` ve `Ünlem` türlerinden 20 kırmızı, 20 sarı ve 20 mavi kart.
- **3 Renkli Sanal Küp & 4 Oyun Zemini:** Küp atılarak gelen renkteki kart çekilir; doğru cevaplarla 4 oyun zemini üzerinden ilerlenir.
- **1 Oyunculu & 2 Oyunculu Mod:** Tek kişilik seri modu ve eşit turlu, taçlı kazanan ekranına sahip 2 oyunculu düello modu.
- **Anında Açıklamalı Geri Bildirim:** `alert()` kullanmadan renkli doğru/yanlış uyarısı ve kısa dil bilgisi açıklaması.
- **Klavye Kısayolları & Ses:** `Enter`/`Space` ile küp atma ve sonraki karta geçme, `1–8` tuşlarıyla seçenek işaretleme, isteğe bağlı ses efektleri ve yerel rekor kaydı (`localStorage`).

---

## Kullanım
Depodaki `index.html` dosyasını tarayıcıda açın veya GitHub Pages üzerinden doğrudan başlatın. Eski `/TURAVI.html` adresi de otomatik olarak `index.html`'e yönlendirilir.

---

## Dosya Yapısı
```text
├── index.html    # Ana giriş ve oyun arayüzü
├── TURAVI.html   # Eski linkler için yönlendirme sayfası
├── style.css     # Tasarım, 4 zemin ve küp stilleri
├── questions.js  # 60 kartlık sözcük türleri soru havuzu
├── app.js        # Oyun motoru, ses ve yerel kayıt mantığı
├── PROGRESS.md   # Kısa proje hafızası
└── README.md     # Proje tanıtımı ve kullanım rehberi
