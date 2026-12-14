// @ts-nocheck
/* Generated from Medical.dc.html and cleaned up by hand-friendly conversion. */
import { Fragment } from 'react';
import { openBookCall } from '../lib/bookCall';
import { DCLogic, PageStyle, st } from '../lib/dc';
import { A } from '../lib/A';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import css from '../styles/Medical.css?inline';

export default class Medical extends DCLogic {
  static title = "Medical websites";
  static defaultProps: any = {};

renderVals() {
const s = this.state || {};
const lang = s.lang || 'ar';
const ic = [
'M6 5H18A3 3 0 0121 8V18A3 3 0 0118 21H6A3 3 0 013 18V8A3 3 0 016 5ZM3 10H21M8 3V7M16 3V7M9 15L11 17L15 13',
'M4 5H20V16H11L6 20V16H4Z',
'M12 21C12 21 5 14.500 5 9.500a7 7 0 0114 0C19 14.500 12 21 12 21zM12 7.500a2 2 0 100 4a2 2 0 000-4z',
'M12 12a4 4 0 100-8a4 4 0 000 8ZM4 21C4 16.500 7.500 14 12 14S20 16.500 20 21',
'M7 3H17A2 2 0 0119 5V19A2 2 0 0117 21H7A2 2 0 015 19V5A2 2 0 017 3ZM9 8H15M9 12H15M9 16H13',
'M12 3A9 9 0 1112 21A9 9 0 0112 3ZM3 12H21M12 3C9 6 9 18 12 21M12 3C15 6 15 18 12 21',
'M11 4A7 7 0 1111 18A7 7 0 0111 4ZM16.500 16.500L21 21',
'M12 3L20 6V12C20 17 16 20 12 21C8 20 4 17 4 12V6ZM9 12L11 14L15 10'
];
const D = {
ar: {
lbl: 'مواقع الأطباء', h1: 'موقع يخلّي المريض يثق فيك ويحجز', lead: 'صفحة للدكتور أو المركز الطبي: معلومات واضحة، حجز سهل، وتواصل بضغطة. بدون وعود طبية أو أرقام مبالغ فيها.',
cta1: 'احجز مكالمة مجانية', cta2: 'شوف عيادة تجريبية', pitchH: 'الفكرة في ٣ نقاط',
pitch: ['المريض يعرفك ويعرف خدماتك بسرعة','يحجز أو يتواصل من موبايله','إنت متحكم في اللي بيتنشر'],
vsLbl: 'من الجهتين', vsH: 'اللي المريض بيشوفه واللي إنت بتتحكم فيه',
seeH: 'المريض بيشوف', ctrlH: 'إنت بتقرر',
see: ['بيانات الدكتور ومؤهلاته وخدماته','أزرار الحجز والواتساب والاتصال','مواعيد العمل وعلامة "مفتوح الآن"','الخريطة والاتجاهات','الأسئلة الشائعة ومقالات توعية'],
ctrl: ['إنت اللي بتوافق على كل محتوى قبل النشر','إنت اللي بتحدد مواعيد العمل وإشعار الإجازات','التقييمات حقيقية فقط وبموافقة صاحبها','الصور حقيقية من عيادتك','الدومين والمحتوى ملكك'],
coreLbl: 'الأساسيات', coreH: 'مميزات موجودة في كل موقع', coreLink: 'شوف مكتبة المميزات كاملة',
core: [['طلب حجز','مواعيد متاحة ورسالة تأكيد.'],['واتساب واتصال','رسالة جاهزة وزرار اتصال.'],['خريطة ومواعيد','اتجاهات، "مفتوح الآن"، وإشعار إجازات.'],['تعريف بالدكتور','نبذة ومؤهلات وخبرة وخدمات.'],['معلومات ومقالات','أسئلة شائعة، مقالات، صور حقيقية.'],['عربي وإنجليزي','للموبايل أولاً، سريع، وشهادة SSL.'],['ظهور محلي','ملف جوجل، بيانات منظمة، وتحليلات.'],['خصوصية ودفع','معلومات التأمين والدفع، وموافقة على كل نموذج.']],
rulesLbl: 'الإعلانات الطبية', rulesH: 'إزاي بنتعامل مع قواعد الإعلان الطبي', rulesLead: 'الإعلان الطبي ليه قواعد. بنبني الموقع بشكل يحترمها، وإنت بتراجع كل حاجة قبل النشر.',
rules: ['من غير وعود بنتائج علاجية أو ضمانات','قبل/بعد: بس لو مسموح وبموافقة المريض','تقييمات حقيقية فقط وبموافقة','صياغة معلوماتية وتوعوية، مش ترويجية مبالغ فيها','موافقة على الخصوصية في كل نموذج'],
rulesNote: '[CONFIRM LOCAL RULES] مراجعة القواعد الحالية مع نقابتك أو الجهة المختصة مسؤوليتك؛ إحنا مش مستشارين قانونيين.',
mapLbl: 'هيكل موقع نموذجي', mapH: 'شكل موقع الدكتور', mapLead: 'مثال لصفحات موقع عيادة. بنعدّله حسب تخصصك.',
home: 'الرئيسية',
nodes: [['عن الدكتور','نبذة ومؤهلات'],['الخدمات','صفحة لكل خدمة'],['الحجز','طلب ميعاد'],['معرض الصور','صور حقيقية'],['مقالات','توعية'],['أسئلة شائعة','أسئلة المرضى'],['تواصل','خريطة وواتساب']],
ctaH: 'عايز موقع زي ده لعيادتك؟', ctaSub: 'احجز مكالمة مجانية ونحدد لك الصفحات والمميزات.', cta3: 'اختار تخصصك'
},
en: {
lbl: 'Medical websites', h1: 'A website that helps patients trust you and book', lead: 'The pitch for doctors and centers: clear information, easy booking, one-tap contact. No medical promises and no inflated numbers.',
cta1: 'Book a free call', cta2: 'See a demo clinic', pitchH: 'The idea in 3 points',
pitch: ['Patients quickly learn who you are and what you offer','They book or contact you from their phone','You control what gets published'],
vsLbl: 'Both sides', vsH: 'What patients see vs what you control',
seeH: 'Patients see', ctrlH: 'You decide',
see: ['Doctor bio, qualifications and services','Booking, WhatsApp and call buttons','Working hours with an “open now” badge','Map and directions','FAQ and patient articles'],
ctrl: ['You approve all content before it is published','You set working hours and holiday notices','Reviews are real only, shown with consent','Photos are real ones from your clinic','Your domain and content belong to you'],
coreLbl: 'The essentials', coreH: 'Features on every website', coreLink: 'See the full features library',
core: [['Appointment request','Available slots and a confirmation message.'],['WhatsApp & call','A prefilled message and click-to-call.'],['Map & hours','Directions, “open now” and holiday notice.'],['Doctor profile','Bio, qualifications, experience, services.'],['Info & articles','FAQ, articles and real photos.'],['Arabic & English','Mobile-first, fast, with SSL.'],['Local visibility','Google profile, structured data, analytics.'],['Privacy & payment','Insurance and payment info, consent on every form.']],
rulesLbl: 'Medical advertising', rulesH: 'How we handle medical advertising rules', rulesLead: 'Medical advertising has rules. We build the site to respect them, and you review everything before it goes live.',
rules: ['No promises of treatment results or guarantees','Before/after only where allowed and with patient consent','Real reviews only, with consent','Informational and educational wording, not exaggerated promotion','Privacy consent on every form'],
rulesNote: '[CONFIRM LOCAL RULES] Checking the current rules with your syndicate or authority is your responsibility; we are not legal advisors.',
mapLbl: 'Sample site structure', mapH: 'What a doctor’s site looks like', mapLead: 'An example page structure for a clinic website. We adapt it to your specialty.',
home: 'Home',
nodes: [['About the doctor','Bio & credentials'],['Services','A page per service'],['Booking','Request a slot'],['Gallery','Real photos'],['Articles','Patient education'],['FAQ','Patient questions'],['Contact','Map & WhatsApp']],
ctaH: 'Want a site like this for your clinic?', ctaSub: 'Book a free call and we will define the pages and features.', cta3: 'Choose your specialty'
}
};
const t = D[lang];
return {
lang, t, dir: lang === 'ar' ? 'rtl' : 'ltr',
toggle: () => this.setState({ lang: lang === 'ar' ? 'en' : 'ar' }),
pitch: t.pitch.map(text => ({ text })), see: t.see.map(text => ({ text })), ctrl: t.ctrl.map(text => ({ text })), rules: t.rules.map(text => ({ text })),
core: t.core.map((x, i) => ({ title: x[0], body: x[1], d: ic[i] })),
nodes: t.nodes.map(x => ({ title: x[0], sub: x[1] }))
};
}

