# Kerem Tekstil tanıtım sitesi

Kerem Tekstil için hazırlanmış, Vercel üzerinde yayınlanmaya hazır statik tanıtım sitesi.

## Yapı

- `index.html` — sayfa içeriği
- `styles.css` — tema, tipografi ve responsive stiller
- `script.js` — mobil menü, galeri, lightbox, scroll animasyonları
- `assets/` — tesis fotoğrafları ve favicon

## Tasarım

Sade, editoryal bir görünüm için sıcak kırık beyaz zemin, koyu mürekkep rengi ve bakır vurgu
kullanılır. Başlıklarda Instrument Serif, metinlerde Inter yer alır. Galeri yatay kaydırılabilir;
fotoğraflar büyütülebilir. Tüm animasyonlar `prefers-reduced-motion` ayarına saygı duyar.

## Yerel çalıştırma

```bash
python3 -m http.server 4173
```

Ardından `http://localhost:4173` adresini açın.

## Yayın

Statik site olduğu için Vercel üzerinde ek bir yapılandırma gerekmez. Depo kök dizini doğrudan
yayınlanabilir.
