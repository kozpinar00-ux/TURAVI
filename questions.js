// TURAVI 60 kartlık sözcük türleri soru havuzu (20 kırmızı, 20 sarı, 20 mavi)
window.TURAVI_DATA = {
  wordTypes: ["İsim", "Fiil", "Sıfat", "Zarf", "Bağlaç", "Edat", "Zamir", "Ünlem"],
  colorLabels: {
    red: "Kırmızı",
    yellow: "Sarı",
    blue: "Mavi"
  },
  cards: [
    // İSİM (8 kart: 3 kırmızı, 3 sarı, 2 mavi)
    { color: "red", before: "Bugün ", target: "kitap", after: " okudum.", answer: "İsim", note: "'Kitap' bir varlığın adıdır; bu yüzden isimdir." },
    { color: "yellow", before: "Bahçedeki ", target: "ağaçlar", after: " çiçek açtı.", answer: "İsim", note: "'Ağaçlar' canlı bir varlığı karşılayan çoğul isimdir." },
    { color: "blue", before: "Akşamki ", target: "fırtına", after: " hızla dindi.", answer: "İsim", note: "'Fırtına' bir doğa olayının adıdır." },
    { color: "red", before: "Sınıftaki ", target: "masa", after: " pencerenin yanında duruyor.", answer: "İsim", note: "'Masa' bir eşyanın adıdır." },
    { color: "yellow", before: "Bu olaydaki ", target: "cesaret", after: " hepimizi etkiledi.", answer: "İsim", note: "'Cesaret' beş duyuyla algılanamayan soyut bir isimdir." },
    { color: "blue", before: "Dedemin ", target: "bahçesi", after: " köyün sonunda yer alıyor.", answer: "İsim", note: "'Bahçesi' iyelik eki almış bir isimdir." },
    { color: "red", before: "Mavi ", target: "gökyüzü", after: " insana huzur verir.", answer: "İsim", note: "'Gökyüzü' önünde 'mavi' sıfatı bulunan bir isimdir." },
    { color: "yellow", before: "Yarın ", target: "Ankara", after: " çok soğuk olacak.", answer: "İsim", note: "'Ankara' bir şehir adı olduğu için özel isimdir." },

    // FİİL (8 kart: 3 kırmızı, 2 sarı, 3 blue)
    { color: "red", before: "Kuşlar gökyüzünde özgürce ", target: "uçuyor", after: ".", answer: "Fiil", note: "'Uçuyor' hareket bildirir ve şimdiki zaman eki almıştır." },
    { color: "yellow", before: "Öğretmenimiz konuyu tahtada ", target: "anlattı", after: ".", answer: "Fiil", note: "'Anlattı' iş/eylem bildiren çekimli bir fiildir." },
    { color: "blue", before: "Yarın sabah erken ", target: "kalkacağım", after: ".", answer: "Fiil", note: "'Kalkacağım' gelecek zaman kipiyle çekimlenmiş fiildir." },
    { color: "red", before: "Tüm öğrenciler bahçede ", target: "gülüyor", after: ".", answer: "Fiil", note: "'Gülüyor' şimdiki zaman eki almış bir eylemdir." },
    { color: "blue", before: "Annem mutfakta çorba ", target: "pişirdi", after: ".", answer: "Fiil", note: "'Pişirdi' iş (kılış) bildiren bir fiildir." },
    { color: "yellow", before: "Sonbaharda ağaçların yaprakları ", target: "sarardı", after: ".", answer: "Fiil", note: "'Sarardı' kendiliğinden gerçekleşen oluş fiilidir." },
    { color: "red", before: "Ödevlerini zamanında ", target: "bitirmelisin", after: ".", answer: "Fiil", note: "'Bitirmelisin' gereklilik kipiyle çekimlenmiş fiildir." },
    { color: "blue", before: "Çocuklar parkta neşeyle ", target: "koştu", after: ".", answer: "Fiil", note: "'Koştu' hareket bildiren bir durum fiilidir." },

    // SIFAT (8 kart: 2 kırmızı, 3 sarı, 3 mavi)
    { color: "red", before: "Pazardan ", target: "taze", after: " elmalar aldık.", answer: "Sıfat", note: "'Taze' sözcüğü 'elmalar' ismini niteleyen sıfattır." },
    { color: "yellow", before: "Yolda ", target: "kırmızı", after: " bir araba gördüm.", answer: "Sıfat", note: "'Kırmızı' rengi belirterek 'araba' ismini niteler." },
    { color: "blue", before: "Sınavdan sonra ", target: "zor", after: " sorular üzerine konuştuk.", answer: "Sıfat", note: "'Zor' sözcüğü 'sorular' isminin önüne gelip onu niteler." },
    { color: "yellow", before: "Dün ", target: "üç", after: " defter satın aldım.", answer: "Sıfat", note: "'Üç' sözcüğü 'defter' isminin sayısını belirten sayı sıfatıdır." },
    { color: "blue", before: "Masadaki ", target: "şu", after: " kalemi uzatır mısın?", answer: "Sıfat", note: "'Şu' sözcüğü 'kalemi' ismini gösteren işaret sıfatıdır." },
    { color: "red", before: "Çocuk ", target: "geniş", after: " salonda oyun oynuyor.", answer: "Sıfat", note: "'Geniş' sözcüğü 'salonda' ismini niteleyen sıfattır." },
    { color: "yellow", before: "Kütüphanede ", target: "eski", after: " bir ansiklopedi buldum.", answer: "Sıfat", note: "'Eski' sözcüğü 'ansiklopedi' ismini niteler." },
    { color: "blue", before: "Gece ", target: "karanlık", after: " sokaktan hızlıca geçtik.", answer: "Sıfat", note: "'Karanlık' sözcüğü 'sokaktan' ismini niteleyen sıfattır." },

    // ZARF (8 kart: 3 kırmızı, 3 sarı, 2 mavi)
    { color: "red", before: "Kedi ağaca ", target: "hızlıca", after: " tırmandı.", answer: "Zarf", note: "'Hızlıca' fiili durum yönünden etkilediği için zarftır." },
    { color: "yellow", before: "Misafirler ", target: "yarın", after: " bize gelecek.", answer: "Zarf", note: "'Yarın' fiilin zamanını belirttiği için zaman zarfıdır." },
    { color: "blue", before: "Dışarıda ", target: "çok", after: " soğuk bir hava var.", answer: "Zarf", note: "'Çok' sözcüğü 'soğuk' sıfatını dereceleyen miktar zarfıdır." },
    { color: "red", before: "Çocuklar odalarına ", target: "sessizce", after: " girdi.", answer: "Zarf", note: "'Sessizce' fiilin nasıl yapıldığını anlatan durum zarfıdır." },
    { color: "yellow", before: "Toplantı ", target: "henüz", after: " başlamadı.", answer: "Zarf", note: "'Henüz' zaman anlamı katan bir zarftır." },
    { color: "blue", before: "Eşyaları ", target: "yukarı", after: " taşıyıp yerleştirdik.", answer: "Zarf", note: "Ek almadan fiile yön gösteren 'yukarı' yer-yön zarfıdır." },
    { color: "red", before: "Bize ", target: "neden", after: " haber vermedin?", answer: "Zarf", note: "'Neden' eylemi soru yönünden etkileyen soru zarfıdır." },
    { color: "yellow", before: "Sınava ", target: "oldukça", after: " düzenli hazırlandı.", answer: "Zarf", note: "'Oldukça' kendinden sonraki zarfı dereceleyen miktar zarfıdır." },

    // BAĞLAÇ (7 kart: 2 kırmızı, 2 sarı, 3 mavi)
    { color: "red", before: "Elma ", target: "ve", after: " armut aldım.", answer: "Bağlaç", note: "'Ve' eş görevli sözcükleri bağlayan bağlaçtır." },
    { color: "yellow", before: "Gelmek istedim ", target: "ama", after: " vaktim kalmadı.", answer: "Bağlaç", note: "'Ama' iki cümleyi karşıtlık ilgisiyle bağlar." },
    { color: "blue", before: "Ders çalıştı ", target: "çünkü", after: " sınavı önemsiyordu.", answer: "Bağlaç", note: "'Çünkü' iki yargı arasında neden-sonuç bağı kurar." },
    { color: "red", before: "Sen ", target: "de", after: " bizimle gelebilirsin.", answer: "Bağlaç", note: "Ayrı yazılan 'de' bağlacıdır; cümleden çıkarılabilir." },
    { color: "yellow", before: "Çay ", target: "veya", after: " kahve alabilir misin?", answer: "Bağlaç", note: "'Veya' seçenekleri birbirine bağlayan bağlaçtır." },
    { color: "blue", before: "Anladım ", target: "ki", after: " sabırlı olmak gerekiyor.", answer: "Bağlaç", note: "Ayrı yazılan 'ki' cümleleri bağlayan bağlaçtır." },
    { color: "blue", before: "Çalıştım ", target: "fakat", after: " soruyu yetiştiremedim.", answer: "Bağlaç", note: "'Fakat' iki yargı arasında zıtlık kuran bağlaçtır." },

    // EDAT (7 kart: 2 kırmızı, 3 sarı, 2 mavi)
    { color: "red", before: "Buz ", target: "gibi", after: " soğuk bir su içtik.", answer: "Edat", note: "'Gibi' sözcüğü benzetme ilgisi kuran edattır." },
    { color: "yellow", before: "Kardeşim ", target: "için", after: " küçük bir hediye aldım.", answer: "Edat", note: "'İçin' sözcüğü özgülenme/amaç ilgisi kuran edattır." },
    { color: "blue", before: "Gece yarısına ", target: "kadar", after: " kitap okuduk.", answer: "Edat", note: "'Kadar' zaman sınırı ilgisi kuran edattır." },
    { color: "yellow", before: "Hava durumuna ", target: "göre", after: " montumuzu giydik.", answer: "Edat", note: "'-e göre' kalıbı uygunluk ilgisi kuran edattır." },
    { color: "red", before: "Yıllardır şehre ", target: "doğru", after: " uzanan yolu izliyor.", answer: "Edat", note: "'-e doğru' kalıbıyla yönelme ilgisi kuran edattır." },
    { color: "yellow", before: "Arkadaşlarıyla görüşmek ", target: "üzere", after: " dışarı çıktı.", answer: "Edat", note: "'Üzere' amaç ilgisi kuran edattır." },
    { color: "blue", before: "Ödevimi deftere kalem ", target: "ile", after: " yazdım.", answer: "Edat", note: "Yerine 've' getirilemediği için araç ilgisi kuran edattır." },

    // ZAMİR (7 kart: 3 kırmızı, 2 sarı, 2 mavi)
    { color: "red", before: "Dün ", target: "ben", after: " de parkta yürüyüş yaptım.", answer: "Zamir", note: "'Ben' insan adının yerini tutan kişi zamiridir." },
    { color: "yellow", before: "Bu eşyaların hepsi ", target: "onun", after: " masasında duruyor.", answer: "Zamir", note: "'Onun' ek almış kişi zamiridir." },
    { color: "blue", before: "Çantadakilerin ", target: "çoğu", after: " eski dergilerden oluşuyor.", answer: "Zamir", note: "'Çoğu' varlıkları belgisiz biçimde karşılayan zamirdir." },
    { color: "red", before: "Masadaki ", target: "şunu", after: " rafa kaldırır mısın?", answer: "Zamir", note: "'Şunu' ismin yerini işaret yoluyla tutan işaret zamiridir." },
    { color: "yellow", before: "Toplantıya ", target: "kim", after: " katılmak ister?", answer: "Zamir", note: "'Kim' ismin yerini soru yoluyla tutan soru zamiridir." },
    { color: "red", before: "Bu resmi ", target: "kendim", after: " çizdim.", answer: "Zamir", note: "'Kendim' dönüşlülük zamiridir." },
    { color: "blue", before: "Öğrencilerin ", target: "birkaçı", after: " bahçede bekliyor.", answer: "Zamir", note: "'Birkaçı' ismin yerini belgisiz olarak tutan zamirdir." },

    // ÜNLEM (7 kart: 2 kırmızı, 2 sarı, 3 mavi)
    { color: "red", before: "", target: "Eyvah", after: ", anahtarlarımı evde unutmuşum!", answer: "Ünlem", note: "'Eyvah' telaş ve endişe bildiren bir ünlemdir." },
    { color: "yellow", before: "", target: "Yaşasın", after: ", takımımız maçı kazandı!", answer: "Ünlem", note: "'Yaşasın' sevinç ve coşku bildiren bir ünlemdir." },
    { color: "blue", before: "", target: "Hey", after: ", bana biraz yardım eder misin?", answer: "Ünlem", note: "'Hey' seslenme bildiren bir ünlemdir." },
    { color: "red", before: "", target: "Oh", after: ", sonunda bütün işler bitti!", answer: "Ünlem", note: "'Oh' rahatlama ve ferahlama bildiren bir ünlemdir." },
    { color: "yellow", before: "", target: "Ah", after: ", bileğimi çok kötü burktum!", answer: "Ünlem", note: "'Ah' acı ve üzüntü bildiren bir ünlemdir." },
    { color: "blue", before: "", target: "Yazık", after: ", o kadar emek boşa gitmiş.", answer: "Ünlem", note: "'Yazık' acıma ve üzüntü bildiren bir ünlemdir." },
    { color: "blue", before: "", target: "Bravo", after: ", soruyu tek seferde bildin!", answer: "Ünlem", note: "'Bravo' beğeni ve kutlama bildiren bir ünlemdir." }
  ]
};
