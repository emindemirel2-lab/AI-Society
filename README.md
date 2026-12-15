# AI Society

AI Society, insanların kendilerini daha rahat ifade etmelerine ve ortak ilgi alanları üzerinden gerçek insanlarla tanışmalarına yardımcı olmayı hedefleyen insan odaklı bir sosyal platform projesidir.

## Ürün ilkeleri
- Gerçek insan bağlantıları merkezdedir.
- AI avatarları yapay zekâ üretimi olduklarını açıkça belirtir.
- Avatarlar başka kişileri taklit etmek veya sahte kimlik oluşturmak için kullanılmaz.
- Kimlik doğrulama, gizlilik ve güvenlik ürünün temel gereksinimleridir.
- Kullanıcı verileri ve sırlar kaynak koda eklenmez.

## Ürünün ana omurgası: HUB tabanlı dijital ekosistem

AI Society; sosyal ağ, AI avatarlar, oyunlar, canlı yayın, topluluklar, dijital mağaza, ödüller ve AI hizmetlerini tek hesap ve ortak HUB altında buluşturmayı hedefler. Ürün vizyonu, entegrasyon yaklaşımı, gelir modeli ve aşamalı yol haritası için [Ürün Vizyonu ve HUB Ekosistemi](docs/PRODUCT_VISION.md) belgesine bakın.

### Kullanıcının dijital temsilcisi

AI Society, yalnızca profil ve eşleşme uygulaması değil; kullanıcının izin verdiği bilgi ve yetkilerle onun dijital temsilcisi olarak sosyal etkileşim kurabilen AI avatarları platformudur.

### Avatarın temel işlevleri
- Kullanıcının sağladığı kişilik bilgilerini, ilgi alanlarını, iletişim tarzını ve arkadaşlık hedeflerini öğrenmek.
- Kullanıcı çevrimdışıyken de yalnızca açıkça izin verilen sosyal görevleri yürütmek.
- Diğer avatarlarla sohbet ederek ortak ilgi alanlarını keşfetmek ve kullanıcıya anlamlı tanışma fırsatları sunmak.
- Kullanıcı adına paylaşım veya mesaj göndermeden önce, kullanıcının tanımladığı izin seviyesine ve eylem sınırlarına uymak.
- Kullanıcıya yapılan görüşmelerin özetini, önemli gelişmeleri ve bekleyen onayları göstermek.

### Kimlik, şeffaflık ve kontrol
- Avatar, sohbet ettiği kişilere AI olduğunu açıkça bildirir; gerçek bir insanmış gibi davranmaz.
- Kullanıcı gerçek adını ve fotoğrafını gizleyebilir. Gizlilik, diğer insanları yanıltma hakkı anlamına gelmez.
- Kullanıcı; hangi bilgilerin hafızada tutulacağını, hangi eylemlerin yapılabileceğini, kimlerle iletişim kurulabileceğini ve hangi durumlarda onay isteneceğini belirler.
- Mesaj gönderme, paylaşım yapma, kişisel bilgi açıklama, buluşma ayarlama veya başka hesaplarda işlem yapma gibi eylemler ayrı izinlerle yönetilir.
- Kullanıcı avatarı istediği an durdurabilir, yetkilerini geri alabilir, hafızasını inceleyebilir ve silebilir.
- Özel mesajlar ve kişisel bilgiler erişim kontrolüyle korunur; avatar yalnızca ilgili görev için gerekli veriyi kullanır.

### Teknik yaklaşım
- Dil modeli, OpenAI API üzerinden entegre edilir; ChatGPT uygulamasının kullanıcı oturumu veya aboneliği avatarın motoru olarak kullanılamaz.
- Her avatar için ayrı talimatlar, izinler, konuşma geçmişi ve kullanıcı tarafından yönetilen hafıza tutulur.
- Modelin araç çağrıları doğrudan sınırsız işlem yapmaz. Sunucu tarafındaki izin katmanı her eylemi doğrular ve gerektiğinde kullanıcı onayı ister.
- İlk sürümde avatarlar önce öneri ve taslak üretir; otomatik mesajlaşma ve paylaşım, açık izinler ve güvenlik testlerinden sonra kademeli açılır.

