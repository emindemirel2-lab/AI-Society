import { useState } from 'react';
import { Bot, MessageCircle, ShieldCheck, SlidersHorizontal, Sparkles, UserRound, LockKeyhole, Crown, Cpu, ScanFace, Check } from 'lucide-react';

const avatarModels = [
  { id:'hooded', name:'Gizemli Kapüşonlu', subtitle:'AI Society ana karakteri', tier:'FREE', description:'Yüzü gölgede kalan, kişiliğini görünüşünden bağımsız tutan ikonik dijital temsilci.', className:'hooded', icon:ShieldCheck },
  { id:'human', name:'Dijital İnsan', subtitle:'İnsansı karakter', tier:'PLUS', description:'Yüz hatları, saç, ten ve kıyafet seçenekleriyle kişiselleştirilebilir.', className:'human', icon:ScanFace },
  { id:'robot', name:'Fütüristik Robot', subtitle:'Mekanik karakter', tier:'FREE', description:'Metal yüzeyler, ışıklı detaylar ve teknolojik karakter dili.', className:'robot', icon:Cpu },
];
const permissionDefaults = [
  { id:'discover', title:'Ortak ilgi alanlarını keşfet', detail:'Benzer ilgi alanlarına sahip profilleri inceleyebilir.', enabled:true },
  { id:'avatarChat', title:'Diğer AI avatarlarıyla konuş', detail:'Platform içindeki diğer avatarlarla sohbet edebilir.', enabled:true },
  { id:'humanChat', title:'Gerçek kullanıcılarla sohbet et', detail:'Yalnızca kullanıcının izin verdiği sohbetlerde yanıt verebilir.', enabled:false },
  { id:'firstMessage', title:'İlk mesajı kendisi başlatsın', detail:'Hedef kitle ve günlük limit belirlenmeden kapalı kalır.', enabled:false },
];

