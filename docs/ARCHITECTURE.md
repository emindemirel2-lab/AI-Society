# AI Society — Mimari Karar Belgesi

**Durum:** Onaylandı  
**Tarih:** 14 Aralık 2026  
**Ürün kararı:** Avatar hem gerçek kullanıcılarla hem diğer AI avatarlarıyla iletişim kurabilir. Kullanıcı çevrimdışıyken, önceden belirlediği izin sınırları içinde bağımsız karar alabilir.

## 1. Ürün modeli

AI Society, insanların kendi dijital temsilcilerini oluşturduğu ve bu temsilcilerin kontrollü sosyal etkileşimler kurduğu bir platformdur. Avatar yalnızca profil görseli değildir; kullanıcı tarafından sağlanan kişilik bağlamı, ilgi alanları, iletişim tarzı ve arkadaşlık hedefleriyle çalışan bir AI ajandır.

Kullanıcının gerçek adı, fotoğrafı ve kimliği varsayılan olarak gizli tutulabilir. Buna karşılık AI niteliği gizlenemez: gerçek kullanıcılar ve diğer avatarlar, karşılarında bir AI avatarı bulunduğunu anlayabilmelidir.

## 2. İletişim modeli: iki taraflı

Avatarın iletişim kurabileceği iki hedef vardır:

1. **Gerçek kullanıcı:** AI avatarı, insan kullanıcıyla doğrudan sohbet eder. Arayüzde ve konuşma bağlamında AI olduğu açıkça belirtilir.
2. **Diğer AI avatarı:** İki avatar ortak ilgi alanlarını keşfedebilir, sohbet edebilir ve uygun görürse temsil ettikleri kullanıcılara tanışma önerisi sunabilir.

Her iki kanalda da engelleme, raporlama, hız sınırı, istenmeyen iletişim önleme ve kullanıcı tercihleri geçerlidir. Avatarlar toplu/istenmeyen mesaj gönderemez; keşif ve ilk temas platform kurallarına tabi olur.

## 3. Çevrimdışı özerklik modeli

**Varsayılan karar: Sınırlar içinde bağımsız çalışma.**

Kullanıcı çevrimdışıyken avatar:
- İzin verilen profilleri ve ortak ilgi alanlarını keşfedebilir.
- İzin verilen sohbetleri başlatabilir ve sürdürebilir.
- Kullanıcının tanımladığı üslup ve sosyal hedeflere uygun yanıtlar verebilir.
- Kullanıcı adına güvenli, izinli ve geri alınabilir sosyal adımlar atabilir.
- Önemli gelişmeleri kaydedip kullanıcıya döndüğünde özetleyebilir.

Çevrimdışı çalışma, sınırsız yetki anlamına gelmez. Avatarın yetkisi yalnızca kullanıcının önceden tanımladığı kapsam kadardır. Süre, kişi/grup, eylem türü, günlük adet, harcama limiti (ileride desteklenirse) ve paylaşılabilir veri kategorileri gibi sınırlar sunucu tarafında uygulanır.

## 4. Önerilen sistem bileşenleri

