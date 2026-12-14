// @ts-nocheck
/* Generated from HowWeWork.dc.html and cleaned up by hand-friendly conversion. */
import { Fragment } from 'react';
import { openBookCall } from '../lib/bookCall';
import { DCLogic, PageStyle, st } from '../lib/dc';
import { A } from '../lib/A';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import css from '../styles/HowWeWork.css?inline';

export default class HowWeWork extends DCLogic {
  static title = "How we work";
  static defaultProps: any = {};

renderVals() {
const s = this.state || {};
const lang = s.lang || 'ar';
const D = {
ar: {
lbl: 'إزاي بنشتغل', h1: 'ست خطوات واضحة من أول مكالمة للدعم', lead: 'كل خطوة فيها: اللي محتاجينه منك، واللي هتاخده، والمدة التقديرية.',
jLbl: 'رحلة العميل', jH: 'من الرابط للإطلاق', jLead: 'كل خطوة على بعد لمسة واحدة.',
legA: 'على الإنترنت', legB: 'معانا',
j: ['رابط إنستجرام أو واتساب','الرئيسية','اختيار التخصص','المميزات والنموذج التجريبي','الباقات','واتساب أو مكالمة مجانية','مكالمة اكتشاف','عرض مكتوب','عقد وعربون','جمع المحتوى','مراجعة التصميم','الإطلاق','الدعم'],
dLbl: 'نقاط التردد', dH: 'أين ممكن الزائر يتردد، وإزاي بنعالجها', dLead: 'بنصمم الموقع بحيث كل تردد له حل واضح.',
fix: 'الحل:',
drops: [['الباقات','السعر مش واضح','صفحة باقات بجدول مقارنة وسعر لكل باقة، وخيار مكالمة مجانية لتحديد السعر بدقة.'],['الرئيسية والتجريبي','الثقة لسه قليلة','نماذج تجريبية موضّحة DEMO، وصفحة "من نحن"، ووعود صريحة بدون أرقام أو شهادات مختلقة.'],['اختيار التخصص','مش عارف أطلب إيه','اختيار التخصص بيقترح الصفحات والمميزات، ومكتبة المميزات بلغة بسيطة.'],['واتساب أو المكالمة','الرد بطيء','وعد واضح بالرد خلال 6 ساعات كحد أقصى وزرار واتساب ثابت على الموبايل.']],
sLbl: 'التفاصيل', sH: 'ست خطوات',
need: 'محتاجين منك', timeV: 'يتحدد قبل البدء', get: 'هتاخد', time: 'المدة',
steps: [['مكالمة اكتشاف','نبذة عن عيادتك وتخصصك وأهدافك.','فهم واضح لاحتياجك ونصيحة صريحة.'],['عرض وعقد','موافقتك على الباقة والمميزات.','عرض مكتوب بالسعر والمدة وعقد، وعربون [DEPOSIT %].'],['جمع المحتوى','صور، نبذة، قايمة خدمات، مواعيد العمل وبيانات التواصل.','قايمة واضحة بالمطلوب ومساعدة في الصياغة والتصوير.'],['التصميم والبناء','ردود سريعة على أسئلتنا.','تصميم وموقع مبني حسب تخصصك.'],['مراجعة','ملاحظاتك على التصميم.','جولات تعديل حتى [X ROUNDS].'],['الإطلاق والدعم','موافقتك النهائية.','نشر الموقع وتسليم بسيط، ودعم حسب خطة الصيانة السنوية.']],
revH: 'سياسة التعديلات', revP: 'بنعمل لحد [X ROUNDS] جولات تعديل ضمن الباقة. أي تعديل زيادة بنتفق عليه قبل ما نبدأ فيه.',
ownH: 'الملكية', ownP: 'الدومين والمحتوى بتوعك إنت. بنسلّمك كل الحسابات والبيانات المتعلقة بموقعك.',
ctaH: 'جاهز تبدأ؟', ctaSub: 'أول خطوة مكالمة مجانية، من غير التزام.', cta1: 'احجز مكالمة مجانية', cta2: 'شوف الباقات'
},
en: {
lbl: 'How we work', h1: 'Six clear steps, from the first call to support', lead: 'Each step shows what we need from you, what you get, and the estimated time.',
jLbl: 'Client journey', jH: 'From the link to launch', jLead: 'Every step is one tap away.',
legA: 'Online', legB: 'With us',
j: ['Instagram or WhatsApp link','Home','Specialty selector','Features & demo','Packages','WhatsApp or free call','Discovery call','Proposal','Contract & deposit','Content collection','Design review','Launch','Support'],
dLbl: 'Drop-off points', dH: 'Where visitors may hesitate, and how we fix it', dLead: 'We design the site so every hesitation has a clear answer.',
fix: 'Fix:',
drops: [['Packages','The price is unclear','A packages page with a comparison table and a price per package, plus a free call to pin down the exact price.'],['Home & demo','Trust is still low','Demos clearly labeled DEMO, a Who we are page, and honest promises with no invented numbers or testimonials.'],['Specialty selector','Unsure what to ask for','The specialty selector recommends pages and features, and the features library explains each in plain language.'],['WhatsApp or call','Slow reply','A clear promise to reply within 6 hours at most and a sticky WhatsApp button on mobile.']],
sLbl: 'The details', sH: 'Six steps',
need: 'What we need from you', timeV: 'Confirmed before we start', get: 'What you get', time: 'Time',
steps: [['Discovery call','A short intro to your practice, specialty and goals.','A clear understanding of your needs and honest advice.'],['Proposal & contract','Your approval of the package and features.','A written proposal with price and timeline, a contract, and a [DEPOSIT %] deposit.'],['Content collection','Photos, bio, services list, working hours and contact details.','A clear checklist and help with wording and photography.'],['Design & build','Quick answers to our questions.','A design and site built around your specialty.'],['Review','Your feedback on the design.','Revision rounds up to [X ROUNDS].'],['Launch & support','Your final approval.','Site published, a simple handover and support under your annual care plan.']],
revH: 'Revision policy', revP: 'Up to [X ROUNDS] revision rounds are included in the package. Anything extra is agreed before we start it.',
ownH: 'Ownership', ownP: 'The domain and content are yours. We hand over every account and file related to your site.',
ctaH: 'Ready to start?', ctaSub: 'Step one is a free call, with no commitment.', cta1: 'Book a free call', cta2: 'See packages'
}
};
const t = D[lang];
const mk = (arr, off, last) => arr.map((label, i) => ({ arrow: !(last && i === arr.length - 1), n: String(off + i + 1), label, bg: off + i < 6 ? '#E6F7FB' : '#16213E', fg: off + i < 6 ? '#16213E' : '#fff' }));
return {
lang, t, dir: lang === 'ar' ? 'rtl' : 'ltr',
toggle: () => this.setState({ lang: lang === 'ar' ? 'en' : 'ar' }),
row1: mk(t.j.slice(0, 7), 0, false), row2: mk(t.j.slice(7), 7, true),
drops: t.drops.map(x => ({ stage: x[0], issue: x[1], fix: x[2] })),
steps: t.steps.map((x, i) => ({ n: String(i + 1), title: x[0], need: x[1], get: x[2] }))
};
}

