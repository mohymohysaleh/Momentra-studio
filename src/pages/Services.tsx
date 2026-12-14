// @ts-nocheck
/* Generated from Services.dc.html and cleaned up by hand-friendly conversion. */
import { Fragment } from 'react';
import { openBookCall } from '../lib/bookCall';
import { DCLogic, PageStyle, st } from '../lib/dc';
import { A } from '../lib/A';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import css from '../styles/Services.css?inline';

export default class Services extends DCLogic {
  static title = "Services";
  static defaultProps: any = {};

renderVals() {
const s = this.state || {};
const lang = s.lang || 'ar';
const ic = [
'M5 4H19A2 2 0 0121 6V18A2 2 0 0119 20H5A2 2 0 013 18V6A2 2 0 015 4ZM3 9H21M7 6.500H7.010M10 6.500H10.010',
'M6 5H18A3 3 0 0121 8V18A3 3 0 0118 21H6A3 3 0 013 18V8A3 3 0 016 5ZM3 10H21M8 3V7M16 3V7M9 15L11 17L15 13',
'M12 21C12 21 5 14.500 5 9.500a7 7 0 0114 0C19 14.500 12 21 12 21zM12 7.500a2 2 0 100 4a2 2 0 000-4z',
'M4 5H20V16H11L6 20V16H4Z',
'M7 3H17A2 2 0 0119 5V19A2 2 0 0117 21H7A2 2 0 015 19V5A2 2 0 017 3ZM9 8H15M9 12H15M9 16H13',
'M4 5H20V19H4ZM4 15L9 10L14 15L17 12L20 15M15 9H15.010',
'M4 5H20V10H4ZM4 14H20V19H4ZM7.500 7.500H7.510M7.500 16.500H7.510',
'M12 3L20 6V12C20 17 16 20 12 21C8 20 4 17 4 12V6ZM9 12L11 14L15 10',
'M12 5V19M5 12H19'
];
const D = {
ar: {
lbl: 'الخدمات', h1: 'كل اللي عيادتك محتاجاه أونلاين', lead: 'تسع خدمات، كل واحدة بتوضح إيه اللي هتاخده ومناسبة لمين.',
get: 'هتاخد', who: 'مناسبة لـ',
ctaH: 'مش متأكد تحتاج إيه؟', ctaSub: 'احكيلنا عن عيادتك ونرشّحلك اللي يناسبك.', cta1: 'احجز مكالمة مجانية', cta2: 'شوف الباقات',
list: [
['تصميم وتطوير الموقع','موقع كامل بيعبّر عن تخصصك وهويتك.','تصميم مخصص، صفحات أساسية، يشتغل على الموبايل والكمبيوتر.','أي دكتور أو مركز محتاج حضور أونلاين.'],
['الحجز الأونلاين','نظام بسيط لطلب المواعيد.','نموذج حجز بمواعيد متاحة ورسالة تأكيد للمريض.','العيادات اللي بتستقبل حجوزات بشكل مستمر.'],
['السيو المحلي وملف جوجل','تجهيز ظهورك في بحث جوجل والخرائط.','ضبط ملف النشاط على جوجل، بيانات منظمة، وتحليلات. من غير وعد بترتيب معين.','أي عيادة عايزة المرضى القريبين منها يلاقوها.'],
['واتساب والاتصال','تواصل مباشر بلمسة.','زرار واتساب برسالة جاهزة وزرار اتصال مباشر.','اللي مرضاه بيفضّلوا الرسائل أو المكالمات.'],
['تنظيم المحتوى والكتابة','نرتّب كلامك ونساعدك تكتبه.','هيكل واضح للصفحات ومساعدة في صياغة النصوص بالعربي والإنجليزي.','اللي معندوش وقت يكتب المحتوى.'],
['تنسيق الصور والفيديو','نظبط الصور اللي هتظهر على الموقع.','قائمة بالصور المطلوبة وتنسيق مع المصوّر.','اللي عايز صور حقيقية للعيادة والفريق.'],
['الدومين والاستضافة والإيميل','نجهّز الأساسيات التقنية.','دومين باسمك، استضافة، وإيميل مهني.','اللي مش عايز يتعامل مع الجانب التقني.'],
['الصيانة والدعم','نفضل جنبك بعد الإطلاق.','تعديلات وإصلاحات وتحديثات حسب خطة الصيانة السنوية اللي تختارها.','أي موقع اتنشر وعايز حد يتابعه.'],
['إضافات مخصصة','ميزات تتبني حسب طلبك.','دفع أونلاين، لوحة حجز، جلسات فيديو، فروع متعددة، وغيرها.','المراكز والعيادات اللي ليها احتياج خاص.']
]
},
en: {
lbl: 'Services', h1: 'Everything your clinic needs online', lead: 'Nine services. Each one shows what you get and who it is for.',
get: 'What you get', who: 'Best for',
ctaH: 'Not sure what you need?', ctaSub: 'Tell us about your clinic and we will recommend what fits.', cta1: 'Book a free call', cta2: 'See packages',
list: [
['Website design & development','A complete website that reflects your specialty and identity.','Custom design, core pages, works on mobile and desktop.','Any doctor or center that needs an online presence.'],
['Online booking','A simple way to request appointments.','A booking form with available slots and a confirmation message for the patient.','Clinics that take bookings regularly.'],
['Local SEO & Google Business Profile','Preparing how you appear in Google search and Maps.','Google Business Profile setup, structured data and analytics. No promised position.','Any clinic that wants nearby patients to find it.'],
['WhatsApp & call integration','Direct contact in one tap.','A WhatsApp button with a prefilled message, plus a click-to-call button.','Practices whose patients prefer messages or calls.'],
['Content structuring & copy support','We organize your content and help you write it.','A clear page structure and help wording texts in Arabic and English.','Doctors with no time to write content.'],
['Photo & video coordination','We sort out the visuals for your site.','A list of the photos needed and coordination with a photographer.','Anyone who wants real photos of the clinic and team.'],
['Domain, hosting & email setup','We prepare the technical basics.','A domain in your name, hosting and a professional email.','Anyone who prefers to avoid the technical side.'],
['Maintenance & support','We stay by your side after launch.','Edits, fixes and updates according to the annual care plan you choose.','Any live website that needs someone to look after it.'],
['Custom add-ons','Features built from your request.','Online payment, booking dashboard, video sessions, multiple branches and more.','Centers and clinics with special needs.']
]
}
};
const t = D[lang];
return {
lang, t, dir: lang === 'ar' ? 'rtl' : 'ltr',
toggle: () => this.setState({ lang: lang === 'ar' ? 'en' : 'ar' }),
services: t.list.map((x, i) => ({ n: String(i + 1).padStart(2, '0'), title: x[0], intro: x[1], get: x[2], who: x[3], d: ic[i] }))
};
}