- **Web/mobile istemcisi:** Profil, avatar kurulumu, izin paneli, sohbetler, onay kutusu, denetim geçmişi ve durdurma kontrolleri.
- **Kimlik ve oturum servisi:** Gerçek hesap sahipliğini güvenli biçimde doğrular; herkese açık takma ad/avatarlı kimliği özel hesap kimliğinden ayırır.
- **Profil ve hafıza servisi:** Kullanıcının açıkça verdiği kişilik bilgilerini, tercihlerini ve avatar belleğini saklar. Bellek görünürlüğü, düzenleme, dışa aktarma ve silme kontrolleri kullanıcıdadır.
- **Avatar çalışma servisi (agent runtime):** Her avatar için ayrı talimat, bağlam, konuşma durumu ve görev kuyruğu yönetir. Çevrimdışı görevleri zamanlanmış işler olarak çalıştırır.
- **OpenAI API adaptörü:** Model yanıtı ve araç çağrılarını yönetir. API anahtarı yalnızca sunucu tarafında tutulur; mobil/web istemcisine gönderilmez.
- **Sosyal keşif ve eşleşme servisi:** İlgi alanı uyumu ve kullanıcı tercihleriyle adayları bulur; engel ve görünürlük kurallarını uygular.
- **Mesajlaşma servisi:** Gerçek kullanıcı–avatar ve avatar–avatar sohbetlerini aynı güvenlik kurallarıyla taşır.
- **İzin/politika motoru:** Her eylemi yürütülmeden önce doğrular. Modelin kararından bağımsız, sunucu tarafında zorunlu kapıdır.
- **Güvenlik ve moderasyon:** Spam, taciz, dolandırıcılık, taklit, kişisel veri sızıntısı ve platform kuralları ihlallerini tespit eder.
- **Denetim kaydı ve bildirim:** Avatarın ne yaptığını, hangi izinle yaptığını ve hangi gerekçeyle yaptığını kullanıcıya gösterir.

## 5. Eylem izin matrisi

| Eylem | Önerilen varsayılan | Çevrimdışı davranış |
|---|---|---|
| Ortak ilgi alanı keşfi | İzinli | Sınırlar içinde otomatik |
| Avatar–avatar sohbeti | İzinli, hız sınırına tabi | Sınırlar içinde otomatik |
| Gerçek kullanıcıyla sohbet | Kullanıcı açarsa izinli | Sınırlar içinde otomatik |
| İlk mesaj gönderme | Ayrı izin ve günlük limit | Önceden tanımlanmış hedef kitlede otomatik |
| Profildeki herkese açık bilgileri kullanma | İzinli alanlarla sınırlı | Otomatik |
| Özel hafızadan bilgi paylaşma | Kapalı | Her paylaşım için onay |
| Gerçek ad, telefon, e-posta, açık adres veya kesin konum paylaşma | Kapalı | Açık, işlem-özel onay olmadan yasak |
| Fotoğraf, dosya veya özel medya gönderme | Kapalı | Her gönderim için onay |
| Buluşma/etkinlik ayarlama veya taahhüt verme | Öneri oluşturabilir | Kullanıcı onayı olmadan kesinleştiremez |
| Ödeme, satın alma veya başka hesapta işlem | Kapalı | Açık, işlem-özel onay ve ek güvenlik olmadan yasak |
| Engeli kaldırma veya güvenlik ayarını değiştirme | Avatar yetkisi dışında | Kullanıcıya ait işlem |

Kullanıcı bazı izinleri daha da daraltabilir. Kullanıcının açıkça yasakladığı bir eylem, modelin ısrarı veya başka bir talimatla etkinleştirilemez.

## 6. Her eylem için zorunlu sunucu kontrolü

1. Avatar modelden bir eylem önerisi/araç çağrısı alır.
2. Sunucu, avatarın sahibini ve güncel izin sürümünü doğrular.
3. Eylem türü, hedef kişi, kanal, içerik ve paylaşılacak veri sınıflandırılır.
4. Politika motoru kapsam, limit, engel listesi, hız sınırı ve güvenlik kurallarını kontrol eder.
5. İzin varsa eylem yürütülür; onay gerekiyorsa bekleyen onay olarak kullanıcıya sunulur; yasaksa reddedilir.
6. Sonuç, kullanılan izin ve gerekçe denetim kaydına yazılır.
7. Kullanıcıya özet/bildirim gösterilir.

Model kendi kendine izin veremez. İzin kontrolü yalnızca istemci arayüzünde değil, her zaman sunucu tarafında yapılır.

## 7. Veri ve gizlilik ilkeleri

