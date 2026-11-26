# hepsiburada-login

## Amaç

Hepsiburada giriş ekranına erişimi ve girişle ilişkili temel akışları doğrulamak.

## Gözlenen arayüz

MCP ile `https://www.hepsiburada.com/` sayfasındaki hesap menüsü açıldı ve `Giriş Yap` bağlantısı takip edildi. Giriş ekranında şu kontroller görüldü:

- `E-posta adresi` metin kutusu
- `Şifre` metin kutusu
- `Giriş yap` düğmesi
- `Şifremi unuttum` bağlantısı
- `Telefon numarası ile giriş yap` düğmesi
- `Üye ol` seçeneği
- Sosyal hesapla giriş alanı
- Çerez tercihleri bildirimi

Giriş ekranı `giris.hepsiburada.com` alan adına yönlendiriyor. OAuth `ReturnUrl` değeri dinamik olduğundan tam giriş URL'si sabitlenmemelidir. Test incelemesinde kimlik bilgisi girilmedi ve giriş gönderilmedi.

## Önkoşullar

- Başarılı giriş testi için yalnızca test ortamında kullanılmasına izin verilen bir hesap ve gerekiyorsa test OTP'si sağlanmalıdır.
- Kimlik bilgileri test planına yazılmamalı; test sırasında güvenli ortam değişkenlerinden alınmalıdır.
- Çerez bildirimi giriş kontrollerini engelliyorsa, test ortamının onaylı çerez politikası uygulanmalıdır. Tercih seçimi bu planın amacı dışındadır.

## Senaryolar

### HB-LOGIN-01 — Giriş ekranını açma

**Adımlar**
1. Hepsiburada ana sayfasını aç.
2. Hesap menüsünü açıp `Giriş Yap` bağlantısını seç.

**Beklenen sonuç**
- Giriş ekranı açılır.
- `E-posta adresi`, `Şifre` ve `Giriş yap` kontrolleri görünür.

**Durum:** Kontroller MCP anlık görüntüsünde gözlendi.

### HB-LOGIN-02 — Boş alanlarla giriş denemesi

**Adımlar**
1. Giriş ekranında iki alanı da boş bırak.
2. `Giriş yap` düğmesine bas.

**Beklenen sonuç**
- Kullanıcı oturumu açılmaz.
- Form eksik alanları belirtir veya giriş gönderimini engeller.

**Belirsizlik:** Hata metni ve doğrulamanın alan bazında mı yoksa genel mesajla mı gösterileceği incelenmedi.

### HB-LOGIN-03 — Geçersiz bilgilerle giriş denemesi

**Adımlar**
1. Test ortamı için ayrılmış geçersiz test bilgilerini gir.
2. `Giriş yap` düğmesine bas.

**Beklenen sonuç**
- Kullanıcı oturumu açılmaz.
- Girişin başarısız olduğu kullanıcıya bildirilir.

**Belirsizlik:** Ürünün göstereceği kesin hata metni ve hata durumunda alanların temizlenip temizlenmeyeceği belirlenmedi.

### HB-LOGIN-04 — Geçerli test hesabıyla giriş

**Önkoşul:** Onaylı test hesabı ve gerekiyorsa OTP erişimi bulunmalıdır.

**Adımlar**
1. Test hesabının e-posta adresini ve şifresini gir.
2. Giriş işlemini tamamla; istenirse test OTP'sini gir.

**Beklenen sonuç**
- Oturum açılır ve kullanıcı, giriş isteğinin dönüş adresine yönlendirilir.
- Hesap menüsü oturum açıldığını gösterecek şekilde güncellenir.

**Belirsizlik:** Başarı sonrası kesin hedef sayfa ve OTP gerekliliği hesap/ortam yapılandırmasına bağlıdır; test hesabı sağlandığında netleştirilmelidir.

### HB-LOGIN-05 — Şifre yenileme akışına geçiş

**Adımlar**
1. `Şifremi unuttum` seçeneğini seç.

**Beklenen sonuç**
- Şifre yenileme akışı açılır.

**Belirsizlik:** Sonraki ekranın alanları, gönderim adımı ve başarılı talep mesajı bu incelemede gözlenmedi.

### HB-LOGIN-06 — Telefon numarasıyla giriş akışına geçiş

**Adımlar**
1. `Telefon numarası ile giriş yap` düğmesini seç.

**Beklenen sonuç**
- Telefon numarasıyla giriş akışına geçilir.

**Belirsizlik:** Telefon doğrulama, OTP adımları ve bu akışın beklenen son durumu incelenmedi.
