import { useEffect, useRef, useState } from 'react';
import { PageStyle, getStoredLang } from '../lib/dc';
import { EMAILS, WA_NUMBER } from '../lib/bookCall';
import css from '../styles/BookCall.css?inline';

const T = {
  ar: {
    h: 'احجز مكالمة مجانية', p: 'اكتب بياناتك ونفتحلك الرسالة جاهزة على واتساب أو الإيميل. بنرد خلال 6 ساعات كحد أقصى.',
    name: 'الاسم', phone: 'رقم الموبايل', when: 'أنسب وقت للمكالمة', spec: 'تخصصك (اختياري)',
    slots: ['صباحاً', 'بعد الظهر', 'مساءً'], eName: 'اكتب اسمك.', ePhone: 'اكتب رقم موبايل صحيح (10 أرقام على الأقل).',
    wa: 'ابعت على واتساب', mail: 'ابعت بالإيميل', close: 'إغلاق', note: 'المكالمة الأولى مجانية ومن غير التزام. مفيش حاجة بتتخزن عندنا.',
    hello: 'مرحباً Momentra، أنا', want: 'عايز أحجز مكالمة مجانية.', mobile: 'رقمي', best: 'أنسب وقت', sp: 'التخصص', subject: 'حجز مكالمة مجانية',
  },
  en: {
    h: 'Book a free call', p: 'Enter your details and we open the message ready to send on WhatsApp or by email. We reply within 6 hours at most.',
    name: 'Name', phone: 'Mobile number', when: 'Best time for the call', spec: 'Your specialty (optional)',
    slots: ['Morning', 'Afternoon', 'Evening'], eName: 'Please enter your name.', ePhone: 'Please enter a valid mobile number (at least 10 digits).',
    wa: 'Send on WhatsApp', mail: 'Send by email', close: 'Close', note: 'Your first call is free, with no commitment. Nothing is stored on our side.',
    hello: 'Hello Momentra, I am', want: 'I would like to book a free call.', mobile: 'My mobile', best: 'Best time', sp: 'Specialty', subject: 'Free call booking',
  },
};

export default function BookCallModal() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState(-1);
  const [spec, setSpec] = useState('');
  const [tried, setTried] = useState(false);
  const first = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const on = () => { setLang(getStoredLang() || 'ar'); setTried(false); setOpen(true); };
    window.addEventListener('open-book-call', on);
    return () => window.removeEventListener('open-book-call', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setTimeout(() => first.current?.focus(), 50);
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = prev; };
  }, [open]);

  if (!open) return null;
  const t = T[lang];
  const ar = lang === 'ar';
  const digits = phone.replace(/[^0-9]/g, '');
  const bad = { name: !name.trim(), phone: digits.length < 10 };
  const text = () =>
    `${t.hello} ${name.trim()}. ${t.want}\n${t.mobile}: ${phone.trim()}` +
    (slot >= 0 ? `\n${t.best}: ${t.slots[slot]}` : '') +
    (spec.trim() ? `\n${t.sp}: ${spec.trim()}` : '');
  const send = (kind: 'wa' | 'mail') => {
    setTried(true);
    if (bad.name || bad.phone) return;
    if (kind === 'wa') window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text())}`, '_blank', 'noopener');
    else window.location.href = `mailto:${EMAILS[0]}?cc=${EMAILS[1]}&subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(text())}`;
    setOpen(false);
  };

  return (
    <div className="bk-ov" dir={ar ? 'rtl' : 'ltr'} onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <PageStyle id="BookCall" css={css} />
      <div className="bk-box" role="dialog" aria-modal="true" aria-labelledby="bk-title">
        <button className="bk-x" onClick={() => setOpen(false)} aria-label={t.close}>×</button>
        <h2 className="bk-h" id="bk-title">{t.h}</h2>
        <p className="bk-p">{t.p}</p>
        <label className="bk-f">{t.name}<input ref={first} type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
        {tried && bad.name && <div className="bk-err" role="alert">{t.eName}</div>}
        <label className="bk-f">{t.phone}<input type="tel" dir="ltr" style={{ textAlign: 'start' }} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" /></label>
        {tried && bad.phone && <div className="bk-err" role="alert">{t.ePhone}</div>}
        <div className="bk-f">{t.when}
          <div className="bk-chips">
            {t.slots.map((s, i) => (
              <button key={s} type="button" className={'bk-chip' + (slot === i ? ' on' : '')} aria-pressed={slot === i} onClick={() => setSlot(slot === i ? -1 : i)}>{s}</button>
            ))}
          </div>
        </div>
        <label className="bk-f">{t.spec}<input type="text" value={spec} onChange={(e) => setSpec(e.target.value)} /></label>
        <div className="bk-btns">
          <button className="bk-btn c" onClick={() => send('wa')}>{t.wa}</button>
          <button className="bk-btn" onClick={() => send('mail')}>{t.mail}</button>
        </div>
        <p className="bk-note">{t.note}</p>
      </div>
    </div>
  );
}
