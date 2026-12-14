// @ts-nocheck
/* Generated from Demo.dc.html and cleaned up by hand-friendly conversion. */
import { Fragment } from 'react';
import { openBookCall } from '../lib/bookCall';
import { DCLogic, PageStyle, st } from '../lib/dc';
import { A } from '../lib/A';
import { PictureSlot } from '../lib/PictureSlot';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import css from '../styles/Demo.css?inline';

export default class Demo extends DCLogic {
  static title = "Demo";
  static defaultProps: any = {};

renderVals() {
const s = this.state || {};
const lang = s.lang || 'ar';
const AR = lang === 'ar';
const E = (ar, en) => AR ? ar : en;
const il = s.iLang || lang;
const IAR = il === 'ar';
const IE = (ar, en) => IAR ? ar : en;
const design = s.design || 'classic';
const theme = s.theme === undefined ? 0 : s.theme;
const view = s.view || 'desktop';
const day = s.day === undefined ? 0 : s.day;
const slot = s.slot === undefined ? -1 : s.slot;
const TH = [
 { k:E('أزرق مائي','Ocean'), p:'#0E7490', ps:'#E6F7FB', pd:'#155E75' },
 { k:E('أخضر','Forest'), p:'#166534', ps:'#E8F5EC', pd:'#14532D' },
 { k:E('بنفسجي','Plum'), p:'#6D28D9', ps:'#F1EBFC', pd:'#5B21B6' },
 { k:E('برتقالي ترابي','Terracotta'), p:'#B45309', ps:'#FDF1E3', pd:'#92400E' }
];
const DZ = [
 { id:'classic', l:E('كلاسيك','Classic'), cls:'d-classic', r:'10px' },
 { id:'modern', l:E('عصري','Modern'), cls:'d-modern', r:'22px' },
 { id:'minimal', l:E('بسيط','Minimal'), cls:'d-minimal', r:'2px' }
];
const on = b => 'background:' + (b ? '#16213E' : '#fff') + ';color:' + (b ? '#fff' : '#16213E');
const dz = DZ.find(x => x.id === design) || DZ[0];
const th = TH[theme] || TH[0];
const T = {
 ar: {
  lbl:'عيادة تجريبية', h1:'شوف موقعك قبل ما يتبني', lead:'ده شكل الموقع في الباقة الأساسية، جوّه صفحة. جرّب التصميم والألوان وشوفه على الكمبيوتر والموبايل.',
  noteH:'ملاحظة مهمة', note:'اللي قدامك هو الباقة الأساسية بس. العميل بيختار التصميم وألوان الموقع بنفسه، وإنت هنا بتجرّب كام اختيار منهم. الباقات الأكبر بتضيف حاجات أكتر. العيادة هنا خيالية للعرض (DEMO).',
  ctlH:'اختار شكل الموقع', dsgL:'التصميم', themeL:'الألوان', devL:'العرض', langL:'لغة الموقع',
  ctlNote:'بتقدر تتحرك جوّه الموقع بالسكرول وتجرّب الحجز. ده عرض تجريبي ومفيش حجز حقيقي.',
  vpAria:'موقع تجريبي قابل للتمرير', frameNote:'عرض تجريبي (DEMO) للباقة الأساسية فقط. عيادة وأسماء خيالية.',
  nLbl:'تلاحظ إيه', nH:'٦ حاجات تلاحظها في الموقع',
  onlyH:'الباقة الأساسية فقط', only:'الموقع اللي فوق بيوضّح اللي في الباقة الأساسية (ابتداءً من 15,000 ج.م):',
  moreH:'عايز أكتر من كده؟', more:'الباقات المخصصة وباقة المراكز الطبية بتضيف ميزات زي إدارة مواعيد متقدمة، لوحة إدارة، وعدة أطباء وفروع.',
  moreCta:'شوف الباقات', cta1:'احجز مكالمة مجانية', cta2:'شوف الباقات',
  fiction:'كل الأسماء والبيانات في العيادة التجريبية خيالية وللعرض فقط.',
  ctaH:'عايز موقع زي ده؟', ctaSub:'قولنا تفضّل أنهي تصميم وألوان، ونبدأ.'
 },
 en: {
  lbl:'Demo clinic', h1:'See your website before it is built', lead:'This is how a site looks in the Essential plan, shown as a website inside a page. Try the design and colors, and view it on desktop and mobile.',
  noteH:'Please note', note:'What you see here is the Essential plan only. The client chooses the design and the color theme, and here you try a few of those choices. Larger plans add more. The clinic is fictional and for demonstration (DEMO).',
  ctlH:'Choose how the site looks', dsgL:'Design', themeL:'Color theme', devL:'View', langL:'Site language',
  ctlNote:'You can scroll inside the site and try the booking. This is a demo: no real booking is made.',
  vpAria:'Scrollable demo website', frameNote:'DEMO of the Essential plan only. Fictional clinic and names.',
  nLbl:'What to notice', nH:'6 things to notice on the site',
  onlyH:'The Essential plan only', only:'The site above shows what the Essential plan (from 15,000 EGP) includes:',
  moreH:'Want more than this?', more:'The Custom and Medical Center plans add things like advanced appointment management, a management dashboard, multiple doctors and branches.',
  moreCta:'See packages', cta1:'Book a free call', cta2:'See packages',
  fiction:'All names and details in the demo clinic are fictional and for display only.',
  ctaH:'Want a site like this?', ctaSub:'Tell us which design and colors you prefer, and we start.'
 }
};
const I = {
 ar: { demo:'DEMO · موقع تجريبي لعيادة خيالية', clinic:'د. سارة عادل · طب الأسنان', n1:'الخدمات', n2:'الدكتورة', n3:'الحجز', n4:'تواصل', book:'احجز موعد', wa:'واتساب',
  tag:'عيادة أسنان (خيالية)', hero:'ابتسامة مريحة، في عيادة قريبة منك', heroP:'نص تجريبي: هنا يكتب الدكتور جملة بسيطة بتعرّف المريض بالعيادة، من غير وعود علاجية.', pic:'مكان صورة العيادة',
  svH:'الخدمات', docH:'عن الدكتورة', docP:'نص تجريبي: هنا نبذة عن الدكتور وخبرته بكلامه هو.', docPic:'مكان صورة الدكتورة',
  bkH:'احجز موعد', bkP:'اختار اليوم والوقت المتاح.', bkGo:'أرسل طلب الحجز',
  gaH:'معرض الصور', ctH:'تواصل معنا', addrL:'العنوان', addr:'عنوان تجريبي، مدينة خيالية', hrsL:'مواعيد العمل', hrs:'مواعيد تجريبية: من السبت للخميس', phL:'التليفون', ph:'+20 000 000 0000', soL:'السوشيال', so:'روابط الحسابات هنا', map:'مكان خريطة جوجل',
  foot:'© عيادة د. سارة عادل (خيالية)', footDemo:'موقع تجريبي بواسطة Momentra Studio' },
 en: { demo:'DEMO · sample site for a fictional clinic', clinic:'Dr. Sara Adel · Dentistry', n1:'Services', n2:'The doctor', n3:'Booking', n4:'Contact', book:'Book a visit', wa:'WhatsApp',
  tag:'Dental clinic (fictional)', hero:'A comfortable smile, at a clinic close to you', heroP:'Sample text: here the doctor writes one simple sentence introducing the clinic, with no treatment promises.', pic:'Clinic photo placeholder',
  svH:'Services', docH:'About the doctor', docP:'Sample text: a short bio and experience, in the doctor’s own words.', docPic:'Doctor photo placeholder',
  bkH:'Book a visit', bkP:'Choose an available day and time.', bkGo:'Send booking request',
  gaH:'Photo gallery', ctH:'Contact us', addrL:'Address', addr:'Sample address, fictional city', hrsL:'Working hours', hrs:'Sample hours: Saturday to Thursday', phL:'Phone', ph:'+20 000 000 0000', soL:'Social', so:'Account links go here', map:'Google Map placeholder',
  foot:'© Dr. Sara Adel clinic (fictional)', footDemo:'Demo site by Momentra Studio' }
};
const SV = IE(['فحص وتنظيف','حشو وعلاج جذور','تقويم الأسنان','تجميل الابتسامة','أسنان الأطفال','استشارة أولى'],['Check-up & cleaning','Fillings & root care','Orthodontics','Smile design','Children’s dentistry','First consultation']);
const SD = IE(['وصف قصير للخدمة.','وصف قصير للخدمة.','وصف قصير للخدمة.','وصف قصير للخدمة.','وصف قصير للخدمة.','وصف قصير للخدمة.'],['A short service description.','A short service description.','A short service description.','A short service description.','A short service description.','A short service description.']);
const DAYS = IE(['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء'],['Sat','Sun','Mon','Tue','Wed']);
const SLOTS = IE(['10:00 ص','11:00 ص','12:00 م','5:00 م','6:00 م','7:00 م'],['10:00 AM','11:00 AM','12:00 PM','5:00 PM','6:00 PM','7:00 PM']);
const NOTE = [
 [E('حجز المواعيد','Booking'),E('تقويم بالأوقات المتاحة وطلب حجز بخطوتين.','A calendar of available slots and a two-step booking request.')],
 [E('واتساب والاتصال','WhatsApp & call'),E('زرار واتساب في الأعلى وفي التواصل.','A WhatsApp button in the header and in the contact section.')],
 [E('عربي وإنجليزي','Arabic & English'),E('بدّل لغة الموقع من اللي فوق وشوف الاتجاه بيتعكس.','Switch the site language above and watch the direction flip.')],
 [E('مناسب للموبايل','Mobile-friendly'),E('اختار عرض الموبايل وشوف الترتيب بيتغير.','Choose the mobile view and see the layout adapt.')],
 [E('معرض الصور وملف الدكتور','Gallery & doctor profile'),E('أماكن لصور حقيقية من عيادتك.','Places for real photos from your clinic.')],
 [E('التصميم والألوان','Design & colors'),E('نفس المحتوى بثلاث تصميمات وأربع ألوان، واختيارك أنت.','The same content in three designs and four color themes, and the choice is yours.')]
];
const ES = E(['ملف الدكتور','الخدمات الطبية','حجز المواعيد أونلاين','إدارة المواعيد','معرض صور','بيانات التواصل','واتساب','خريطة جوجل','عربي وإنجليزي','مناسب للموبايل','تجهيز الظهور في بحث جوجل','إطلاق الموقع'],['Doctor profile','Medical services','Online appointment booking','Appointment management','Photo gallery','Contact info','WhatsApp','Google Maps','Arabic & English','Mobile-friendly','Google search visibility setup','Website launch']);
const t = T[lang];
const i = I[il];
const mob = view === 'mobile';
return {
 lang, t, i, dir: AR ? 'rtl' : 'ltr', idir: IAR ? 'rtl' : 'ltr',
 toggle: () => this.setState({ lang: AR ? 'en' : 'ar', iLang: undefined }),
 dz, th,
 noop: e => { if (e && e.preventDefault) e.preventDefault(); },
 designs: DZ.map(d => ({ label:d.l, on:String(d.id === design), st:on(d.id === design), pick: () => this.setState({ design:d.id }) })),
 themes: TH.map((h, n) => ({ label:h.k, p:h.p, on:String(n === theme), st:on(n === theme), pick: () => this.setState({ theme:n }) })),
 devices: [['desktop',E('كمبيوتر','Desktop')],['mobile',E('موبايل','Mobile')]].map(v => ({ label:v[1], on:String(v[0] === view), st:on(v[0] === view), pick: () => this.setState({ view:v[0] }) })),
 ilangs: [['ar','العربية'],['en','English']].map(v => ({ label:v[1], on:String(v[0] === il), st:on(v[0] === il), pick: () => this.setState({ iLang:v[0] }) })),
 frameSt: 'width:100%;max-width:' + (mob ? '430px' : '1200px') + ';background:#fff;border:' + (mob ? '10px solid #16213E' : '2px solid #D2D9E6') + ';border-radius:' + (mob ? '40px' : '18px') + ';overflow:hidden;box-shadow:0 24px 60px rgba(22,33,62,.18)',
 vpSt: mob ? 'height:700px' : '',
 services: SV.map((x, n) => ({ t:x, d:SD[n] })),
 docItems: IE(['المؤهلات تظهر هنا','الخبرة تظهر هنا','اللغات تظهر هنا'],['Qualifications appear here','Experience appears here','Languages appear here']).map(text => ({ text })),
 days: DAYS.map((label, n) => ({ label, on:String(n === day), st:n === day ? 'background:var(--p);color:#fff' : '', pick: () => this.setState({ day:n, slot:-1, msg:'' }) })),
 slots: SLOTS.map((label, n) => ({ label, on:String(n === slot), st:n === slot ? 'background:var(--p);color:#fff' : '', pick: () => this.setState({ slot:n, msg:'' }) })),
 confirm: () => this.setState({ msg: slot < 0 ? 'pick' : 'ok' }),
 bkMsg: s.msg === 'pick' ? IE('اختار وقت الأول.','Please choose a time first.') : (s.msg === 'ok' ? IE('تم (عرض تجريبي): ' + DAYS[day] + ' · ' + SLOTS[slot] + '. مفيش حجز حقيقي.','Done (demo): ' + DAYS[day] + ' · ' + SLOTS[slot] + '. No real booking was made.') : ''),
 gallery: [1,2,3,4,5,6].map(n => ({ label: IE('صورة ','Photo ') + n })),
 notice: NOTE.map((x, n) => ({ n:String(n + 1), title:x[0], body:x[1] })),
 ess: ES.map(text => ({ text }))
};
}

