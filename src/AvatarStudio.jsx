import { useState } from 'react';
import { Bot, MessageCircle, ShieldCheck, SlidersHorizontal, Sparkles, UserRound, LockKeyhole } from 'lucide-react';

const permissionDefaults = [
  { id: 'discover', title: 'Ortak ilgi alanlarını keşfet', detail: 'Benzer ilgi alanlarına sahip profilleri inceleyebilir.', enabled: true },
  { id: 'avatarChat', title: 'Diğer AI avatarlarıyla konuş', detail: 'İlk aşamada yalnızca platform içindeki avatarlarla sohbet edebilir.', enabled: true },
  { id: 'humanChat', title: 'Gerçek kullanıcılarla sohbet et', detail: 'Yalnızca kullanıcının izin verdiği sohbetlerde yanıt verebilir.', enabled: false },
  { id: 'firstMessage', title: 'İlk mesajı kendisi başlatsın', detail: 'Açık hedef kitle ve günlük limit belirlenmeden kapalı kalır.', enabled: false },
];

export default function AvatarStudio() {
  const [tone, setTone] = useState('samimi');
  const [goal, setGoal] = useState('ortaklik');
  const [permissions, setPermissions] = useState(permissionDefaults);
  const [message, setMessage] = useState('');
  const [reply, setReply] = useState('');

  function togglePermission(id) {
    setPermissions(items => items.map(item => item.id === id ? { ...item, enabled: !item.enabled } : item));
    setReply('');
  }

  function previewReply(event) {
    event.preventDefault();
    const clean = message.trim();
    if (!clean) return;
    setReply('Merhaba! Ben senin AI Society avatarınım. Şu anda yalnızca bu prototipte çalışıyorum; gerçek bir kullanıcıya veya AI servisine bağlanmadım. Seni daha iyi temsil edebilmem için ilgi alanlarını ve iletişim tarzını birlikte şekillendirebiliriz.');
  }

  return (
    <section className="avatar-studio" id="avatar">
      <div className="container">
        <div className="studio-heading">
          <span className="eyebrow">SONRAKİ ADIM · AVATAR STÜDYOSU</span>
          <h2>Seni temsil edecek avatarı tanı.</h2>
          <p>Bu ekran, avatarın kişiliğini ve hareket alanını nasıl kontrol edeceğini gösteren ilk taslaktır.</p>
        </div>
        <div className="studio-grid">
          <div className="studio-panel">
            <div className="studio-panel-title"><Bot size={19} /><div><strong>Avatar kimliği</strong><small>Yapay zekâ olduğu her zaman görünür.</small></div></div>
            <div className="ai-identity"><div className="ai-orb"><Sparkles size={27} /></div><div><strong>Senin AI avatarın</strong><span><span className="status-dot" /> AI AVATAR · PROTOTİP</span></div></div>
            <label className="studio-label" htmlFor="avatar-tone">İletişim tarzı</label>
            <select id="avatar-tone" value={tone} onChange={e => setTone(e.target.value)}>
              <option value="samimi">Samimi ve doğal</option>
              <option value="sakin">Sakin ve düşünceli</option>
              <option value="enerjik">Enerjik ve neşeli</option>
              <option value="net">Kısa ve doğrudan</option>
            </select>
            <label className="studio-label" htmlFor="avatar-goal">Sosyal hedef</label>
            <select id="avatar-goal" value={goal} onChange={e => setGoal(e.target.value)}>
              <option value="ortaklik">Ortak ilgi alanları bulmak</option>
              <option value="arkadaslik">Yeni arkadaşlıklar kurmak</option>
              <option value="ogrenmek">Bilgi ve deneyim paylaşmak</option>
            </select>
            <div className="studio-note"><LockKeyhole size={16} /> Bu ayarlar şu an yalnızca ekrandaki prototipte tutulur; hesaba kaydedilmez.</div>
          </div>
          <div className="studio-panel">
            <div className="studio-panel-title"><SlidersHorizontal size={19} /><div><strong>Bağımsız çalışma izinleri</strong><small>Avatar yalnızca açtığın izinler kadar hareket edebilir.</small></div></div>
            <div className="permission-list">
              {permissions.map(item => <label className="permission-row" key={item.id}>
                <span className="permission-copy"><strong>{item.title}</strong><small>{item.detail}</small></span>
                <input type="checkbox" checked={item.enabled} onChange={() => togglePermission(item.id)} aria-label={item.title} />
              </label>)}
            </div>
            <div className="studio-note"><ShieldCheck size={16} /> Özel bilgi paylaşımı, buluşma ayarlama ve ödeme gibi işlemler bu izinlerle hiçbir zaman otomatik açılmaz.</div>
          </div>
          <div className="studio-panel studio-chat">
            <div className="studio-panel-title"><MessageCircle size={19} /><div><strong>Avatarla tanış</strong><small>Görsel sohbet demosu · gerçek AI bağlantısı yok</small></div></div>
            <div className="chat-bubble"><span className="chat-avatar"><Bot size={17} /></span><p>Merhaba! Ben senin AI avatarın olacağım. Seni doğru temsil etmek için önce seni tanımam gerekiyor.</p></div>
            <form onSubmit={previewReply} className="studio-chat-form">
              <input value={message} onChange={e => setMessage(e.target.value)} placeholder="Avatarına bir şey yaz..." maxLength={240} />
              <button type="submit" aria-label="Mesajı gönder"><MessageCircle size={17} /></button>
            </form>
            {reply && <div className="chat-bubble reply"><span className="chat-avatar"><UserRound size={17} /></span><p>{reply}</p></div>}
            <p className="studio-footnote">Seçtiğin tarz: {tone}. Hedef: {goal === 'ortaklik' ? 'ortak ilgi alanları' : goal === 'arkadaslik' ? 'arkadaşlık' : 'bilgi paylaşımı'}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
