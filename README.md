# Tasarruf Finansman Karşılaştırma Uygulaması

Bu uygulama, Fuzulev / Birevim / Emin Evim benzeri tasarruf finansman sistemlerinde:

- Organizasyon ücretini
- Aylık taksiti
- Teslimata kadar ödenecek minimum tutarı
- Toplam maliyeti

tek ekranda karşılaştırmak için hazırlanmış basit bir istemci tarafı web uygulamasıdır.

## Çalıştırma

Projeyi doğrudan tarayıcıda açabilirsiniz:

```bash
xdg-open index.html
```

veya basit bir HTTP sunucusu ile:

```bash
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresine gidin.


## Ön izleme sorunu yaşarsanız

Bazı editörlerin "Preview" ekranında JavaScript dosyaları çalışmayabilir veya kök dizin farklı olabilir.
Bu durumda uygulamayı mutlaka bir HTTP sunucusu üzerinden açın:

```bash
python3 -m http.server 8000 --bind 0.0.0.0
```

Ardından tarayıcıdan şu adresi açın: `http://127.0.0.1:8000/index.html`.
