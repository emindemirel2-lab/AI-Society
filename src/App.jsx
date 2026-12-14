import { useState } from 'react';
import { ArrowRight, Heart, ShieldCheck, Sparkles, Users, MessageCircle, Eye, Menu } from 'lucide-react';

const features = [
  {
    icon: Heart,
    title: 'Olduğun gibi görün',
    text: 'Kendini anlatmak için kusursuz cümlelere ihtiyacın yok. Seni sen yapan yönlerinle tanın.'
  },
  {
    icon: Sparkles,
    title: 'AI avatarın, senin kontrolünde',
    text: 'Avatarın yapay zekâ ile oluşturulabilir; ama AI olduğu açıkça belirtilir. Kimliğin hakkında asla gerçek dışı iddialar üretmeyiz.'
  },
  {
    icon: ShieldCheck,
    title: 'Güven, baştan başlar',
    text: 'Gerçek kişi doğrulaması, gizlilik ve güvenli iletişim ürünün temel parçaları olacak.'
  }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState('');

  function joinWaitlist(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setNotice('Teşekkürler! Bekleme listesi kaydı için sonraki aşamada güvenli kayıt altyapısını bağlayacağız.');
  }

  return (
    <main>
      <nav className="nav container">
        <a className="brand" href="#top" aria-label="AI Society ana sayfa">
          <span className="brand-mark">✳</span> AI Society
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menüyü aç">
          <Menu size={22} />
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#fikir">Fikir</a>
          <a href="#guven">Güven</a>
          <a href="#katil" className="nav-cta">Gelişmeleri takip et <ArrowRight size={16} /></a>
        </div>
      </nav>

      <section className="hero container" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> İnsan odaklı yeni bir sosyal alan</div>
          <h1>Kalabalıkta kaybolma.<br /><span>Kendin gibi</span> bağ kur.</h1>
          <p className="hero-lead">Herkes kendini kolayca ifade edemeyebilir. AI Society, kendini anlatmanı kolaylaştırmak ve ortak ilgi alanlarına sahip gerçek insanlarla tanışmanı sağlamak için tasarlanıyor.</p>
          <div className="hero-actions">
            <a className="button primary" href="#fikir">Fikri keşfet <ArrowRight size={18} /></a>
            <a className="text-link" href="#guven"><ShieldCheck size={17} /> Güven yaklaşımımız</a>
          </div>
          <p className="microcopy">Henüz geliştirme aşamasındayız. Bu sayfa ürünün ilk tanıtım taslağıdır.</p>
        </div>
        <div className="hero-art" aria-label="AI Society topluluk konsept görseli">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="profile-card card-back">
            <div className="avatar avatar-lilac">A</div>
            <div><b>Ortak meraklar</b><small>Doğa · Tasarım · Müzik</small></div>
          </div>
          <div className="profile-card card-main">
            <div className="card-top"><span className="live-dot" /> Tanışmaya açık</div>
            <div className="avatar avatar-main"><Users size={38} /></div>
            <h3>Gerçek insanlar.<br />Samimi sohbetler.</h3>
            <p>Önce ortak noktalar, sonra güzel dostluklar.</p>
            <div className="tag-row"><span>Doğa</span><span>Üretmek</span><span>Keşfetmek</span></div>
          </div>
          <div className="floating-note"><Sparkles size={16} /> AI destekli, insan odaklı</div>
        </div>
      </section>

      <section className="principles" id="fikir">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">NASIL BİR YER?</span>
            <h2>Teknoloji araç olsun.<br /><span>İnsan, merkezde kalsın.</span></h2>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text }) => (
              <article className="feature" key={title}>
                <div className="feature-icon"><Icon size={22} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="trust container" id="guven">
        <div className="trust-icon"><Eye size={25} /></div>
        <div>
          <span className="eyebrow">EN ÖNEMLİ İLKE</span>
          <h2>Yapay olanı gerçekmiş gibi göstermeyeceğiz.</h2>
          <p>AI avatarı kullanan kişi bunu açıkça belirtecek. Avatar, kişinin kendini ifade etmesine yardımcı olacak; başka bir insanı taklit etmek veya sahte kimlik yaratmak için kullanılmayacak.</p>
        </div>
      </section>

      <section className="join-section" id="katil">
        <div className="container join-inner">
          <div>
            <span className="eyebrow">İLK ADIM</span>
            <h2>Bu topluluğu birlikte şekillendirelim.</h2>
            <p>Ürün henüz yayında değil. Kayıt ve e-posta gönderimi altyapısı kurulmadı.</p>
          </div>
          <form className="join-form" onSubmit={joinWaitlist}>
            <label htmlFor="email">E-posta adresin</label>
            <div className="input-row">
              <input id="email" type="email" placeholder="ornek@eposta.com" value={email} onChange={e => setEmail(e.target.value)} required />
              <button type="submit" aria-label="Bekleme listesi hakkında bilgi al"><ArrowRight /></button>
            </div>
            <small>Bu demo form şu anda e-posta kaydetmez veya göndermez.</small>
            {notice && <p className="notice" role="status">{notice}</p>}
          </form>
        </div>
      </section>

      <footer className="footer container">
        <a className="brand" href="#top"><span className="brand-mark">✳</span> AI Society</a>
        <span>İnsanlar arasında gerçek bağlar kurmak için.</span>
        <span>© 2026 AI Society · Geliştirme aşamasında</span>
      </footer>
    </main>
  );
}