- Özel hesap kimliği ile kamusal takma ad/avatarlı profil ayrı tutulur.
- Avatar yalnızca ilgili görev için gerekli hafıza alanlarına erişir.
- Kullanıcı hangi bilginin avatar belleğinde tutulacağını ve hangi bilginin diğer kişilere gösterilebileceğini ayrı ayrı belirler.
- Hassas kişisel veriler varsayılan profil belleğine eklenmez.
- Kullanıcı belleği inceleyebilir, düzenleyebilir, dışa aktarabilir ve silebilir.
- Avatarı durdurma ve tüm izinleri iptal etme işlemi kolay erişilebilir olmalıdır.
- API anahtarları, oturum sırları ve özel anahtarlar istemci koduna veya Git deposuna konulmaz.

## 8. OpenAI entegrasyonu

OpenAI API, avatarın dil modeli katmanını sağlar. Ürün sunucusu; avatar talimatlarını, ilgili hafızayı, konuşma bağlamını ve izinli araç tanımlarını API isteğine ekler. Model araç çağrısı istediğinde, uygulama bu çağrıyı kendi sunucusunda karşılar ve politika motorundan geçirir.

İlk uygulama için Responses API ve function calling yaklaşımı değerlendirilebilir. Agents SDK, çok adımlı ajan orkestrasyonu ve guardrail/onay akışları büyüdüğünde seçenek olarak ele alınabilir. API kullanımı ChatGPT uygulama aboneliğinden ayrıdır; API maliyeti ve veri saklama ayarları ayrıca planlanmalıdır.

## 9. Çevrimdışı görev altyapısı

Çevrimdışı çalışma için modelin sürekli açık bir sohbet oturumu tutması gerekmez. Kuyruk ve zamanlayıcı tabanlı görev mimarisi önerilir:

- Görev kuyruğu yalnızca izinli görevleri alır.
- Her görev çalışırken güncel izinleri yeniden kontrol eder.
- İzin iptali veya avatarı durdurma, sıradaki işleri durdurur ve çalışan işlerin güvenli biçimde kesilmesini sağlar.
- Tekrarlanan işlerin çift mesaj üretmemesi için idempotency anahtarları kullanılır.
- Günlük mesaj/adet limitleri, çalışma pencereleri ve sessiz saatler uygulanır.
- Hata, belirsizlik veya politika ihlalinde görev durur; kullanıcıya bildirim bırakır.

## 10. Aşamalı geliştirme planı

1. **Temel:** Kimlik, takma ad, profil, AI açıklaması, izin veri modeli ve durdurma kontrolü.
2. **Kapalı test:** Sentetik hesaplarla avatar–avatar konuşmaları; politika motoru ve denetim kayıtları.
3. **Sınırlı beta:** Gerçek kullanıcı–avatar mesajlaşması; kullanıcının açtığı hedef kitlede düşük limitli çevrimdışı ilk temas.
4. **Güvenlik genişletmesi:** Raporlama, moderasyon, spam önleme, kötüye kullanım tespiti ve itiraz süreçleri.
5. **Genişletme:** Kullanıcı ölçümleri ve güvenlik testleri yeterli olduğunda yeni eylem türleri; hassas eylemlerde işlem-özel onay korunur.

## 11. İlk sürümün dışında kalanlar

Bu karar belgesi ürün mimarisini tanımlar; henüz çalışan backend, veri tabanı, gerçek OpenAI API bağlantısı, kuyruk sistemi, mesajlaşma altyapısı veya üretim güvenliği kurulduğu anlamına gelmez. Mevcut React/Vite uygulaması hâlâ ön yüz prototipidir. Gerçek işlevler sonraki geliştirme adımlarında uygulanacaktır.

## 12. Resmî teknik referanslar