  tpl(V: any) {
    return (
      <>
        <PageStyle id="Demo" css={css} />
      <div className="pg" dir={V.dir}>
      <Nav lang={V.lang} current="demo" onToggle={V.toggle} />
      <section className="navy" style={{ "padding": "80px 0 72px", "backgroundImage": "radial-gradient(circle, rgba(255,255,255,0.07) 2.5px, transparent 3px)", "backgroundSize": "56px 56px" }}>
      <div className="wrap">
      <span className="lbl">
      {V.t.lbl}
      </span>
      <h1 style={{ "margin": "0 0 20px", "fontSize": "56px", "lineHeight": "1.2", "fontWeight": "700", "maxWidth": "900px" }}>
      {V.t.h1}
      </h1>
      <p className="lead" style={{ "marginBottom": "28px" }}>
      {V.t.lead}
      </p>
      <div style={{ "background": "#1F2D52", "border": "2px solid #06B6D4", "borderRadius": "20px", "padding": "22px 26px", "maxWidth": "900px", "display": "flex", "gap": "16px", "alignItems": "flex-start" }}>
      <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" style={{ "flex": "none", "marginTop": "2px" }}>
      <path d="M12 8V12M12 16H12.010M12 3A9 9 0 1112 21A9 9 0 0112 3Z" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <div>
      <div style={{ "fontWeight": "700", "fontSize": "19px", "marginBottom": "6px" }}>
      {V.t.noteH}
      </div>
      <p style={{ "margin": "0", "color": "#C9D2E3", "fontSize": "17px" }}>
      {V.t.note}
      </p>
      </div>
      </div>
      </div>
      </section>
      <section className="sec soft" style={{ "paddingTop": "64px" }}>
      <div className="wrap">
      <div className="card" style={{ "padding": "24px 28px", "display": "flex", "flexDirection": "column", "gap": "20px" }}>
      <div style={{ "fontWeight": "700", "fontSize": "20px" }}>
      {V.t.ctlH}
      </div>
      <div className="ctl">
      <div className="cg">
      <div className="cl">
      {V.t.dsgL}
      </div>
      <div className="cr">
      {(V.designs || []).map((d: any, __i0: number) => (
      <Fragment key={__i0}>
      <button className="cb" onClick={d.pick} aria-pressed={d.on} style={st(`${d.st}`)}>
      {d.label}
      </button>
      </Fragment>
      ))}
      </div>
      </div>
      <div className="cg">
      <div className="cl">
      {V.t.themeL}
      </div>
      <div className="cr">
      {(V.themes || []).map((h: any, __i0: number) => (
      <Fragment key={__i0}>
      <button className="cb" onClick={h.pick} aria-pressed={h.on} style={st(`${h.st}`)}>
      <span style={st(`width:18px;height:18px;border-radius:50%;background:${h.p};flex:none`)}></span>
      {h.label}
      </button>
      </Fragment>
      ))}
      </div>
      </div>
      <div className="cg">
      <div className="cl">
      {V.t.devL}
      </div>
      <div className="cr">
      {(V.devices || []).map((v: any, __i0: number) => (
      <Fragment key={__i0}>
      <button className="cb" onClick={v.pick} aria-pressed={v.on} style={st(`${v.st}`)}>
      {v.label}
      </button>
      </Fragment>
      ))}
      </div>
      </div>
      <div className="cg">
      <div className="cl">
      {V.t.langL}
      </div>
      <div className="cr">
      {(V.ilangs || []).map((v: any, __i0: number) => (
      <Fragment key={__i0}>
      <button className="cb" onClick={v.pick} aria-pressed={v.on} style={st(`${v.st}`)}>
      {v.label}
      </button>
      </Fragment>
      ))}
      </div>
      </div>
      </div>
      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "16px" }}>
      {V.t.ctlNote}
      </p>
      </div>
      <div style={{ "marginTop": "28px", "display": "flex", "justifyContent": "center" }}>
      <div style={st(`${V.frameSt}`)}>
      <div style={{ "background": "#E7EBF3", "padding": "12px 16px", "display": "flex", "alignItems": "center", "gap": "12px", "borderBottom": "1px solid #D2D9E6" }}>
      <span style={{ "display": "flex", "gap": "6px", "flex": "none" }}>
      <i style={{ "width": "12px", "height": "12px", "borderRadius": "50%", "background": "#C9D2E3" }}></i>
      <i style={{ "width": "12px", "height": "12px", "borderRadius": "50%", "background": "#C9D2E3" }}></i>
      <i style={{ "width": "12px", "height": "12px", "borderRadius": "50%", "background": "#C9D2E3" }}></i>
      </span>
      <span dir="ltr" style={{ "flex": "1", "background": "#fff", "borderRadius": "999px", "padding": "6px 16px", "fontSize": "14px", "color": "#4A5168", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis" }}>
      demo-clinic.example · DEMO
      </span>
      </div>
      <div className="vp" tabIndex="0" aria-label={V.t.vpAria} style={st(`${V.vpSt}`)}>
      <div className={`site ${V.dz.cls}`} dir={V.idir} style={st(`--p:${V.th.p};--ps:${V.th.ps};--pd:${V.th.pd};--r:${V.dz.r}`)}>
      <div className="ribbon">
      {V.i.demo}
      </div>
      <header className="hd">
      <div className="hdl">
      <span className="lg"></span>
      <b>
      {V.i.clinic}
      </b>
      </div>
      <nav className="hdn">
      <span>
      {V.i.n1}
      </span>
      <span>
      {V.i.n2}
      </span>
      <span>
      {V.i.n3}
      </span>
      <span>
      {V.i.n4}
      </span>
      </nav>
      <A className="ibtn" href="#demo-book" onClick={V.noop}>
      {V.i.book}
      </A>
      </header>
      <section className="hero">
      <div className="hero-t">
      <span className="chip2">
      {V.i.tag}
      </span>
      <h2 className="hh">
      {V.i.hero}
      </h2>
      <p className="hp">
      {V.i.heroP}
      </p>
      <div className="hbtns">
      <A className="ibtn" href="#demo-book" onClick={V.noop}>
      {V.i.book}
      </A>
      <A className="ibtn ghost" href="#demo-wa" onClick={V.noop}>
      {V.i.wa}
      </A>
      </div>
      </div>
      <PictureSlot className="hero-i">
      {V.i.pic}
      </PictureSlot>
      </section>
      <section className="isec">
      <h3 className="sh">
      {V.i.svH}
      </h3>
      <div className="g3">
      {(V.services || []).map((s: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="ic2">
      <span className="dot"></span>
      <b>
      {s.t}
      </b>
      <p>
      {s.d}
      </p>
      </div>
      </Fragment>
      ))}
      </div>
      </section>
      <section className="isec alt">
      <div className="g2">
      <PictureSlot className="docpic">
      {V.i.docPic}
      </PictureSlot>
      <div>
      <h3 className="sh">
      {V.i.docH}
      </h3>
      <p className="hp">
      {V.i.docP}
      </p>
      <ul className="dl">
      {(V.docItems || []).map((d: any, __i0: number) => (
      <Fragment key={__i0}>
      <li>
      {d.text}
      </li>
      </Fragment>
      ))}
      </ul>
      </div>
      </div>
      </section>
      <section className="isec" id="demo-book">
      <h3 className="sh">
      {V.i.bkH}
      </h3>
      <p className="hp">
      {V.i.bkP}
      </p>
      <div className="days">
      {(V.days || []).map((d: any, __i0: number) => (
      <Fragment key={__i0}>
      <button className="dbtn" onClick={d.pick} aria-pressed={d.on} style={st(`${d.st}`)}>
      {d.label}
      </button>
      </Fragment>
      ))}
      </div>
      <div className="slots">
      {(V.slots || []).map((s: any, __i0: number) => (
      <Fragment key={__i0}>
      <button className="dbtn" onClick={s.pick} aria-pressed={s.on} style={st(`${s.st}`)}>
      {s.label}
      </button>
      </Fragment>
      ))}
      </div>
      <div className="bkrow">
      <button className="ibtn" onClick={V.confirm}>
      {V.i.bkGo}
      </button>
      <span className="bkmsg" role="status">
      {V.bkMsg}
      </span>
      </div>
      </section>
      <section className="isec alt">
      <h3 className="sh">
      {V.i.gaH}
      </h3>
      <div className="g3">
      {(V.gallery || []).map((g: any, __i0: number) => (
      <Fragment key={__i0}>
      <PictureSlot className="gp">
      {g.label}
      </PictureSlot>
      </Fragment>
      ))}
      </div>
      </section>
      <section className="isec">
      <h3 className="sh">
      {V.i.ctH}
      </h3>
      <div className="g2">
      <div className="ct">
      <div>
      <b>
      {V.i.addrL}
      </b>
      <br />
      {V.i.addr}
      </div>
      <div>
      <b>
      {V.i.hrsL}
      </b>
      <br />
      {V.i.hrs}
      </div>
      <div>
      <b>
      {V.i.phL}
      </b>
      <br />
      <span dir="ltr">
      {V.i.ph}
      </span>
      </div>
      <div>
      <b>
      {V.i.soL}
      </b>
      <br />
      {V.i.so}
      </div>
      <div id="demo-wa">
      <A className="ibtn" href="#demo-wa" onClick={V.noop}>
      {V.i.wa}
      </A>
      </div>
      </div>
      <PictureSlot className="map">
      {V.i.map}
      </PictureSlot>
      </div>
      </section>
      <footer className="ft">
      <span>
      {V.i.foot}
      </span>
      <span>
      {V.i.footDemo}
      </span>
      </footer>
      </div>
      </div>
      </div>
      </div>
      <p style={{ "margin": "16px 0 0", "textAlign": "center", "color": "#4A5168", "fontSize": "16px" }}>
      {V.t.frameNote}
      </p>
      </div>
      </section>
      <section className="sec">
      <div className="wrap">
      <span className="lbl">
      {V.t.nLbl}
      </span>
      <h2 className="h2">
      {V.t.nH}
      </h2>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "20px", "marginTop": "36px" }}>
      {(V.notice || []).map((n: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="card" style={{ "display": "flex", "flexDirection": "column", "gap": "10px", "padding": "24px" }}>
      <span style={{ "width": "40px", "height": "40px", "borderRadius": "50%", "background": "#16213E", "color": "#06B6D4", "fontWeight": "700", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
      {n.n}
      </span>
      <h3 style={{ "margin": "0", "fontSize": "21px" }}>
      {n.title}
      </h3>
      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "16px" }}>
      {n.body}
      </p>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </section>
      <section className="sec soft">
      <div className="wrap" style={{ "display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "28px" }}>
      <div className="card" style={{ "borderColor": "#06B6D4", "borderWidth": "2px", "padding": "32px" }}>
      <h3 style={{ "margin": "0 0 12px", "fontSize": "26px" }}>
      {V.t.onlyH}
      </h3>
      <p style={{ "margin": "0 0 16px", "color": "#4A5168", "fontSize": "17px" }}>
      {V.t.only}
      </p>
      <ul style={{ "margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
      {(V.ess || []).map((e: any, __i0: number) => (
      <Fragment key={__i0}>
      <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start", "fontSize": "16px" }}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ "flex": "none", "marginTop": "2px" }}>
      <path d="M5 12L10 17L19 7" fill="none" stroke="#0E7490" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <span>
      {e.text}
      </span>
      </li>
      </Fragment>
      ))}
      </ul>
      </div>
      <div className="card" style={{ "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
      <h3 style={{ "margin": "0", "fontSize": "26px" }}>
      {V.t.moreH}
      </h3>
      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "17px" }}>
      {V.t.more}
      </p>
      <div style={{ "display": "flex", "gap": "12px", "flexWrap": "wrap", "marginTop": "6px" }}>
      <A className="btn bc" href="Packages.dc.html">
      {V.t.moreCta}
      </A>
      <button type="button" className="btn" style={{ "border": "0", "cursor": "pointer", "borderColor": "#16213E", "color": "#16213E" }} onClick={openBookCall}>
   {V.t.cta1}
   </button>
      </div>
      <p style={{ "margin": "8px 0 0", "color": "#4A5168", "fontSize": "15px" }}>
      {V.t.fiction}
      </p>
      </div>
      </div>
      </section>
      <section className="navy" style={{ "padding": "88px 0" }}>
      <div className="wrap" style={{ "textAlign": "center", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "20px" }}>
      <h2 className="h2" style={{ "margin": "0" }}>
      {V.t.ctaH}
      </h2>
      <p className="lead" style={{ "textAlign": "center" }}>
      {V.t.ctaSub}
      </p>
      <div style={{ "display": "flex", "gap": "14px", "flexWrap": "wrap", "justifyContent": "center", "marginTop": "8px" }}>
      <button type="button" className="btn bc" onClick={openBookCall}>
   {V.t.cta1}
   </button>
      <A className="btn bw" href="Packages.dc.html">
      {V.t.cta2}
      </A>
      </div>
      </div>
      </section>
      <Footer lang={V.lang} />
      </div>
      </>
    );
  }
}
