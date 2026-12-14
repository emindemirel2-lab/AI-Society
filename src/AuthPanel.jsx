import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { LockKeyhole, ShieldCheck, UserRound } from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export default function AuthPanel() {
  const [mode, setMode] = useState('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!supabase) return;
    setLoading(true); setMessage(''); setIsError(false);
    try {
      if (mode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { display_name: displayName.trim() } }
        });
        if (error) throw error;
        setMessage(data.session
          ? 'Hesabın oluşturuldu. AI Society’ye hoş geldin!'
          : 'Kayıt isteğin alındı. E-posta adresine gelen doğrulama bağlantısına tıklayarak hesabını etkinleştir.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        setMessage('Giriş başarılı. Hoş geldin!');
      }
    } catch (error) {
      setIsError(true);
      setMessage(error.message || 'İşlem tamamlanamadı. Bilgilerini kontrol edip tekrar dene.');
    } finally { setLoading(false); }
  }

  async function resetPassword() {
    if (!supabase || !email.trim()) {
      setIsError(true); setMessage('Şifre sıfırlama bağlantısı için önce e-posta adresini yaz.');
      return;
    }
    setLoading(true); setMessage(''); setIsError(false);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: window.location.origin + window.location.pathname
    });
    setLoading(false);
    if (error) { setIsError(true); setMessage(error.message); }
    else setMessage('Şifre sıfırlama bağlantısı e-posta adresine gönderildi.');
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) { setIsError(true); setMessage(error.message); }
    else setMessage('Oturum kapatıldı.');
  }

  return (
    <section className="auth-section" id="uyelik">
      <div className="container auth-layout">
        <div className="auth-intro">
          <span className="eyebrow">AI SOCIETY ÜYELİĞİ</span>
          <h2>Topluluğa katıl.<br /><span>Kendin gibi</span> bağ kur.</h2>
          <p>Hesabını oluşturduğunda profilini ve avatarını geliştirebileceğin kişisel alanın açılacak. E-posta doğrulaması güvenli üyeliğin ilk adımıdır.</p>
          <div className="privacy-note"><ShieldCheck size={18} /><span>Şifren AI Society tarafından okunamaz. Kimlik doğrulama güvenli kimlik sağlayıcısı üzerinden yapılır.</span></div>
        </div>
        <div className="auth-card">
          {!supabase ? (
            <>
              <div className="studio-panel-title"><LockKeyhole size={19} /><div><strong>Üyelik altyapısı hazırlanıyor</strong><small>Güvenli kayıt için bağlantı ayarı gerekli.</small></div></div>
              <p className="auth-message">Kayıt ekranı hazır. Gerçek hesap açılabilmesi için Supabase projesinin kurulması ve GitHub Actions bölümüne VITE_SUPABASE_URL ile VITE_SUPABASE_ANON_KEY değişkenlerinin eklenmesi gerekiyor. Bu bilgiler eklenmeden üyelik aktif değildir.</p>
            </>
          ) : session ? (
            <>
              <div className="studio-panel-title"><UserRound size={19} /><div><strong>Hesabın açık</strong><small>{session.user.email}</small></div></div>
              <div className="auth-account"><span>AI Society hesabına giriş yaptın.</span><button type="button" onClick={signOut}>Çıkış yap</button></div>
            </>
          ) : (
            <>
              <div className="auth-tabs">
                <button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setMessage(''); }}>Üye ol</button>
                <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setMessage(''); }}>Giriş yap</button>
              </div>
              <form onSubmit={handleSubmit}>
                {mode === 'signup' && <>
                  <label htmlFor="auth-name">Adın veya kullanacağın isim</label>
                  <input id="auth-name" value={displayName} onChange={e => setDisplayName(e.target.value)} autoComplete="nickname" maxLength={40} required placeholder="Adın" />
                </>}
                <label htmlFor="auth-email">E-posta</label>
                <input id="auth-email" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required placeholder="ornek@eposta.com" />
                <label htmlFor="auth-password">Şifre</label>
                <input id="auth-password" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength={8} required placeholder="En az 8 karakter" />
                <button className="button primary auth-submit" type="submit" disabled={loading}>{loading ? 'İşleniyor…' : mode === 'signup' ? 'Hesap oluştur' : 'Giriş yap'}</button>
              </form>
              {mode === 'login' && <button className="auth-reset" type="button" onClick={resetPassword} disabled={loading}>Şifremi unuttum</button>}
              {message && <p className={`auth-message ${isError ? 'error' : ''}`} role="status">{message}</p>}
              <small className="auth-small">Üye olarak topluluk kurallarını ve gizlilik ilkelerini kabul etmiş olursun. Hesabını dilediğin zaman kapatabilirsin.</small>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