  tpl(V: any) {
    return (
      <>
        <PageStyle id="Services" css={css} />
      <div className="pg" dir={V.dir}>
      <Nav lang={V.lang} current="services" onToggle={V.toggle} />
      <section className="soft" style={{ "padding": "88px 0 80px" }}>
      <div className="wrap">
      <span className="lbl">
      {V.t.lbl}
      </span>
      <h1 style={{ "margin": "0 0 20px", "fontSize": "56px", "lineHeight": "1.2", "fontWeight": "700", "maxWidth": "900px" }}>
      {V.t.h1}
      </h1>
      <p className="lead">
      {V.t.lead}
      </p>
      </div>
      </section>
      <section className="sec">
      <div className="wrap" style={{ "display": "flex", "flexDirection": "column", "gap": "24px" }}>
      {(V.services || []).map((s: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="card" style={{ "display": "grid", "gridTemplateColumns": "96px minmax(0,1.1fr) minmax(0,1fr) minmax(0,1fr)", "gap": "32px", "alignItems": "start", "padding": "32px" }}>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px", "alignItems": "flex-start" }}>
      <span className="ic">
      <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
      <path d={s.d} fill="none" stroke="#0E7490" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      </span>
      <span style={{ "fontWeight": "700", "color": "#4A5168", "fontSize": "15px" }}>
      {s.n}
      </span>
      </div>
      <div>
      <h3 style={{ "margin": "0 0 8px", "fontSize": "26px", "lineHeight": "1.3" }}>
      {s.title}
      </h3>
      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "17px" }}>
      {s.intro}
      </p>
      </div>
      <div>
      <div style={{ "fontWeight": "700", "fontSize": "15px", "color": "#0E7490", "marginBottom": "6px" }}>
      {V.t.get}
      </div>
      <p style={{ "margin": "0", "fontSize": "17px" }}>
      {s.get}
      </p>
      </div>
      <div>
      <div style={{ "fontWeight": "700", "fontSize": "15px", "color": "#0E7490", "marginBottom": "6px" }}>
      {V.t.who}
      </div>
      <p style={{ "margin": "0", "fontSize": "17px" }}>
      {s.who}
      </p>
      </div>
      </div>
      </Fragment>
      ))}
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