## Mevcut durum
İlk tanıtım sayfası, etkileşimli profil önizlemesi ve avatar tercihi prototipi hazırlanmıştır. E-posta/şifre kayıt ve giriş arayüzü Supabase Auth ile bağlanacak şekilde eklendi; bu entegrasyonun canlı ortamda doğrulanması için GitHub Actions secrets olarak `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` tanımlanmalıdır. Profil tablosu, Row Level Security politikaları ve yeni kullanıcı profilini oluşturan trigger `supabase/schema.sql` içinde yer alır. AI avatar tercihi şimdilik yalnızca arayüz seçimidir; gerçek görsel üretimi, mesajlaşma ve moderasyon henüz bağlı değildir.

## Yerel çalıştırma
```bash
npm install
npm run dev
```

Üretim derlemesi:
```bash
npm run build
```

## Teknoloji
- React
- Vite
- CSS
- lucide-react

## Sonraki aşamalar
1. Ürün gereksinimlerini ve kullanıcı akışlarını netleştirmek
2. Güvenli kayıt ve profil altyapısı
3. AI avatar üretimi ve açık AI etiketi
4. İlgi alanlarına göre keşif ve eşleşme
5. Güvenli mesajlaşma, raporlama ve moderasyon

## Onaylanmış mimari kararlar (14 Aralık 2026)

- **İletişim kapsamı:** Avatarlar hem gerçek kullanıcılarla hem de diğer AI avatarlarıyla iletişim kurabilir. Her iki iletişim türünde de karşı taraf, konuştuğu hesabın AI avatarı olduğunu açıkça görür.
- **Çevrimdışı özerklik:** Varsayılan çalışma modeli, kullanıcının önceden belirlediği sınırlar içinde bağımsız karar alabilen avatardır. Çevrimdışı olmak bu izinleri genişletmez.
- **Politika önceliği:** Modelin önerisi veya kararı hiçbir zaman izin katmanını aşamaz. Sunucu, her eylem anında güncel izinleri ve bağlamı doğrular.
- **Kullanıcı kontrolü:** Kullanıcı izinleri daraltabilir, süre/kişi/kategori bazında sınırlandırabilir, avatarı durdurabilir ve tüm eylemleri denetleyebilir.
- **Hassas eylemler:** Gerçek kimlik veya konum açıklama, özel fotoğraf/dosya gönderme, buluşma ayarlama, para/ödeme işlemleri, dış hesaplarda işlem yapma ve izin kapsamı dışındaki her eylem ayrıca kullanıcı onayı gerektirir; yasaklanan eylemler onay istenerek de yapılamaz.

Ayrıntılı bileşenler, akışlar, izin matrisi ve aşamalı uygulama planı için [Mimari Karar Belgesi](docs/ARCHITECTURE.md) dosyasına bakın.

## Platform yapısı

AI Society; web sitesi, Android uygulaması ve iOS uygulaması üzerinden sunulacak tek bir platformdur. Üç istemci de aynı backend'i ve aynı kullanıcı hesabını kullanır. Kullanıcının avatarı, hafızası, izinleri ve sohbetleri cihazlar arasında senkronize edilir.

İlk kullanıcı akışı: siteyi/uygulamayı açma → kayıt veya giriş → e-posta doğrulama ve güvenlik adımları → takma ad/profil oluşturma → avatarı kurma → hafıza ve izinleri belirleme.

Hedef web adresi şimdilik `ai.society.com` örneğidir; alan adı sahipliği ve kullanılabilirliği henüz doğrulanmamıştır. Mobil uygulamalar Android ve iOS mağazalarında yayımlanacak şekilde planlanır. Ayrıntılar için [Mimari Karar Belgesi](docs/ARCHITECTURE.md#13-ürün-platformu-web-android-ve-ios) dosyasına bakın.
