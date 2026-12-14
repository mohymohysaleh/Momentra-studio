// @ts-nocheck
/* Generated from About.dc.html and cleaned up by hand-friendly conversion. */
import { Fragment } from 'react';
import { openBookCall, waLink } from '../lib/bookCall';
import { DCLogic, PageStyle, st } from '../lib/dc';
import { A } from '../lib/A';
import { PictureSlot } from '../lib/PictureSlot';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import css from '../styles/About.css?inline';

export default class About extends DCLogic {
  static title = "Who we are";
  static defaultProps: any = {};

renderVals() {
const s = this.state || {};
const lang = s.lang || 'ar';
const vi = ['M5 12L10 17L19 7M3 21H21','M13 3L5 14H12L11 21L19 10H12Z','M12 21C12 21 4 15 4 9.500a4.500 4.500 0 018-2.800a4.500 4.500 0 018 2.800C20 15 12 21 12 21z'];
const D = {
ar: {
lbl: 'من نحن', h1: 'شريكين في مصر: برمجة وتسويق في فريق واحد', lead: 'Momentra Studio بيقودها مطوّر برمجيات ومحلل أعمال مع مسؤول تقنية معلومات وتسويق. بنبني مواقع واضحة وسريعة للأطباء والمراكز الطبية، وبعدها لأي نشاط.',
storyLbl: 'حكايتنا', storyH: 'خبرة تقنية وخبرة سوق، في فريق واحد',
story1: 'Momentra بتجمع تطوير البرمجيات وتحليل الأعمال مع تقنية المعلومات والتسويق. يعني موقعك بيتبني صح تقنياً، وبيتكلم مع مرضاك صح.',
story2: 'أول تركيزنا مواقع الأطباء والمراكز الطبية. بنشتغل معاك مباشرة وبنشرح كل حاجة ببساطة، من غير مصطلحات تقنية معقدة.',
valLbl: 'قيمنا', valH: 'واضح. سريع. داعم.',
val: [['واضح','موقع المريض يفهمه في ثواني، وكلامنا معاك بسيط وصريح.'],['سريع','مواقع بتفتح بسرعة، وبنرد عليك في الميعاد اللي اتفقنا عليه.'],['داعم','مش بنسيبك بعد الإطلاق. بنفضل جنبك وبنساعدك تكمل.']],
howLbl: 'إزاي بنشتغل معاك', howH: 'شغل مباشر وبسيط',
how: [['نقطة تواصل واحدة','بتتكلم مع نفس الفريق من أول مكالمة لحد الإطلاق، غالباً على واتساب.'],['شرح بدون مصطلحات','أي حاجة تقنية بنشرحها بلغة بسيطة.'],['إنت بتوافق على كل مرحلة','مفيش حاجة بتتنشر من غير موافقتك.'],['الدومين والمحتوى بتوعك','دومين الموقع ومحتواه ملكك إنت.']],
prLbl: 'وعودنا', prH: 'اللي بنوعد بيه واللي لأ',
yesH: 'بنوعد بـ', noH: 'مش بنوعد بـ',
yes: ['سعر ومدة واضحين بشكل مكتوب','رد خلال 6 ساعات كحد أقصى','نصيحة صريحة حتى لو مش في صالح بيع باقة أكبر','دعم بعد الإطلاق حسب خطة الصيانة السنوية'],
no: ['ترتيب مضمون على جوجل','عدد مرضى مضمون','أي ادعاءات أو نصايح طبية','تقييمات مزيّفة أو شهادات عملاء متألفة'],
teamLbl: 'المؤسسين', teamH: 'الناس وراء Momentra', photo: 'مكان الصورة', photo2: 'صورة مكان الشغل', egypt: 'مقرنا: مصر', egyptSub: 'بنشتغل من هنا، ومع عملاء في أي مكان.',
ctaH: 'تعالى نتكلم عن عيادتك', ctaSub: 'المكالمة الأولى مجانية ومن غير التزام.', cta1: 'احجز مكالمة مجانية', cta2: 'كلمنا على واتساب'
},
en: {
lbl: 'Who we are', h1: 'Two partners in Egypt: engineering and marketing in one team', lead: 'Momentra Studio is led by a software developer and business analyst together with a head of IT and marketing. We build clear, fast websites for doctors and medical centers, and later for any business.',
storyLbl: 'Our story', storyH: 'Technical depth and market experience, in one team',
story1: 'Momentra brings software development and business analysis together with IT and marketing. That means your website is built right technically, and speaks to your patients the right way.',
story2: 'Our first focus is websites for doctors and medical centers. We work with you directly and explain everything simply, without technical jargon.',
valLbl: 'Our values', valH: 'Clear. Fast. Supportive.',
val: [['Clear','Patients understand your site in seconds, and we talk to you simply and honestly.'],['Fast','Sites that load quickly, and replies when we said we would.'],['Supportive','We don’t disappear after launch. We stay by your side.']],
howLbl: 'How we work with you', howH: 'Direct and simple',
how: [['One point of contact','You talk to the same team from the first call to launch, mostly on WhatsApp.'],['Explained without jargon','Anything technical is explained in plain language.'],['You approve every stage','Nothing is published without your approval.'],['Your domain and content are yours','The website domain and its content belong to you.']],
prLbl: 'Our promises', prH: 'What we promise and what we don’t',
yesH: 'We promise', noH: 'We do not promise',
yes: ['A clear price and timeline in writing','A reply within 6 hours at most','Honest advice, even if it means a smaller package','Support after launch under an annual care plan'],
no: ['A guaranteed Google ranking','A guaranteed number of patients','Any medical claims or advice','Fake reviews or invented testimonials'],
teamLbl: 'Founders', teamH: 'The people behind Momentra', photo: 'Photo placeholder', photo2: 'Workspace photo', egypt: 'Based in Egypt', egyptSub: 'We work from here, with clients anywhere.',
ctaH: 'Let’s talk about your clinic', ctaSub: 'Your first call is free, with no commitment.', cta1: 'Book a free call', cta2: 'Chat on WhatsApp'
}
};
const FOUNDERS = {
ar: [
 { name: 'محيي الدين صالح', role: 'مطوّر برمجيات ومحلل أعمال', degree: 'بكالوريوس هندسة البرمجيات', school: 'مدينة زويل للعلوم والتكنولوجيا', exp: 'اشتغل في مشاريع برمجية على مستوى المؤسسات الكبرى.', tags: ['تطوير البرمجيات', 'تحليل الأعمال', 'مشاريع مؤسسية'], photo: '/team/mohyeldeen.jpg', pos: '50% 40%', alt: 'محيي الدين صالح' },
 { name: 'مؤمن فريد', role: 'رئيس تقنية المعلومات والتسويق', degree: 'بكالوريوس علوم الحاسب', school: 'جامعة المستقبل، القاهرة', exp: 'اشتغل في مشاريع برمجية مؤسسية، وفي وظائف مبيعات وتسويق في شركات مختلفة.', tags: ['تقنية المعلومات', 'التسويق', 'المبيعات'], photo: '/team/momen.jpg', pos: '50% 0%', alt: 'مؤمن فريد' }
],
en: [
 { name: 'Mohyeldeen Saleh', role: 'Software Developer & Business Analyst', degree: 'B.Sc. Software Engineering', school: 'Zewail City of Science and Technology', exp: 'Worked on enterprise-level software projects.', tags: ['Software development', 'Business analysis', 'Enterprise projects'], photo: '/team/mohyeldeen.jpg', pos: '50% 40%', alt: 'Mohyeldeen Saleh' },
 { name: 'Momen Farid', role: 'Head of IT & Marketing', degree: 'B.Sc. Computer Science', school: 'Future University, Cairo', exp: 'Worked on enterprise software projects, and in sales and marketing roles at different companies.', tags: ['IT', 'Marketing', 'Sales'], photo: '/team/momen.jpg', pos: '50% 0%', alt: 'Momen Farid' }
]
};
const LBL2 = { ar: { edu: 'التعليم', exp: 'الخبرة' }, en: { edu: 'Education', exp: 'Experience' } };
const t = D[lang];
return {
lang, t, dir: lang === 'ar' ? 'rtl' : 'ltr',
toggle: () => this.setState({ lang: lang === 'ar' ? 'en' : 'ar' }),
values: t.val.map((x, i) => ({ title: x[0], body: x[1], d: vi[i] })),
how: t.how.map((x, i) => ({ n: String(i + 1), title: x[0], body: x[1] })),
yes: t.yes.map(text => ({ text })),
no: t.no.map(text => ({ text })),
founders: FOUNDERS[lang], lbl2: LBL2[lang]
};
}