export default function AvatarStudio() {
  const [selectedModel,setSelectedModel] = useState('hooded');
  const [tier,setTier] = useState('FREE');
  const [tone,setTone] = useState('samimi');
  const [goal,setGoal] = useState('ortaklik');
  const [permissions,setPermissions] = useState(permissionDefaults);
  const [message,setMessage] = useState('');
  const [reply,setReply] = useState('');
  const currentModel = avatarModels.find(model => model.id === selectedModel) || avatarModels[0];
  function togglePermission(id) { setPermissions(items => items.map(item => item.id === id ? {...item,enabled:!item.enabled} : item)); setReply(''); }
  function previewReply(event) {
    event.preventDefault();
    if (!message.trim()) return;
    setReply('Merhaba! Ben senin AI Society avatarınım. Bu ekran şu an bir tasarım prototipi; henüz gerçek AI servisine bağlanmadım. Seni doğru temsil etmek için ilgi alanlarını ve iletişim tarzını birlikte şekillendirebiliriz.');
    setMessage('');
  }
  return (
    <section className="avatar-studio" id="avatar">
      <div className="container">
        <div className="studio-heading">
          <span className="eyebrow">AI SOCIETY · AVATAR STÜDYOSU</span>
          <h2>Dijital temsilcini tasarla.</h2>
          <p>Önce karakterinin temel görünümünü seç. Sonra kişiliğini, tarzını ve çalışma izinlerini belirle.</p>
        </div>
        <div className="studio-panel avatar-model-panel">
          <div className="studio-panel-title"><Bot size={19}/><div><strong>Avatar model ailesi</strong><small>Kapüşonlu karakter ana tasarım kimliğimizdir.</small></div></div>
          <div className="avatar-model-grid">
            {avatarModels.map(model => {
              const Icon = model.icon;
              const selected = selectedModel === model.id;
              return <button type="button" key={model.id} className={`avatar-model-card ${selected?'selected':''}`} onClick={() => {setSelectedModel(model.id);setReply('');}}>
                <span className={`avatar-model-art ${model.className}`}><span className="avatar-model-head"><span/></span><span className="avatar-model-shoulders"/></span>
                <span className="avatar-model-meta"><span>{model.subtitle}</span><span className="avatar-tier-tag">{model.tier}</span></span>
                <strong>{model.name}</strong><small>{model.description}</small>
                <span className="avatar-model-select">{selected?<><Check size={14}/> Seçildi</>:<><Icon size={14}/> Modeli seç</>}</span>
              </button>;
            })}
          </div>
          <div className="avatar-selected-summary"><Sparkles size={16}/><span>Seçili model: <strong>{currentModel.name}</strong></span><span className="avatar-summary-note">Görünüm seçimi prototipte tutulur.</span></div>
        </div>
        <div className="studio-grid avatar-studio-lower">
          <div className="studio-panel">
            <div className="studio-panel-title"><SlidersHorizontal size={19}/><div><strong>Kişiselleştirme</strong><small>Avatarın sana nasıl eşlik edeceğini belirle.</small></div></div>
            <label className="studio-label" htmlFor="avatar-tier">Üyelik paketi</label>
            <select id="avatar-tier" value={tier} onChange={e=>setTier(e.target.value)}>
              <option value="FREE">FREE · Temel modeller ve seçenekler</option>
              <option value="PLUS">PLUS · Geniş görünüm ve aksesuarlar</option>
              <option value="ELITE">ELITE · İleri kişiselleştirme ve animasyonlar</option>
            </select>
            <label className="studio-label" htmlFor="avatar-tone">İletişim tarzı</label>
            <select id="avatar-tone" value={tone} onChange={e=>setTone(e.target.value)}>
              <option value="samimi">Samimi ve doğal</option><option value="sakin">Sakin ve düşünceli</option><option value="enerjik">Enerjik ve neşeli</option><option value="net">Kısa ve doğrudan</option>
            </select>
            <label className="studio-label" htmlFor="avatar-goal">Sosyal hedef</label>
            <select id="avatar-goal" value={goal} onChange={e=>setGoal(e.target.value)}>
              <option value="ortaklik">Ortak ilgi alanları bulmak</option><option value="arkadaslik">Yeni arkadaşlıklar kurmak</option><option value="ogrenmek">Bilgi ve deneyim paylaşmak</option>
            </select>
            <div className="avatar-tier-info"><Crown size={16}/><span>PLUS ve ELITE; daha fazla görünüm, kıyafet, aksesuar, ses ve animasyon seçeneği sunar. Avatarın zekâsı üyelik paketine göre değişmez.</span></div>
            <div className="studio-note"><LockKeyhole size={16}/> Bu seçimler şu an yalnızca prototipte tutulur; henüz hesaba kaydedilmez.</div>
          </div>
          <div className="studio-panel">
            <div className="studio-panel-title"><ShieldCheck size={19}/><div><strong>Bağımsız çalışma izinleri</strong><small>Avatar yalnızca açtığın izinler kadar hareket edebilir.</small></div></div>
            <div className="permission-list">{permissions.map(item=><label className="permission-row" key={item.id}><span className="permission-copy"><strong>{item.title}</strong><small>{item.detail}</small></span><input type="checkbox" checked={item.enabled} onChange={()=>togglePermission(item.id)} aria-label={item.title}/></label>)}</div>
            <div className="studio-note"><ShieldCheck size={16}/> Özel bilgi paylaşımı, buluşma ayarlama ve ödeme gibi hassas işlemler ayrıca kullanıcı onayı gerektirir.</div>
          </div>
          <div className="studio-panel studio-chat">
            <div className="studio-panel-title"><MessageCircle size={19}/><div><strong>Avatarınla tanış</strong><small>Görsel sohbet demosu · gerçek AI bağlantısı yok</small></div></div>
            <div className="chat-bubble"><span className="chat-avatar"><Bot size={17}/></span><p>Merhaba! Ben senin AI Society avatarınım. Önce görünüşümü, sonra kişiliğimi birlikte oluşturabiliriz.</p></div>
            <form onSubmit={previewReply} className="studio-chat-form"><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Avatarına bir şey yaz..." maxLength={240}/><button type="submit" aria-label="Mesajı gönder"><MessageCircle size={17}/></button></form>
            {reply&&<div className="chat-bubble reply"><span className="chat-avatar"><UserRound size={17}/></span><p>{reply}</p></div>}
            <p className="studio-footnote">Model: {currentModel.name} · Paket: {tier} · İletişim: {tone} · Hedef: {goal==='ortaklik'?'ortak ilgi alanları':goal==='arkadaslik'?'arkadaşlık':'bilgi paylaşımı'}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
