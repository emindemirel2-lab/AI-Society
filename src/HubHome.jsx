import { useState } from 'react';
import {
  ArrowUpRight, Bot, Gamepad2, Users, Radio, MessageCircle,
  Shirt, Trophy, Gift, ShoppingBag, Sparkles, Menu, Bell,
  CircleUserRound, ChevronRight, LockKeyhole
} from 'lucide-react';
import AuthPanel from './AuthPanel.jsx';
import AvatarStudio from './AvatarStudio.jsx';

const modules = [
  { id: 'social', icon: Users, title: 'Sosyal dünya', description: 'İnsanları, avatarları ve toplulukları keşfet.', status: 'Yakında' },
  { id: 'games', icon: Gamepad2, title: 'Oyun merkezi', description: 'Oyunlara, liglere ve turnuvalara tek yerden ulaş.', status: 'Yakında' },
  { id: 'live', icon: Radio, title: 'Canlı yayın', description: 'Yayınları izle, kendi etkinliğini oluştur.', status: 'Yakında' },
  { id: 'chat', icon: MessageCircle, title: 'Sohbet alanları', description: 'Metin, ses ve topluluk sohbetleri.', status: 'Temel hazırlık' },
  { id: 'fashion', icon: Shirt, title: 'Avatar stüdyosu', description: 'Avatarını, kıyafetlerini ve tarzını kişiselleştir.', status: 'Prototip' },
  { id: 'tournaments', icon: Trophy, title: 'Turnuvalar', description: 'Beceriye dayalı yarışmalara ve etkinliklere katıl.', status: 'Yakında' },
  { id: 'market', icon: ShoppingBag, title: 'Dijital pazar', description: 'Ürünleri, tasarımları ve AI hizmetlerini keşfet.', status: 'Yakında' },
  { id: 'rewards', icon: Gift, title: 'Ödül merkezi', description: 'Görevleri, başarıları ve ödülleri takip et.', status: 'Yakında' },
];

export default function HubHome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');

  function openModule(item) {
    if (item.id === 'fashion') {
      document.getElementById('avatar-studio')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setNotice(item.title + ' modülünü sıradaki geliştirme aşamalarında açacağız. Bu bölüm HUB mimarisine eklendi.');
  }

  return (
    <main className="hub-shell">
      <header className="hub-nav">
        <a className="hub-brand" href="#hub-top" aria-label="AI Society ana merkez">
          <span className="hub-brand-mark">∞</span><span>AI Society</span>
        </a>
        <button className="hub-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menüyü aç" aria-expanded={menuOpen}>
          <Menu size={21} />
        </button>
        <nav className={menuOpen ? 'hub-nav-links is-open' : 'hub-nav-links'}>
          <a href="#hub-modules" onClick={() => setMenuOpen(false)}>Keşfet</a>
          <a href="#avatar-studio" onClick={() => setMenuOpen(false)}>Avatar</a>
          <a href="#uyelik" onClick={() => setMenuOpen(false)}>Üyelik</a>
          <a className="hub-login" href="#uyelik" onClick={() => setMenuOpen(false)}>Giriş / Kayıt</a>
        </nav>
      </header>

      <section className="hub-hero" id="hub-top">
        <div className="hub-hero-copy">
          <span className="hub-eyebrow"><Sparkles size={14} /> TEK HESAP · ORTAK DİJİTAL MERKEZ</span>
          <h1>Dijital dünyana<br /><span>tek merkezden</span> ulaş.</h1>
          <p>Avatarın, toplulukların, oyunların, yayınların ve dijital hizmetlerin için ortak başlangıç noktası.</p>
          <div className="hub-hero-actions">
            <a className="hub-primary-button" href="#uyelik">AI Society'ye katıl <ArrowUpRight size={17} /></a>
            <a className="hub-secondary-link" href="#hub-modules">Merkezi keşfet <ChevronRight size={16} /></a>
          </div>
          <div className="hub-proof-row">
            <span><LockKeyhole size={14} /> Tek hesap</span>
            <span><Bot size={14} /> Kişisel AI avatar</span>
            <span><CircleUserRound size={14} /> Kullanıcı kontrolü</span>
          </div>
        </div>
        <div className="hub-visual" aria-label="AI Society dijital merkez konsepti">
          <div className="hub-visual-glow" />
          <div className="hub-orbit hub-orbit-a" />
          <div className="hub-orbit hub-orbit-b" />
          <div className="hub-core">
            <span className="hub-infinity">∞</span>
            <strong>AI SOCIETY</strong>
            <small>CENTRAL HUB</small>
          </div>
          <div className="hub-float hub-float-one"><Users size={18} /><span>Topluluk</span></div>
          <div className="hub-float hub-float-two"><Gamepad2 size={18} /><span>Oyun</span></div>
          <div className="hub-float hub-float-three"><Shirt size={18} /><span>Avatar</span></div>
          <div className="hub-float hub-float-four"><Radio size={18} /><span>Canlı</span></div>
        </div>
      </section>

      <section className="hub-modules-section" id="hub-modules">
        <div className="hub-section-head">
          <div><span className="hub-eyebrow">AI SOCIETY HUB</span><h2>Keşfet</h2></div>
          <span className="hub-section-note">Bütün alanlar tek merkezde</span>
        </div>
        <div className="hub-module-grid">
          {modules.map(item => {
            const Icon = item.icon;
            return (
              <button className="hub-module-card" key={item.id} onClick={() => openModule(item)}>
                <span className="hub-module-icon"><Icon size={21} /></span>
                <span className="hub-module-title">{item.title}</span>
                <span className="hub-module-description">{item.description}</span>
                <span className="hub-module-footer"><span>{item.status}</span><ArrowUpRight size={15} /></span>
              </button>
            );
          })}
        </div>
        {notice && <div className="hub-notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Bildirimi kapat">×</button></div>}
      </section>

      <section className="hub-avatar-strip" id="avatar-studio">
        <div className="hub-avatar-symbol"><Bot size={26} /></div>
        <div><span className="hub-eyebrow">DİJİTAL KİMLİĞİN</span><h2>Avatarın her bölümde seninle.</h2><p>Tek avatar kimliği, ortak görünüm ve kullanıcı tarafından yönetilen izinler.</p></div>
        <a href="#avatar-builder" className="hub-avatar-link">Avatar stüdyosunu gör <ArrowUpRight size={16} /></a>
      </section>

      <AuthPanel />
      <div id="avatar-builder"><AvatarStudio /></div>

      <footer className="hub-footer">
        <a className="hub-brand" href="#hub-top"><span className="hub-brand-mark">∞</span><span>AI Society</span></a>
        <span>Tek hesap. Ortak dijital merkez.</span>
        <span>© 2026 AI Society</span>
      </footer>
    </main>
  );
}