  tpl(V: any) {
    return (
      <>
        <PageStyle id="About" css={css} />
      <div className="pg" dir={V.dir}>
      <Nav lang={V.lang} current="about" onToggle={V.toggle} />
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
      <div className="wrap stack" style={{ "display": "grid", "gridTemplateColumns": "minmax(0,1fr) minmax(0,1fr)", "gap": "64px", "alignItems": "center" }}>
      <div>
      <span className="lbl">
      {V.t.storyLbl}
      </span>
      <h2 className="h2">
      {V.t.storyH}
      </h2>
      <p className="lead" style={{ "marginBottom": "16px" }}>
      {V.t.story1}
      </p>
      <p className="lead">
      {V.t.story2}
      </p>
      </div>
      <div style={{ "height": "360px", "borderRadius": "28px", "background": "#16213E", "display": "flex", "alignItems": "center", "justifyContent": "center", "position": "relative", "overflow": "hidden" }}>
      <svg viewBox="0 0 90 84" width="180" height="168" aria-hidden="true">
      <path d="M10 76V32L36 58L62 32" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"></path>
      <path d="M62 76V10M47 25L62 10L77 25" fill="none" stroke="#06B6D4" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      </div>
      </div>
      </section>
      <section className="sec navy">
      <div className="wrap">
      <span className="lbl">
      {V.t.valLbl}
      </span>
      <h2 className="h2">
      {V.t.valH}
      </h2>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "24px", "marginTop": "40px" }}>
      {(V.values || []).map((v: any, __i0: number) => (
      <Fragment key={__i0}>
      <div style={{ "background": "#1F2D52", "border": "2px solid #2D3D6B", "borderRadius": "22px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
      <span style={{ "width": "52px", "height": "52px", "borderRadius": "14px", "background": "#16213E", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
      <path d={v.d} fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      </span>
      <h3 style={{ "margin": "0", "fontSize": "28px" }}>
      {v.title}
      </h3>
      <p style={{ "margin": "0", "color": "#C9D2E3", "fontSize": "17px" }}>
      {v.body}
      </p>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </section>
      <section className="sec">
      <div className="wrap">
      <span className="lbl">
      {V.t.howLbl}
      </span>
      <h2 className="h2">
      {V.t.howH}
      </h2>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "20px", "marginTop": "36px" }}>
      {(V.how || []).map((h: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="card" style={{ "display": "flex", "gap": "18px", "alignItems": "flex-start" }}>
      <span style={{ "width": "40px", "height": "40px", "borderRadius": "50%", "background": "#16213E", "color": "#06B6D4", "fontWeight": "700", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
      {h.n}
      </span>
      <div>
      <h3 style={{ "margin": "0 0 6px", "fontSize": "21px" }}>
      {h.title}
      </h3>
      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "16px" }}>
      {h.body}
      </p>
      </div>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </section>
      <section className="sec soft">
      <div className="wrap">
      <span className="lbl">
      {V.t.prLbl}
      </span>
      <h2 className="h2">
      {V.t.prH}
      </h2>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "28px", "marginTop": "36px" }}>
      <div className="card" style={{ "borderColor": "#06B6D4", "borderWidth": "2px" }}>
      <h3 style={{ "margin": "0 0 18px", "fontSize": "26px" }}>
      {V.t.yesH}
      </h3>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
      {(V.yes || []).map((y: any, __i0: number) => (
      <Fragment key={__i0}>
      <div style={{ "display": "flex", "gap": "12px", "alignItems": "flex-start", "fontSize": "17px" }}>
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" style={{ "flex": "none", "marginTop": "2px" }}>
      <path d="M5 12L10 17L19 7" fill="none" stroke="#0E7490" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <span>
      {y.text}
      </span>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      <div className="card">
      <h3 style={{ "margin": "0 0 18px", "fontSize": "26px" }}>
      {V.t.noH}
      </h3>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
      {(V.no || []).map((n: any, __i0: number) => (
      <Fragment key={__i0}>
      <div style={{ "display": "flex", "gap": "12px", "alignItems": "flex-start", "fontSize": "17px" }}>
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" style={{ "flex": "none", "marginTop": "2px" }}>
      <path d="M6 6L18 18M18 6L6 18" fill="none" stroke="#4A5168" strokeWidth="2.6" strokeLinecap="round"></path>
      </svg>
      <span>
      {n.text}
      </span>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </div>
      </div>
      </section>
      <section className="sec">
<div className="wrap">
<span className="lbl">{V.t.teamLbl}</span>
<h2 className="h2">{V.t.teamH}</h2>
<div className="founders">
{(V.founders || []).map((p: any, i: number) => (
<article className="founder" key={i}>
<div className="fphoto"><img src={p.photo} alt={p.alt} loading="lazy" style={{ objectPosition: p.pos }} /></div>
<div className="fbody">
<h3 className="fname">{p.name}</h3>
<div className="frole">{p.role}</div>
<dl className="fdl">
<div><dt>{V.lbl2.edu}</dt><dd><b>{p.degree}</b><br />{p.school}</dd></div>
<div><dt>{V.lbl2.exp}</dt><dd>{p.exp}</dd></div>
</dl>
<div className="ftags">{p.tags.map((x: string) => (<span className="ftag" key={x}>{x}</span>))}</div>
</div>
</article>
))}
</div>
<div className="fbase"><b>{V.t.egypt}</b><span>{V.t.egyptSub}</span></div>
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
      <A className="btn bw" href={waLink(V.lang)}>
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
