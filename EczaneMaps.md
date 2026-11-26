# EczaneMaps — Google Maps eczane araması ve yol tarifi testi

## Amaç

Google Maps'te Düzce Merkez için nöbetçi eczane aramak, ilk eczane sonucunu seçmek ve Beyciler Mahallesi, Düzce'den bu sonuca yol tarifi almak.

## Önkoşullar

- Google Maps erişilebilir olmalıdır.
- Başlangıç konumu: `Beyciler Mahallesi, Düzce`.
- Maps arama sonuçları ve rota/süre bilgileri test anına, konuma ve trafik koşullarına göre değişebilir.
- Google Maps arama sonucunun nöbetçi olduğunu tek başına doğrulamadığını unutmayın. Yola çıkmadan önce eczanenin nöbet durumunu ve çalışma saatlerini teyit edin.

## Senaryo: EM-01 — Maps'te ilk eczane sonucuna rota alma

### Adımlar

1. Google Maps'i doğrudan aç.
2. `nöbetçi eczane Düzce Merkez` aramasını yap.
3. Sonuç listesindeki ilk eczaneyi seçip `Yol tarifi al` seçeneğine bas.
4. Başlangıç konumunu `Beyciler Mahallesi, Düzce` olarak gir.
5. Google Maps'in başlangıç ve hedef konumlarını çözdüğünü ve rota gösterdiğini doğrula.
6. İlk eczane sonucunun adını, ulaşım türünü ve tahmini süre/mesafeyi kaydet.

### Beklenen sonuç

- Google Maps arama sonuçlarında en az bir eczane görünür.
- İlk sonucun adı hedef konum olarak atanır.
- Başlangıç konumu Beyciler Mahallesi, Düzce olarak çözümlenir.
- En az bir araç rotası ve tahmini süre gösterilir.

### Otomatik test

Senaryonun Playwright TypeScript kodu [`tests/eczane-maps.spec.ts`](./tests/eczane-maps.spec.ts) dosyasındadır. Testi çalıştırmak için:

```sh
npm run test:eczane-maps
```

Test, Google Arama veya Düzce Eczacı Odası sitesini kullanmaz; arama ve rota adımlarını Google Maps üzerinde gerçekleştirir. İlk Maps sonucu dinamik olduğundan her çalıştırmada farklı eczane seçilebilir ve sonucun nöbetçi olduğu garanti edilmez.
