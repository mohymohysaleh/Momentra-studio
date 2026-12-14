import { useState } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { PageStyle, getStoredLang, storeLang } from '../lib/dc';
import css from '../styles/Contact.css?inline';

// The contact page needs no backend: the message opens WhatsApp or the visitor's
// email app with the text already written. To use a real form instead, point a
// <form action="..."> at a form service such as Formspree or Web3Forms.
const WA_NUMBER = '201015984998';
const EMAILS = ['mohym3295@gmail.com', 'mohie3738@gmail.com'];

const T = {
  ar: {
    lbl: 'تواصل', h1: 'خلّينا نتكلم عن موقعك', lead: 'اكتب رسالتك هنا ونفتحها لك جاهزة على واتساب أو الإيميل. بنرد خلال 6 ساعات كحد أقصى.',
    reachH: 'كلمنا مباشرة', call: 'اتصال', wa: 'واتساب', mail: 'إيميل', ig: 'إنستجرام', reply: 'بنرد خلال 6 ساعات كحد أقصى.',
    formH: 'ابعت رسالة', name: 'الاسم', phone: 'رقم الموبايل (اختياري)', msg: 'رسالتك', msgPh: 'مثلاً: أنا دكتور أسنان وعايز موقع للعيادة…',
    sendWa: 'ابعت على واتساب', sendMail: 'ابعت بالإيميل', eName: 'اكتب اسمك.', eMsg: 'اكتب رسالتك.',
    note: 'الضغط على الزرار بيفتح واتساب أو تطبيق الإيميل عندك والرسالة جاهزة. مفيش حاجة بتتخزن عندنا.',
    hello: 'مرحباً، أنا', subject: 'استفسار عن موقع', phoneL: 'موبايلي',
  },
  en: {
    lbl: 'Contact', h1: 'Let’s talk about your website', lead: 'Write your message here and we open it ready to send on WhatsApp or by email. We reply within 6 hours at most.',
    reachH: 'Reach us directly', call: 'Call', wa: 'WhatsApp', mail: 'Email', ig: 'Instagram', reply: 'We reply within 6 hours at most.',
    formH: 'Send a message', name: 'Name', phone: 'Mobile number (optional)', msg: 'Your message', msgPh: 'For example: I am a dentist and I need a website for my clinic…',
    sendWa: 'Send on WhatsApp', sendMail: 'Send by email', eName: 'Please enter your name.', eMsg: 'Please write your message.',
    note: 'The buttons open WhatsApp or your email app with the message ready. Nothing is stored on our side.',
    hello: 'Hello, I am', subject: 'Website enquiry', phoneL: 'My mobile',
  },
};

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
    <path d={d} fill="none" stroke="#16213E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Contact() {
  const [lang, setLang] = useState<'ar' | 'en'>(getStoredLang() || 'ar');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');
  const [tried, setTried] = useState(false);
  const t = T[lang];
  const ar = lang === 'ar';
  const toggle = () => { const n = ar ? 'en' : 'ar'; storeLang(n); setLang(n); };
  const bad = { name: !name.trim(), msg: !msg.trim() };
  const text = () => `${t.hello} ${name.trim()}.\n\n${msg.trim()}${phone.trim() ? `\n\n${t.phoneL}: ${phone.trim()}` : ''}`;
  const go = (kind: 'wa' | 'mail') => {
    setTried(true);
    if (bad.name || bad.msg) return;
    if (kind === 'wa') window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text())}`, '_blank', 'noopener');
    else window.location.href = `mailto:${EMAILS[0]}?cc=${EMAILS[1]}&subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(text())}`;
  };

  return (
    <div className="ct" dir={ar ? 'rtl' : 'ltr'}>
      <PageStyle id="Contact" css={css} />
      <Nav lang={lang} current="" onToggle={toggle} />

      <section className="ct-soft" style={{ padding: '88px 0 72px' }}>
        <div className="ct-wrap">
          <span className="ct-lbl">{t.lbl}</span>
          <h1 style={{ margin: '0 0 20px', fontSize: 56, lineHeight: 1.2, fontWeight: 700, maxWidth: 900 }}>{t.h1}</h1>
          <p className="ct-lead">{t.lead}</p>
        </div>
      </section>

      <section style={{ padding: '72px 0 96px' }}>
        <div className="ct-wrap ct-grid">
          <div className="ct-card ct-list">
            <h2 style={{ margin: 0, fontSize: 26 }}>{t.reachH}</h2>
            {['+201015984998', '+201124547161'].map((p) => (
              <div className="ct-row" key={p}>
                <span className="ct-ic">{icon('M6 3H10L12 8L9.500 9.500C10.500 11.500 12.500 13.500 14.500 14.500L16 12L21 14V18A3 3 0 0 1 18 21C10 21 3 14 3 6A3 3 0 0 1 6 3Z')}</span>
                <div>
                  <b dir="ltr" style={{ fontSize: 19 }}>{p}</b>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
                    <a className="ct-btn s" href={`tel:${p}`}>{t.call}</a>
                    <a className="ct-btn s c" href={`https://wa.me/${p.slice(1)}`} target="_blank" rel="noopener noreferrer">{t.wa}</a>
                  </div>
                </div>
              </div>
            ))}
            <div className="ct-row">
              <span className="ct-ic">{icon('M3 6H21V18H3ZM3 7L12 13L21 7')}</span>
              <div dir="ltr" style={{ fontSize: 19 }}>
                {EMAILS.map((e) => (<div key={e}><a href={`mailto:${e}`} style={{ color: '#0E7490' }}>{e}</a></div>))}
              </div>
            </div>
            <div className="ct-row">
              <span className="ct-ic">{icon('M4 4H20V20H4ZM12 8.500A3.500 3.500 0 1 0 12 15.500A3.500 3.500 0 0 0 12 8.500Z')}</span>
              <a dir="ltr" href="https://www.instagram.com/momentra.dev/" target="_blank" rel="noopener noreferrer" style={{ fontSize: 19, color: '#0E7490' }}>Instagram · @momentra.dev</a>
            </div>
            <p className="ct-note" style={{ margin: 0 }}>{t.reply}</p>
          </div>

          <div className="ct-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <h2 style={{ margin: 0, fontSize: 26 }}>{t.formH}</h2>
            <label className="ct-fld">{t.name}<input type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
            {tried && bad.name && <div className="ct-err" role="alert">{t.eName}</div>}
            <label className="ct-fld">{t.phone}<input type="tel" dir="ltr" style={{ textAlign: 'start' }} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" /></label>
            <label className="ct-fld">{t.msg}<textarea value={msg} placeholder={t.msgPh} onChange={(e) => setMsg(e.target.value)} /></label>
            {tried && bad.msg && <div className="ct-err" role="alert">{t.eMsg}</div>}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button className="ct-btn c" onClick={() => go('wa')}>{t.sendWa}</button>
              <button className="ct-btn" onClick={() => go('mail')}>{t.sendMail}</button>
            </div>
            <span className="ct-note">{t.note}</span>
          </div>
        </div>
      </section>

      <Footer lang={lang} />
    </div>
  );
}