  tpl(V: any) {
    return (
      <>
        <PageStyle id="HowWeWork" css={css} />
      <div className="pg" dir={V.dir}>
      <Nav lang={V.lang} current="how" onToggle={V.toggle} />
      <section className="soft" style={{ "padding": "88px 0 72px" }}>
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
      <div className="wrap">
      <span className="lbl">
      {V.t.jLbl}
      </span>
      <h2 className="h2">
      {V.t.jH}
      </h2>
      <p className="lead" style={{ "marginBottom": "36px" }}>
      {V.t.jLead}
      </p>
      <div style={{ "display": "flex", "gap": "20px", "fontSize": "15px", "fontWeight": "700", "marginBottom": "16px", "flexWrap": "wrap" }}>
      <span style={{ "display": "flex", "alignItems": "center", "gap": "8px" }}>
      <span style={{ "width": "18px", "height": "18px", "borderRadius": "5px", "background": "#E6F7FB", "border": "2px solid #16213E" }}></span>
      {V.t.legA}
      </span>
      <span style={{ "display": "flex", "alignItems": "center", "gap": "8px" }}>
      <span style={{ "width": "18px", "height": "18px", "borderRadius": "5px", "background": "#16213E" }}></span>
      {V.t.legB}
      </span>
      </div>
      <div className="jrow" style={{ "display": "flex", "alignItems": "center", "gap": "8px" }}>
      {(V.row1 || []).map((n: any, __i0: number) => (
      <Fragment key={__i0}>
      <div style={{ "display": "contents" }}>
      <div className="nd" style={st(`background:${n.bg};color:${n.fg};border:2px solid #16213E`)}>
      <span style={{ "opacity": ".8", "fontSize": "13px" }}>
      {n.n}
      </span>
      {n.label}
      </div>
      {(n.arrow) ? (
      <>
      <svg className="arr" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ "flex": "none" }}>
      <path d="M4 12H20M14 6L20 12L14 18" fill="none" stroke="#0E7490" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      </>
      ) : null}
      </div>
      </Fragment>
      ))}
      </div>
      <div style={{ "height": "28px", "display": "flex", "justifyContent": "center" }}>
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path d="M12 4V20M6 14L12 20L18 14" fill="none" stroke="#0E7490" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      </div>
      <div className="jrow" style={{ "display": "flex", "alignItems": "center", "gap": "8px" }}>
      {(V.row2 || []).map((n: any, __i0: number) => (
      <Fragment key={__i0}>
      <div style={{ "display": "contents" }}>
      <div className="nd" style={st(`background:${n.bg};color:${n.fg};border:2px solid #16213E`)}>
      <span style={{ "opacity": ".8", "fontSize": "13px" }}>
      {n.n}
      </span>
      {n.label}
      </div>
      {(n.arrow) ? (
      <>
      <svg className="arr" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ "flex": "none" }}>
      <path d="M4 12H20M14 6L20 12L14 18" fill="none" stroke="#0E7490" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      </>
      ) : null}
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </section>
      <section className="sec soft">
      <div className="wrap">
      <span className="lbl">
      {V.t.dLbl}
      </span>
      <h2 className="h2">
      {V.t.dH}
      </h2>
      <p className="lead" style={{ "marginBottom": "36px" }}>
      {V.t.dLead}
      </p>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "20px" }}>
      {(V.drops || []).map((d: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="card" style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
      <span className="k">
      {d.stage}
      </span>
      <h3 style={{ "margin": "0", "fontSize": "22px" }}>
      {d.issue}
      </h3>
      <div style={{ "display": "flex", "gap": "12px", "alignItems": "flex-start", "background": "#E6F7FB", "borderRadius": "14px", "padding": "16px" }}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" style={{ "flex": "none", "marginTop": "2px" }}>
      <path d="M5 12L10 17L19 7" fill="none" stroke="#0E7490" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <div>
      <b>
      {V.t.fix}
      </b>
      {" "}
      {d.fix}
      </div>
      </div>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </section>
      <section className="sec">
      <div className="wrap">
      <span className="lbl">
      {V.t.sLbl}
      </span>
      <h2 className="h2">
      {V.t.sH}
      </h2>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "18px", "marginTop": "36px" }}>
      {(V.steps || []).map((s: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="card" style={{ "display": "grid", "gridTemplateColumns": "72px minmax(0,1fr) minmax(0,1.2fr) minmax(0,1.2fr) 150px", "gap": "24px", "alignItems": "start" }}>
      <span style={{ "width": "56px", "height": "56px", "borderRadius": "50%", "background": "#16213E", "color": "#06B6D4", "fontWeight": "700", "fontSize": "22px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
      {s.n}
      </span>
      <h3 style={{ "margin": "0", "fontSize": "22px", "lineHeight": "1.35" }}>
      {s.title}
      </h3>
      <div>
      <div className="k">
      {V.t.need}
      </div>
      <div style={{ "fontSize": "16px" }}>
      {s.need}
      </div>
      </div>
      <div>
      <div className="k">
      {V.t.get}
      </div>
      <div style={{ "fontSize": "16px" }}>
      {s.get}
      </div>
      </div>
      <div>
      <div className="k">
      {V.t.time}
      </div>
      <div style={{ "fontSize": "18px", "fontWeight": "700" }}>
      {V.t.timeV}
      </div>
      </div>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </section>
      <section className="sec navy">
      <div className="wrap" style={{ "display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "28px" }}>
      <div style={{ "background": "#1F2D52", "border": "2px solid #2D3D6B", "borderRadius": "24px", "padding": "36px" }}>
      <h3 style={{ "margin": "0 0 12px", "fontSize": "28px" }}>
      {V.t.revH}
      </h3>
      <p style={{ "margin": "0", "color": "#C9D2E3", "fontSize": "18px" }}>
      {V.t.revP}
      </p>
      </div>
      <div style={{ "background": "#1F2D52", "border": "2px solid #2D3D6B", "borderRadius": "24px", "padding": "36px" }}>
      <h3 style={{ "margin": "0 0 12px", "fontSize": "28px" }}>
      {V.t.ownH}
      </h3>
      <p style={{ "margin": "0", "color": "#C9D2E3", "fontSize": "18px" }}>
      {V.t.ownP}
      </p>
      </div>
      </div>
      </section>
      <section className="soft" style={{ "padding": "88px 0" }}>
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
      <A className="btn" style={{ "borderColor": "#16213E", "color": "#16213E" }} href="Packages.dc.html">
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
