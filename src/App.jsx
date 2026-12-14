import { useState } from 'react';
import AvatarStudio from './AvatarStudio.jsx';
import AuthPanel from './AuthPanel.jsx';
import { ArrowRight, Heart, ShieldCheck, Sparkles, Users, Eye, Menu, Leaf, Music2, Wrench, Camera, Mountain, UserRound, Image, WandSparkles } from 'lucide-react';

const features = [
  { icon: Heart, title: 'Olduğun gibi görün', text: 'Kendini anlatmak için kusursuz cümlelere ihtiyacın yok. Seni sen yapan yönlerinle tanın.' },
  { icon: Sparkles, title: 'AI avatarın, senin kontrolünde', text: 'Avatarın yapay zekâ ile oluşturulabilir; ama AI olduğu açıkça belirtilir. Kimliğin hakkında asla gerçek dışı iddialar üretmeyiz.' },
  { icon: ShieldCheck, title: 'Güven, baştan başlar', text: 'Gerçek kişi doğrulaması, gizlilik ve güvenli iletişim ürünün temel parçaları olacak.' }
];

const interests = [
  { label: 'Doğa', icon: Leaf },
  { label: 'Müzik', icon: Music2 },
  { label: 'Üretmek', icon: Wrench },
  { label: 'Fotoğraf', icon: Camera },
  { label: 'Kamp', icon: Mountain }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [about, setAbout] = useState('');
  const [selectedInterests, setSelectedInterests] = useState(['Doğa', 'Üretmek']);
  const [avatarMode, setAvatarMode] = useState('ai');
  const [previewReady, setPreviewReady] = useState(false);

  function toggleInterest(label) {
    setSelectedInterests(current => current.includes(label)
      ? current.filter(item => item !== label)
      : [...current, label]);
    setPreviewReady(false);
  }

  function createPreview(event) {
    event.preventDefault();
    setPreviewReady(true);
  }

  return (
    <main>
      <nav className="nav container">
        <a className="brand" href="#top" aria-label="AI Society ana sayfa">
          <span className="brand-mark">✳</span> AI Society
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menüyü aç" aria-expanded={menuOpen}>
          <Menu size={22} />
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#fikir" onClick={() => setMenuOpen(false)}>Fikir</a>
          <a href="#uyelik" className="nav-cta" onClick={() => setMenuOpen(false)}>Üye ol / Giriş</a>
          <a href="#guven" onClick={() => setMenuOpen(false)}>Güven</a>
          <a href="#profil" className="nav-cta" onClick={() => setMenuOpen(false)}>Profilini dene <ArrowRight size={16} /></a>
        </div>
      </nav>

      <section className="hero container" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> İnsan odaklı yeni bir sosyal alan</div>
          <h1>Kalabalıkta kaybolma.<br /><span>Kendin gibi</span> bağ kur.</h1>
          <p className="hero-lead">Herkes kendini kolayca ifade edemeyebilir. AI Society, kendini anlatmanı kolaylaştırmak ve ortak ilgi alanlarına sahip gerçek insanlarla tanışmanı sağlamak için tasarlanıyor.</p>
          <div className="hero-actions">
            <a className="button primary" href="#profil">Profilini oluşturmayı dene <ArrowRight size={18} /></a>
            <a className="text-link" href="#guven"><ShieldCheck size={17} /> Güven yaklaşımımız</a>
          </div>
          <p className="microcopy">İlk prototip aşamasındayız. Buradaki bilgiler sunucuya gönderilmez ve kaydedilmez.</p>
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
          <p>AI avatarı kullanan kişi bunu açıkça belirtecek. Avatar, kişinin kendini ifade etmesine yardımcı olacak; başka bir insanı taklit etmek veya sahte kimlik yaratmak için kullanılmayacak. Gerçek kişi ile yapay zekâ avatarı her zaman ayırt edilebilir olacak.</p>
        </div>
      </section>

      <section className="profile-builder" id="profil">
        <div className="container builder-layout">
          <div className="builder-intro">
            <span className="eyebrow">İLK ETKİLEŞİMLİ PROTOTİP</span>
            <h2>Kendini birkaç kelimeyle anlat.</h2>
            <p>Uzun uzun yazmak zorunda değilsin. Önce ilgi alanlarını seç, istersen kendinden biraz bahset. AI Society'nin profil deneyimini böyle şekillendireceğiz.</p>
            <div className="privacy-note"><ShieldCheck size={18} /><span>Bu deneme yalnızca bu ekranda çalışır. Bilgilerin kaydedilmez, gönderilmez.</span></div>
          </div>
          <form className="builder-form" onSubmit={createPreview}>
            <label htmlFor="displayName">Sana nasıl hitap edelim?</label>
            <input id="displayName" value={displayName} onChange={e => { setDisplayName(e.target.value); setPreviewReady(false); }} placeholder="Bir isim veya takma ad" maxLength={32} />
            <span className="field-label">Neler ilgini çekiyor?</span>
            <div className="interest-options">
              {interests.map(({ label, icon: Icon }) => (
                <button type="button" key={label} className={`interest-chip ${selectedInterests.includes(label) ? 'selected' : ''}`} onClick={() => toggleInterest(label)} aria-pressed={selectedInterests.includes(label)}>
                  <Icon size={16} /> {label}
                </button>
              ))}
            </div>
            <span className="field-label">Profilinde nasıl görünmek istersin?</span>
            <div className="avatar-choice">
              <button type="button" className={`avatar-choice-card ${avatarMode === 'ai' ? 'selected' : ''}`} onClick={() => { setAvatarMode('ai'); setPreviewReady(false); }} aria-pressed={avatarMode === 'ai'}>
                <span className="choice-icon"><WandSparkles size={20} /></span>
                <strong>AI avatar</strong>
                <small>Yapay zekâ ile oluşturulacak; AI olduğu açıkça etiketlenecek.</small>
                <span className="choice-check">{avatarMode === 'ai' ? 'Seçildi' : 'Seç'}</span>
              </button>
              <button type="button" className={`avatar-choice-card ${avatarMode === 'photo' ? 'selected' : ''}`} onClick={() => { setAvatarMode('photo'); setPreviewReady(false); }} aria-pressed={avatarMode === 'photo'}>
                <span className="choice-icon"><Image size={20} /></span>
                <strong>Kendi fotoğrafım</strong>
                <small>Gerçek fotoğrafını daha sonra güvenli şekilde ekleyebilirsin.</small>
                <span className="choice-check">{avatarMode === 'photo' ? 'Seçildi' : 'Seç'}</span>
              </button>
            </div>
            <div className="honesty-note"><ShieldCheck size={16} /> Kimse başka biriymiş gibi gösterilmeyecek. AI avatarlar gerçek fotoğraf olarak sunulmayacak.</div>
            <label htmlFor="about">Kendinden bahsetmek ister misin? <span className="optional">(İsteğe bağlı)</span></label>
            <textarea id="about" rows="3" value={about} onChange={e => { setAbout(e.target.value); setPreviewReady(false); }} maxLength={180} placeholder="Örneğin: Doğada vakit geçirmeyi, yeni şeyler üretmeyi severim..." />
            <div className="form-bottom"><small>{about.length}/180</small><button className="button primary" type="submit"><UserRound size={17} /> Profil önizlemesini oluştur</button></div>
            {previewReady && (
              <div className="profile-preview" role="status">
                <div className="preview-avatar"><UserRound size={25} /></div>
                <div className="preview-content">
                  <span className="preview-label">SENİN TASLAK PROFİLİN</span>
                  <h3>{displayName.trim() || 'Yeni bir yüz'}</h3>
                  <span className={`avatar-disclosure ${avatarMode === 'ai' ? 'ai' : 'photo'}`}>{avatarMode === 'ai' ? '✦ AI ile oluşturulacak avatar' : '● Gerçek fotoğraf seçeneği'}</span>
                  <p>{about.trim() || 'Henüz kendinden bahsetmedin. Bu da sorun değil.'}</p>
                  <div className="tag-row">{selectedInterests.length ? selectedInterests.map(item => <span key={item}>{item}</span>) : <span>İlgi alanı seçilmedi</span>}</div>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      <AuthPanel />

      <AvatarStudio />

      <footer className="footer container">
        <a className="brand" href="#top"><span className="brand-mark">✳</span> AI Society</a>
        <span>İnsanlar arasında gerçek bağlar kurmak için.</span>
        <span>© 2026 AI Society · Prototip</span>
      </footer>
    </main>
  );
}