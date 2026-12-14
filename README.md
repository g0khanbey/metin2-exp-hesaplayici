# Metin2 EXP Hesaplayıcı

[![Canlı Site](https://img.shields.io/badge/Canl%C4%B1%20Site-g0khanbey.github.io-2ea44f?style=for-the-badge&logo=github)](https://g0khanbey.github.io/metin2-exp-hesaplayici/)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Metin2 oyuncuları için hedef seviyeye ulaşmak üzere gereken EXP'yi, sandık sayısını ve maliyeti hesaplayan, tamamen tarayıcıda çalışan bir araç.

### 🔗 [g0khanbey.github.io/metin2-exp-hesaplayici](https://g0khanbey.github.io/metin2-exp-hesaplayici/)

---

## Özellikler

- **Seviye hesabı:** Mevcut seviye ve EXP yüzdesinden hedef seviyeye kalan toplam EXP.
- **Sandık hesaplayıcı:** Seçilen sandıktan hedefe ulaşmak için kaç adet gerektiğini dört senaryoda gösterir:

  | Senaryo | Anlamı |
  |---|---|
  | En iyi | Her sandıktan en yüksek EXP çıkarsa |
  | Ortalama | %50 ihtimalle yeterli |
  | Tavsiye edilen | %90 ihtimalle yeterli |
  | En kötü | %99 ihtimalle yeterli |

- **Maliyet hesabı:** Birim veya 200'lük paket fiyatıyla Yang ve Won cinsinden toplam maliyet (1 Won = 100m Yang), sandıktan çıkan Yang düşülmüş net maliyet ve gereken paket sayısı.
- **Hazır sandıklar:** Bronz Okey Şenlik Kutusu, Bronz Okey Sandığı, Bronz Yutnori Paketi, Bronz Kahin Sandığı, Bronz Kral Ganimeti, Ayışığı Define Sandığı, Gümüş Define Sandığı ve Altın Define Sandığı.
- **Özel sandık:** Kendi sandığının EXP içeriğini birden fazla satır olarak girebilirsin.
- **EXP tablosu:** 1–120 arası tüm seviyeler için sonraki seviyeye gereken ve toplam EXP, seviyeye göre arama.

## Kullanım

1. [Canlı siteyi](https://g0khanbey.github.io/metin2-exp-hesaplayici/) aç.
2. Mevcut seviyeni, EXP yüzdeni ve hedef seviyeni gir.
3. Bir sandık seç ve fiyatını yaz; sonuçlar anında hesaplanır.

## Yerelde çalıştırma

Kurulum veya derleme gerekmez:

```bash
git clone https://github.com/g0khanbey/metin2-exp-hesaplayici.git
cd metin2-exp-hesaplayici
```

Ardından `index.html` dosyasını tarayıcıda açman yeterli.

## Proje yapısı

| Dosya | Açıklama |
|---|---|
| `index.html` | Sayfa yapısı |
| `style.css` | Görünüm |
| `exp.js` | Seviye başına EXP tablosu |
| `chests.js` | Sandık tanımları ve EXP içerikleri |
| `app.js` | Seviye hesabı ve EXP tablosu |
| `chest-calc.js` | Sandık sayısı ve maliyet hesabı |
| `img/` | Sandık görselleri |

## Not

EXP değerleri resmi Metin2 TR sunucularını esas alır. Özel sunucularda değerler farklı olabilir.
