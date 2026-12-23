import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, GraduationCap, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { useExternalLanguage } from '../i18n.jsx'

export default function AuthPage({ initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode)
  const [showPassword, setShowPassword] = useState(false)
  const { lang, t } = useExternalLanguage()
  const isRegister = mode === 'register'

  return (
    <main className="auth-shell">
      <section className="auth-story" aria-label="Tentang INOCHECKUP">
        <a href="/" className="auth-brand"><span className="auth-brand-mark">K</span> INOCHECKUP</a>
        <div className="auth-story-content">
          <h1>Langkah kecil hari ini, <em>masa depan</em> yang lebih pasti.</h1>
          <p>Temukan jurusan, persiapkan diri, dan tumbuh bersama komunitas belajar yang mendukungmu.</p>
          <div className="auth-proof">
            <div className="auth-avatars"><span>A</span><span>N</span><span>D</span><span>+</span></div>
            <div><strong>12.000+ pelajar</strong><small>sedang merancang masa depannya</small></div>
          </div>
        </div>
        <div className="auth-story-foot"><span>“Kamu tidak harus tahu semua jawabannya hari ini.”</span><span>01 — MULAI DARI SINI</span></div>
        <div className="auth-deco auth-deco-one" /><div className="auth-deco auth-deco-two" />
      </section>

      <section className="auth-panel">
        <div className="flex items-center justify-between gap-3">
          <a href="/" className="auth-back"><ArrowLeft size={16} /> {t('backHome')}</a>
          <label className="flex items-center gap-1 rounded-full border border-line px-2 py-1 text-[10px] font-semibold text-ink/60"><select aria-label={t('language')} value={lang} onChange={(event) => { try { localStorage.setItem('inocheckup-language', event.target.value) } catch {} window.dispatchEvent(new Event('inocheckup-language-change')) }} className="bg-transparent outline-none"><option value="id">ID</option><option value="en">EN</option></select></label>
        </div>
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand"><span className="auth-brand-mark">K</span> INOCHECKUP</div>
          <div className="auth-form-heading">
            <span className="auth-form-icon"><GraduationCap size={21} /></span>
            <h2>{isRegister ? t('registerWelcome') : t('loginWelcome')}</h2>
            <p>{isRegister ? t('registerSub') : t('loginSub')}</p>
          </div>

          <div className="auth-tabs" role="tablist" aria-label="Jenis akun">
            <button role="tab" aria-selected={!isRegister} className={!isRegister ? 'active' : ''} onClick={() => setMode('login')}>{t('signIn')}</button>
            <button role="tab" aria-selected={isRegister} className={isRegister ? 'active' : ''} onClick={() => setMode('register')}>{t('signup')}</button>
          </div>

          <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
            {isRegister && <label className="auth-field"><span>{t('fullName')}</span><div className="auth-input"><UserRound size={18} /><input autoComplete="name" placeholder={t('namePlaceholder')} required /></div></label>}
            <label className="auth-field"><span>{t('email')}</span><div className="auth-input"><Mail size={18} /><input type="email" autoComplete="email" placeholder="name@email.com" required /></div></label>
            <label className="auth-field"><span>{t('password')}</span><div className="auth-input"><LockKeyhole size={18} /><input type={showPassword ? 'text' : 'password'} autoComplete={isRegister ? 'new-password' : 'current-password'} placeholder={isRegister ? t('passwordMin') : t('passwordPlaceholder')} minLength={8} required /><button type="button" className="auth-eye" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{isRegister && <small className="auth-hint">{t('passwordHint')}</small>}</label>
            {!isRegister && <div className="auth-options"><label><input type="checkbox" /> <span>{t('remember')}</span></label><a href="mailto:bantuan@inocheckup.id?subject=Reset%20kata%20sandi">{t('forgot')}</a></div>}
            {isRegister && <p className="auth-terms">{t('terms')} <a href="#syarat">{t('termsLink')}</a> and <a href="#privasi">{t('privacy')}</a>.</p>}
            <button className="auth-submit" type="submit">{isRegister ? t('createAccount') : t('loginAccount')} <ArrowRight size={18} /></button>
          </form>

          <div className="auth-divider"><span>{t('continueWith')}</span></div>
          <button className="auth-google" type="button" onClick={() => {}}><span className="google-g">G</span> Google</button>
          <div className="auth-switch">{isRegister ? t('already') : t('noAccount')} <button onClick={() => setMode(isRegister ? 'login' : 'register')}>{isRegister ? t('loginHere') : t('registerFree')}</button></div>
          <div className="auth-safe"><Check size={14} /> {t('dataSafe')}</div>
        </div>
        <footer className="auth-footer">© 2026 INOCHECKUP <span>•</span> {lang === 'en' ? 'Your learning companion, every step.' : 'Teman belajarmu, setiap langkah.'}</footer>
      </section>
    </main>
  )
}