  tpl(V: any) {
    return (
      <>
        <PageStyle id="Medical" css={css} />
      <div className="pg" dir={V.dir}>
      <Nav lang={V.lang} current="medical" onToggle={V.toggle} />
      <section className="navy" style={{ "padding": "88px 0 96px", "backgroundImage": "radial-gradient(circle, rgba(255,255,255,0.07) 2.5px, transparent 3px)", "backgroundSize": "56px 56px" }}>
      <div className="wrap stack" style={{ "display": "grid", "gridTemplateColumns": "minmax(0,1.2fr) minmax(0,0.8fr)", "gap": "56px", "alignItems": "center" }}>
      <div>
      <span className="lbl">
      {V.t.lbl}
      </span>
      <h1 style={{ "margin": "0 0 20px", "fontSize": "56px", "lineHeight": "1.2", "fontWeight": "700" }}>
      {V.t.h1}
      </h1>
      <p className="lead" style={{ "marginBottom": "32px" }}>
      {V.t.lead}
      </p>
      <div style={{ "display": "flex", "gap": "14px", "flexWrap": "wrap" }}>
      <button type="button" className="btn bc" onClick={openBookCall}>
   {V.t.cta1}
   </button>
      <A className="btn bw" href="Demo.dc.html">
      {V.t.cta2}
      </A>
      </div>
      </div>
      <div style={{ "background": "#1F2D52", "border": "2px solid #2D3D6B", "borderRadius": "24px", "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "16px" }}>
      <div style={{ "fontWeight": "700", "fontSize": "18px", "color": "#C9D2E3" }}>
      {V.t.pitchH}
      </div>
      {(V.pitch || []).map((p: any, __i0: number) => (
      <Fragment key={__i0}>
      <div style={{ "display": "flex", "gap": "12px", "alignItems": "center", "fontSize": "18px" }}>
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" style={{ "flex": "none" }}>
      <path d="M5 12L10 17L19 7" fill="none" stroke="#06B6D4" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <span>
      {p.text}
      </span>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </section>
      <section className="sec">
      <div className="wrap">
      <span className="lbl">
      {V.t.vsLbl}
      </span>
      <h2 className="h2">
      {V.t.vsH}
      </h2>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "28px", "marginTop": "36px" }}>
      <div className="card" style={{ "background": "#F6F5F1", "border": "0", "padding": "32px" }}>
      <h3 style={{ "margin": "0 0 18px", "fontSize": "26px" }}>
      {V.t.seeH}
      </h3>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
      {(V.see || []).map((x: any, __i0: number) => (
      <Fragment key={__i0}>
      <div style={{ "display": "flex", "gap": "12px", "alignItems": "flex-start", "fontSize": "17px" }}>
      <span style={{ "width": "10px", "height": "10px", "borderRadius": "50%", "background": "#06B6D4", "marginTop": "10px", "flex": "none" }}></span>
      <span>
      {x.text}
      </span>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      <div className="card" style={{ "borderColor": "#16213E", "borderWidth": "2px", "padding": "32px" }}>
      <h3 style={{ "margin": "0 0 18px", "fontSize": "26px" }}>
      {V.t.ctrlH}
      </h3>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
      {(V.ctrl || []).map((x: any, __i0: number) => (
      <Fragment key={__i0}>
      <div style={{ "display": "flex", "gap": "12px", "alignItems": "flex-start", "fontSize": "17px" }}>
      <span style={{ "width": "10px", "height": "10px", "borderRadius": "50%", "background": "#16213E", "marginTop": "10px", "flex": "none" }}></span>
      <span>
      {x.text}
      </span>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </div>
      </div>
      </section>
      <section className="sec soft">
      <div className="wrap">
      <span className="lbl">
      {V.t.coreLbl}
      </span>
      <h2 className="h2">
      {V.t.coreH}
      </h2>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(4,minmax(0,1fr))", "gap": "20px", "marginTop": "36px" }}>
      {(V.core || []).map((c: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="card" style={{ "display": "flex", "flexDirection": "column", "gap": "12px", "padding": "24px" }}>
      <span className="ic">
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path d={c.d} fill="none" stroke="#0E7490" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      </span>
      <h3 style={{ "margin": "0", "fontSize": "20px", "lineHeight": "1.35" }}>
      {c.title}
      </h3>
      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "16px" }}>
      {c.body}
      </p>
      </div>
      </Fragment>
      ))}
      </div>
      <div style={{ "marginTop": "28px" }}>
      <A className="btn bc" href="Features.dc.html">
      {V.t.coreLink}
      </A>
      </div>
      </div>
      </section>
      <section className="sec navy">
      <div className="wrap stack" style={{ "display": "grid", "gridTemplateColumns": "minmax(0,0.9fr) minmax(0,1.1fr)", "gap": "56px", "alignItems": "start" }}>
      <div>
      <span className="lbl">
      {V.t.rulesLbl}
      </span>
      <h2 className="h2">
      {V.t.rulesH}
      </h2>
      <p className="lead">
      {V.t.rulesLead}
      </p>
      </div>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
      {(V.rules || []).map((r: any, __i0: number) => (
      <Fragment key={__i0}>
      <div style={{ "background": "#1F2D52", "border": "2px solid #2D3D6B", "borderRadius": "18px", "padding": "20px 24px", "display": "flex", "gap": "16px", "alignItems": "flex-start" }}>
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" style={{ "flex": "none", "marginTop": "2px" }}>
      <path d="M12 3L20 6V12C20 17 16 20 12 21C8 20 4 17 4 12V6ZM9 12L11 14L15 10" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <span style={{ "fontSize": "17px", "color": "#fff" }}>
      {r.text}
      </span>
      </div>
      </Fragment>
      ))}
      <p style={{ "margin": "6px 0 0", "color": "#C9D2E3", "fontSize": "15px" }}>
      {V.t.rulesNote}
      </p>
      </div>
      </div>
      </section>
      <section className="sec">
      <div className="wrap">
      <span className="lbl">
      {V.t.mapLbl}
      </span>
      <h2 className="h2">
      {V.t.mapH}
      </h2>
      <p className="lead" style={{ "marginBottom": "40px" }}>
      {V.t.mapLead}
      </p>
      <div style={{ "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "0" }}>
      <div className="node" style={{ "background": "#16213E", "color": "#fff", "minWidth": "240px", "fontSize": "20px" }}>
      {V.t.home}
      </div>
      <div style={{ "width": "2px", "height": "32px", "background": "#16213E" }}></div>
      <div className="hl" style={{ "width": "calc(100% - 100px)", "height": "2px", "background": "#16213E" }}></div>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(7,minmax(0,1fr))", "gap": "12px", "width": "100%", "paddingTop": "0" }}>
      {(V.nodes || []).map((n: any, __i0: number) => (
      <Fragment key={__i0}>
      <div style={{ "display": "flex", "flexDirection": "column", "alignItems": "center" }}>
      <div style={{ "width": "2px", "height": "24px", "background": "#16213E" }}></div>
      <div className="node" style={{ "width": "100%" }}>
      {n.title}
      </div>
      <div style={{ "fontSize": "14px", "color": "#4A5168", "textAlign": "center", "marginTop": "10px" }}>
      {n.sub}
      </div>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </div>
      </section>
      <section className="navy" style={{ "padding": "88px 0", "borderTop": "1px solid #2D3D6B" }}>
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
      <A className="btn bw" href="Specialties.dc.html">
      {V.t.cta3}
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