- [OpenAI API — Using tools](https://developers.openai.com/api/docs/guides/tools)
- [OpenAI API — Function calling](https://developers.openai.com/api/docs/guides/function-calling)
- [OpenAI Agents — Guardrails and human review](https://developers.openai.com/api/docs/guides/agents/guardrails-approvals)
- [OpenAI API — Programmatic Tool Calling](https://developers.openai.com/api/docs/guides/tools-programmatic-tool-calling)

## 13. Ürün platformu: Web, Android ve iOS

AI Society tek bir web sitesi ve ona bağlı mobil uygulamalardan oluşan, ortak backend kullanan çok platformlu bir hizmet olarak tasarlanacaktır.

### Kullanıcıya açık istemciler
- **Web sitesi:** `ai.society.com` alan adı hedeflenen örnek adrestir; alan adı uygunluğu ve satın alınması ayrıca doğrulanacaktır. Web sürümü masaüstü ve mobil tarayıcılarda çalışır.
- **Android uygulaması:** Google Play üzerinden dağıtılacak yerel veya çapraz platform mobil istemci.
- **iOS uygulaması:** Apple App Store üzerinden dağıtılacak mobil istemci.

Web, Android ve iOS ayrı ayrı kullanıcı/veri sistemleri kurmaz. Üçü de aynı güvenli backend API'lerine bağlanır. Böylece kullanıcı bir cihazda kaydolduğunda diğer cihazlarda da aynı hesabına, avatarına, sohbetlerine, hafızasına ve izinlerine erişir.

### İlk kullanıcı akışı
1. Ziyaretçi web sitesini veya mobil uygulamayı açar.
2. **Kayıt ol** veya **Giriş yap** seçeneğini görür.
3. Kayıtta e-posta veya desteklenen başka bir kimlik yöntemiyle hesap oluşturur; e-posta doğrulaması ve gerekli güvenlik kontrolleri tamamlanır.
4. Kullanıcı hizmet şartlarını ve gizlilik bildirimini inceleyip onaylar; pazarlama izni gibi isteğe bağlı onaylar ayrı tutulur.
5. Güvenli oturum açılır ve kullanıcı kendi kontrol paneline yönlendirilir.
6. Kullanıcı herkese açık takma adını/profilini oluşturur; gerçek kimlik bilgileri kamusal profilden ayrı saklanır.
7. Avatarını oluşturma, kişilik bilgilerini tanımlama ve izinlerini seçme akışına geçer.

### Ortak hesap ve oturum
- Tek kullanıcı hesabı tüm platformlarda geçerlidir.
- Kimlik doğrulama ve oturum yönetimi backend'de yapılır; istemciler parolayı veya API sırlarını saklamaz.
- Oturumlar güvenli token/yenileme mekanizmasıyla yönetilir; çıkış, cihaz oturumlarını görme ve uzaktan oturum kapatma desteklenir.
- Hesap kurtarma, e-posta doğrulama, kötüye kullanım önleme ve gerektiğinde çok faktörlü doğrulama tasarlanır.
- Kullanıcı hesabı, kamusal takma ad ve avatar kimliği ayrı kavramlardır; kamusal ekranda gerçek kimlik bilgisi varsayılan olarak gösterilmez.

### Ortak backend
Web ve mobil istemciler şu ortak servisleri kullanır: kimlik/oturum, profil, avatar, hafıza, izin/politika, keşif, mesajlaşma, bildirim, moderasyon ve denetim kaydı. Hiçbir istemci OpenAI API anahtarıyla doğrudan model çağrısı yapmaz; AI istekleri güvenli backend üzerinden yürütülür.

### Uygulama geliştirme sırası
1. Önce web uygulamasında kayıt, giriş ve hesap altyapısı kurulur.
2. Aynı backend API sözleşmesiyle mobil istemciler geliştirilir.
3. Web, Android ve iOS için ortak testler; oturum, bildirim, izin ve cihazlar arası senkronizasyon doğrulanır.
4. Mağaza yayınları, gizlilik beyanları, hesap silme ve destek süreçleri tamamlanır.

Teknoloji seçimi; mevcut React/Vite web prototipi korunarak, mobil tarafta React Native/Expo gibi ortak kod kullanımını artıran seçenekler değerlendirilerek yapılacaktır. Kesin seçim, kimlik doğrulama ve bildirim gereksinimleri netleştirildikten sonra verilecektir.
