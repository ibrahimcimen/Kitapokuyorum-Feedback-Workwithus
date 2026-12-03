# Kitap Okuyorum · Talep Uygulaması — Kurulum

Uygulama Google Apps Script üzerinde çalışır. Veriler sizin Google hesabınızda kalır:
talepler bir Google E-Tabloda, yüklenen kapak/PDF dosyaları bir Drive klasöründe.
Velilerin Google hesabı olması gerekmez.

## 1. Projeyi oluşturun (info@kitapokuyorum.org hesabıyla)
1. https://script.google.com adresine gidin ve **Yeni proje**'ye tıklayın. Projeye "Kitap Talepleri" adını verin.
2. `Code.gs` dosyasının içeriğini silin ve bu paketteki **Code.gs** dosyasını yapıştırın.
3. Sol taraftaki **Dosyalar +** düğmesinden **HTML** seçin, adını `App` yapın ve **App.html** dosyasını yapıştırın.
4. Aynı şekilde bir HTML dosyası daha ekleyin, adını `Logo` yapın ve **Logo.html** dosyasını yapıştırın.
5. Kaydedin (Ctrl/Cmd + S).

## 2. Kurulumu çalıştırın
1. Üstteki fonksiyon listesinden `kurulum` seçin ve **Çalıştır**'a basın.
2. Google izin isteyecek (E-Tablo, Drive, e-posta). İzinleri onaylayın.
3. Alttaki **Yürütme günlüğü**'nde şunlar yazar:
   - E-Tablo linki
   - Dosya klasörü linki
   - Kullanıcı adı (`admin`) ve **geçici şifre**

## 3. Şifrenizi belirleyin
1. Soldaki **Proje Ayarları** (dişli simgesi) → en alttaki **Komut dosyası özellikleri** bölümüne gidin.
2. `ADMIN_PASS` değerini kendi şifrenizle değiştirin. İsterseniz `ADMIN_USER` değerini de değiştirebilirsiniz.
   Şifreyi sadece bu projeye erişimi olan kişiler görebilir; sayfanın kodunda yer almaz.

## 4. Web sayfası olarak yayınlayın
1. Sağ üstteki **Dağıt** → **Yeni dağıtım** seçin. Tür olarak **Web uygulaması**'nı seçin.
2. **Şu kullanıcı olarak yürüt:** Ben. **Erişimi olanlar:** Herkes.
3. **Dağıt**'a basın ve size verilen **Web uygulaması URL**'sini kopyalayın.

- **Velilere paylaşacağınız link:** `URL`
- **Yönetim paneli:** `URL?page=admin` (kullanıcı adı ve şifreyle girilir)

Kodda değişiklik yaparsanız: **Dağıt → Dağıtımları yönet → Düzenle (kalem simgesi) → Sürüm: Yeni sürüm → Dağıt**. Link aynı kalır.

## Daha önce kurduysanız (güncelleme)
1. Projedeki **Code.gs** ve **App.html** içeriğini yeni dosyalarla değiştirip kaydedin. Logo.html aynı kalabilir.
2. **Dağıt → Dağıtımları yönet → Düzenle (kalem) → Sürüm: Yeni sürüm → Dağıt.** Link değişmez.
3. E-Tablodaki "Başvurular" sayfası ilk başvuru geldiğinde kendiliğinden oluşur.

## Nasıl çalışır
- Veli üç adımda formu doldurur: önce kendi bilgileri, sonra kitap, sonra dosya.
  Gönderince bir talep numarası alır (ör. `KT-261201-H7PZ`) ve otomatik olarak "talebiniz alındı" e-postası gelir.
- Veli, **Talebimi sorgula** sekmesinde talep numarası ve e-postasıyla durumu ve geri bildirimi görür.
- Yönetim panelinde talepleri durumlarına göre süzer ve ararsınız. Bir talebe tıklayınca bütün bilgiler,
  dosya linkleri ve karar alanı açılır. "Kararı kaydet" dediğinizde durum E-Tabloya yazılır
  ve isterseniz veliye e-posta gider.
- **Bizimle çalışın** sekmesinde gönüllüler başvuru yapar. Formda müsait günler ve saatler, haftada ayırabilecekleri süre,
  geçmişleri, Kitap Okuyorum'u ne sıklıkla kullandıkları, sisteme hakimiyetleri, düzenli istişarelere katılıp katılamayacakları
  ve katkı vermek istedikleri alanlar sorulur. Kitap talebi gönderenler de talebin ardından bu forma davet edilir.
  Doğrudan başvuru formunu açan link: `URL#bizimle-calisin`
- Yönetim panelinin üstündeki **Başvurular** düğmesiyle başvurulara geçersiniz. Her başvuru için Görüşülecek, Kabul edildi
  veya Uygun değil kararı verip başvurana e-posta gönderebilirsiniz. Başvurular E-Tablodaki "Başvurular" sayfasında tutulur.
- **Türkçe / English:** Her ekranın üstünde TR | EN düğmesi var; seçim tarayıcıda hatırlanır. Doğrudan İngilizce açılan link: `URL?lang=en`
  (yönetim için `URL?page=admin&lang=en`). Formu İngilizce dolduranlara e-postalar İngilizce gider. Yönetim panelinde her kaydın dili
  görünür; karar mesajı şablonları da o dilde gelir. E-Tabloya cevaplar her iki dilde de Türkçe değerlerle yazılır, "Dil" sütununda tr/en görünür.
- E-postalar, uygulamayı kuran hesaptan "Kitap Okuyorum" adıyla gönderilir. Yanıt adresi info@kitapokuyorum.org'dur.

## Sınırlar
- Ücretsiz Gmail hesabında günde yaklaşık 100, Google Workspace hesabında yaklaşık 1.500 e-posta gönderilebilir.
- Dosya başına en fazla 10 MB, talep başına en fazla 5 dosya yüklenebilir.
- Yönetim oturumu 6 saat sonra kapanır. Arka arkaya 5 hatalı girişten sonra giriş 15 dakika kilitlenir.
