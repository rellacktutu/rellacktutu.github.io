# Rellacktutu7’s writings

Kitaplar ve filmler üzerine kişisel bir blog. [Astro](https://astro.build) ile yapıldı, GitHub Pages'te yayınlanıyor.

## Yeni yazı eklemek

1. `src/content/yazilar/` klasöründe yeni bir dosya aç. Dosya adı yazının adresi olur, örneğin `kis-uykusu.md`. Türkçe harf ve boşluk kullanma.
2. Şunu yapıştırıp doldur:

   ```markdown
   ---
   baslik: "Yazının başlığı"
   ozet: "Kartlarda görünen tek cümle."
   tarih: 2026-12-30
   eserler:
     - tur: film
       ad: "Kış Uykusu"
       kisi: "Nuri Bilge Ceylan"
       yil: 2014
       puan: 4
   ---

   Yazın buraya.

   ## Ara başlık

   > Öne çıkan bir cümle.
   ```

3. Dosyayı `main` dalına kaydet. Site birkaç dakika içinde kendini günceller.

`puan` 1 ile 5 arası yıldızdır, yazmazsan yıldız görünmez.

`tur` alanı `kitap` ya da `film` olur. Bir yazıda birden fazla eser olabilir. Yazıyı henüz yayınlamak istemiyorsan üst kısma `taslak: true` ekle.

Kitabın ya da filmin kapağını göstermek için dosya yerine klasör aç: `kis-uykusu/index.md` ve yanına `kapak.jpg`. Üst kısma `kapak: ./kapak.jpg` ekle.

Kitaplar sayfası yazıları yıllara ayırır. Yıl, yazının tarihinden alınır. Başka bir yılın altında göstermek için `bolum: 2027` ekle. Yazı İngilizceyse `dil: en` yaz.

Yazının çizimini `cizim` ile seçebilirsin: `kitap`, `film`, `saat`, `kar`, `goz`, `kaset`, `kalem`, `satranc`, `resim`. Yazmazsan türüne göre seçilir. Yeni çizimler `src/cizimler.ts` dosyasına eklenir.

Hakkımda metni `src/icerik/hakkimda.md` dosyasında. Adı `ornek-` ile başlayan yazılar örnektir ve sitede yayınlanmaz.

## Bilgisayarda çalıştırmak

```sh
npm install
npm run dev
```

Yerel sitede taslaklar da görünür.
