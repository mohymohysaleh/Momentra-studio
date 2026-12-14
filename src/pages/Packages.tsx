// @ts-nocheck
/* Generated from Packages.dc.html and cleaned up by hand-friendly conversion. */
import { Fragment } from 'react';
import { openBookCall } from '../lib/bookCall';
import { DCLogic, PageStyle, st } from '../lib/dc';
import { A } from '../lib/A';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import css from '../styles/Packages.css?inline';

export default class Packages extends DCLogic {
  static title = "Packages";
  static defaultProps: any = {};

renderVals() {
const s = this.state || {};
const lang = s.lang || 'ar';
const open = s.open === undefined ? 0 : s.open;
const AR = lang === 'ar';
const E = (ar, en) => AR ? ar : en;
const D = {
ar: {
lbl:'الباقات', h1:'أسعار واضحة، من غير مفاجآت', lead:'ثلاث باقات للمواقع الطبية، وخطط سنوية للاستضافة والصيانة. الأسعار ابتداءً من، والسعر النهائي بنأكده في عرض مكتوب قبل ما نبدأ.',
from:'ابتداءً من', reqCta:'اطلب استشارة مجانية', demoTag:'شوفها في العيادة التجريبية',
cmpLbl:'مقارنة سريعة', cmpH:'الفرق بين الباقات',
cH0:'الميزة', cH1:'الأساسية', cH2:'المخصصة', cH3:'المراكز والمؤسسات',
c10:'ملف الدكتور والخدمات', c11:'موجود', c12:'موجود', c13:'ملفات لعدة أطباء وأقسام',
c20:'حجز المواعيد', c21:'تقويم بالمواعيد المتاحة', c22:'إدارة مواعيد متقدمة', c23:'حجز لعدة أطباء',
c30:'اللغات', c31:'عربي وإنجليزي', c32:'+ لغات إضافية', c33:'+ لغات إضافية',
c40:'ميزات حسب التخصص', c41:'لا', c42:'موجودة', c43:'موجودة',
c50:'أقسام مخصصة بالكامل', c51:'لا', c52:'موجودة', c53:'موجودة',
c60:'لوحة إدارة', c61:'إدارة المواعيد', c62:'لوحة مخصصة', c63:'لوحة إدارة متقدمة',
c70:'عدة فروع', c71:'لا', c72:'حسب الطلب', c73:'موجودة',
c80:'السعر', c81:'ابتداءً من 15,000 ج.م', c82:'ابتداءً من 25,000 ج.م', c83:'ابتداءً من 45,000 ج.م',
careLbl:'الاستضافة والصيانة', careH:'الاستضافة والصيانة السنوية', careLead:'خطط سنوية بنختار منها حسب احتياج موقعك.', perYear:'ج.م / سنة',
careNote:'الخطط السنوية ليها حدود استخدام وشروط محددة. تكلفة الدومين، ومتطلبات الاستضافة، والتخزين، والزيارات، والإضافات ممكن تأثر على سعر التجديد، وبتتأكد في العرض المكتوب.',
stepLbl:'خطوات الشغل', stepH:'٧ خطوات من الفكرة للدعم', stepLink:'اعرف أكتر عن طريقة شغلنا',
faqLbl:'أسئلة سريعة', faqH:'أسئلة عن الباقات',
techLbl:'الشفافية في التكلفة', techH:'التفاصيل التقنية وشفافية التكلفة', techLead:'بنوضح لك التقنيات اللي بنشتغل بيها وأسعارها العامة، عشان تعرف إيه اللي ممكن يتكلف وإيه لأ.',
techT:'التقنيات اللي بنستخدمها', techNote:'مش كل موقع بيستخدم كل التقنيات دي. بنختار اللي يناسب مشروعك بس.',
priceT:'الأسعار العامة للخدمات الخارجية', priceNote:'دي أسعار تقريبية معلنة من الشركات نفسها وممكن تتغير. الرابط الرسمي لكل خدمة موجود قدامها.',
pH0:'الخدمة', pH1:'السعر المعلن', pH2:'الرابط الرسمي',
impH:'معلومات مهمة عن التكلفة',
comH:'التزامنا', com:'هتعرف قبل ما يبدأ المشروع إيه اللي داخل في الباقة، وإيه اللي بتكلفة إضافية، وإيه التكاليف المتكررة المتوقعة.',
ctaH:'جاهز تبدأ؟', ctaSub:'احكيلنا عن عيادتك ونرد عليك في خلال 6 ساعات كحد أقصى.', cta1:'اطلب استشارة مجانية', cta2:'كلمنا على واتساب',
tn_react:'React', tp_react:'مكتبة لبناء واجهات الموقع التفاعلية.',
tn_next:'Next.js', tp_next:'إطار عمل فوق React لصفحات سريعة وصديقة لمحركات البحث.',
tn_ts:'TypeScript', tp_ts:'لغة بتقلل الأخطاء وتخلي الكود أسهل في الصيانة.',
tn_supa:'Supabase', tp_supa:'قاعدة بيانات وتسجيل دخول وتخزين ملفات للمواعيد والبيانات.',
tn_pg:'PostgreSQL', tp_pg:'قاعدة البيانات الأساسية اللي بتحفظ بيانات الموقع.',
tn_vercel:'Vercel', tp_vercel:'منصة بتنشر الموقع وتشغّله بسرعة.',
tn_cf:'Cloudflare', tp_cf:'حماية وتسريع للموقع وإدارة الدومين.',
tn_resend:'Resend', tp_resend:'إرسال رسائل التأكيد والإشعارات على الإيميل.',
tn_gh:'GitHub', tp_gh:'تخزين كود الموقع وتتبع التعديلات.',
pn_vercel:'Vercel', pp_vercel:'خطة Pro تبدأ من 20 دولار شهرياً.',
pn_supa:'Supabase', pp_supa:'خطة Pro تبدأ من 25 دولار شهرياً.',
pn_cf:'Cloudflare', pp_cf:'فيه خطة مجانية.',
pn_resend:'Resend', pp_resend:'فيه خطة مجانية، وخطة Pro تبدأ من 20 دولار شهرياً.',
pn_nc:'Namecheap (دومين .com)', pp_nc:'التسجيل 15.98 دولار سنوياً، والتجديد 19.98 دولار سنوياً.',
pn_gh:'GitHub', pp_gh:'فيه خطة مجانية.',
pn_gpt:'ChatGPT Plus / Codex', pp_gpt:'20 دولار شهرياً.',
pn_cl:'Claude Pro / Claude Code', pp_cl:'20 دولار شهرياً، أو 200 دولار سنوياً.'
},
en: {
lbl:'Packages', h1:'Clear prices, no surprises', lead:'Three packages for medical websites, plus annual hosting and maintenance plans. Prices are starting prices; we confirm the final price in a written proposal before we begin.',
from:'Starting at', reqCta:'Request a Free Consultation', demoTag:'See it in the demo clinic',
cmpLbl:'Quick comparison', cmpH:'How the packages differ',
cH0:'Feature', cH1:'Essential', cH2:'Custom', cH3:'Center & Enterprise',
c10:'Doctor profile & services', c11:'Included', c12:'Included', c13:'Profiles for several doctors and departments',
c20:'Appointment booking', c21:'Calendar of available slots', c22:'Advanced appointment management', c23:'Booking across several doctors',
c30:'Languages', c31:'Arabic & English', c32:'+ extra languages', c33:'+ extra languages',
c40:'Specialty-specific features', c41:'No', c42:'Included', c43:'Included',
c50:'Fully custom sections', c51:'No', c52:'Included', c53:'Included',
c60:'Management dashboard', c61:'Appointment management', c62:'Custom dashboard', c63:'Advanced dashboard',
c70:'Multiple branches', c71:'No', c72:'On request', c73:'Included',
c80:'Price', c81:'From 15,000 EGP', c82:'From 25,000 EGP', c83:'From 45,000 EGP',
careLbl:'Hosting & maintenance', careH:'Annual hosting & maintenance', careLead:'Yearly plans, chosen to match what your site needs.', perYear:'EGP / year',
careNote:'Annual plans have defined usage limits and conditions. Domain costs, hosting requirements, storage, traffic and extras may affect the renewal price, and are confirmed in the written proposal.',
stepLbl:'Our process', stepH:'7 steps from idea to support', stepLink:'Learn more about how we work',
faqLbl:'Quick answers', faqH:'Questions about packages',
techLbl:'Cost transparency', techH:'Technical details & cost transparency', techLead:'We show you the technologies we work with and their public prices, so you know what may cost money and what will not.',
techT:'Technologies we use', techNote:'Not every website uses all of these. We choose only what fits your project.',
priceT:'Public prices of third-party services', priceNote:'These are approximate prices published by the companies themselves and may change. The official link for each service is next to it.',
pH0:'Service', pH1:'Published price', pH2:'Official link',
impH:'Important cost information',
comH:'Our commitment', com:'Before the project starts, you will know what is included, what costs extra, and which recurring costs to expect.',
ctaH:'Ready to start?', ctaSub:'Tell us about your clinic. We reply within 6 hours at most.', cta1:'Request a Free Consultation', cta2:'Contact Us on WhatsApp',
tn_react:'React', tp_react:'A library for building the interactive parts of the site.',
tn_next:'Next.js', tp_next:'A framework on top of React for fast, search-friendly pages.',
tn_ts:'TypeScript', tp_ts:'A language that reduces errors and makes code easier to maintain.',
tn_supa:'Supabase', tp_supa:'Database, sign-in and file storage for appointments and data.',
tn_pg:'PostgreSQL', tp_pg:'The core database that stores the site’s data.',
tn_vercel:'Vercel', tp_vercel:'A platform that publishes and runs the site quickly.',
tn_cf:'Cloudflare', tp_cf:'Protection, speed and domain management.',
tn_resend:'Resend', tp_resend:'Sends confirmation and notification emails.',
tn_gh:'GitHub', tp_gh:'Stores the site’s code and tracks changes.',
pn_vercel:'Vercel', pp_vercel:'Pro plan from $20 per month.',
pn_supa:'Supabase', pp_supa:'Pro plan from $25 per month.',
pn_cf:'Cloudflare', pp_cf:'A free plan is available.',
pn_resend:'Resend', pp_resend:'A free plan is available; Pro from $20 per month.',
pn_nc:'Namecheap (.com domain)', pp_nc:'$15.98 per year to register, $19.98 per year to renew.',
pn_gh:'GitHub', pp_gh:'A free plan is available.',
pn_gpt:'ChatGPT Plus / Codex', pp_gpt:'$20 per month.',
pn_cl:'Claude Pro / Claude Code', pp_cl:'$20 per month, or $200 per year billed annually.'
}
};
const t = D[lang];
const P = [
 { n:E('الباقة الأساسية للمواقع الطبية','Essential Medical Website'), price:'15,000', ideal:E('مناسبة للأطباء الأفراد والاستشاريين وأطباء الأسنان والجلدية وما شابه.','Ideal for individual doctors, consultants, dentists, dermatologists and similar practices.'),
   incH:E('اللي داخل في الباقة','What is included'), note:'',
   items:E(['ملف الدكتور','الخدمات الطبية','حجز المواعيد أونلاين','إدارة المواعيد','معرض صور','بيانات التواصل (تليفونات، عنوان، مواعيد، سوشيال)','التواصل عبر واتساب','خريطة جوجل','عربي وإنجليزي','مناسب للموبايل','تجهيز الظهور في بحث جوجل','إطلاق الموقع'],
   ['Doctor profile','Medical services','Online appointment booking','Appointment management','Photo gallery','Contact info (phones, address, hours, social links)','WhatsApp contact','Google Maps','Arabic & English','Mobile-friendly','Google search visibility setup','Website launch']) },
 { n:E('حلول طبية مخصصة','Custom Medical Solutions'), price:'25,000', ideal:E('لو محتاج حاجة أكتر من الأساسية، مصممة حسب تخصصك.','For when you need more than the Essential plan, designed around your specialty.'),
   incH:E('كل مميزات الأساسية، بالإضافة إلى','Everything in Essential, plus'), note:E('السعر النهائي بيعتمد على الميزات والتكاملات وتعقيد المشروع.','Final pricing depends on features, integrations and complexity.'),
   items:E(['إدارة مواعيد متقدمة','ميزات خاصة بالتخصص','أقسام مخصصة في الموقع','إدارة المحتوى','تواصل متقدم مع المرضى','لوحة إدارة مخصصة','تكاملات مع خدمات خارجية','لغات إضافية','تجربة مريض مخصصة'],
   ['Advanced appointment management','Specialty-specific features','Custom website sections','Content management','Advanced patient communication','Custom management dashboard','Third-party integrations','Additional languages','Customized patient experience']) },
 { n:E('المراكز الطبية والمؤسسات','Medical Center & Enterprise'), price:'45,000', ideal:E('للمراكز والمستشفيات الصغيرة والمجموعات الطبية متعددة الأطباء والفروع.','For medical centers and groups with several doctors and branches.'),
   incH:E('كل مميزات الأساسية، بالإضافة إلى','Everything in Essential, plus'), note:E('السعر النهائي بيتحدد بعد عرض مكتوب.','Final pricing is set after a proposal.'),
   items:E(['ملفات لعدة أطباء','أقسام وتخصصات','فروع متعددة','حجز لعدة أطباء','إدارة الأطباء والموظفين','إدارة مركزية','حسابات للمرضى (اختياري)','لوحة إدارة متقدمة','تكاملات مخصصة','عمليات تلقائية','حل قابل للتوسع'],
   ['Multiple doctor profiles','Departments & specialties','Multiple branches','Multi-doctor appointment booking','Doctor & staff management','Centralized management','Patient accounts (optional)','Advanced management dashboard','Custom integrations','Automated processes','Expandable solution']) }
];
const C = [
 { n:E('رعاية أساسية','Basic Care'), price:'6,000', lead:E('الأساسيات لتشغيل موقعك','The essentials to keep your site running'),
   items:E(['استضافة','سماح لتجديد دومين قياسي واحد','شهادة SSL','نسخ احتياطي منتظم','دعم أساسي','تعديلات بسيطة على المحتوى'],['Hosting','One standard domain renewal allowance','SSL','Regular backups','Basic support','Minor content updates']) },
 { n:E('رعاية احترافية','Professional Care'), price:'12,000', lead:E('كل مميزات الأساسية، بالإضافة إلى','Everything in Basic, plus'),
   items:E(['دعم ذو أولوية','نسخ احتياطي أكثر تكراراً','فحوصات سلامة الموقع','تحديث المحتوى والصور','تعديلات بسيطة على التصميم','متابعة الأداء','مساعدة في مشاكل الموقع'],['Priority support','More frequent backups','Health checks','Content & image updates','Minor design adjustments','Performance monitoring','Assistance with website issues']) },
 { n:E('رعاية بريميوم','Premium Care'), price:'20,000', lead:E('كل مميزات الاحترافية، بالإضافة إلى','Everything in Professional, plus'),
   items:E(['دعم بأولوية أعلى','فحوصات صيانة أكثر تكراراً','متابعة أداء متقدمة','تحديثات إضافية للمحتوى والتصميم','مساعدة في التحسينات','صيانة أكثر شمولاً'],['Higher-priority support','More frequent maintenance checks','Advanced performance monitoring','Additional content and design updates','Assistance with improvements','More comprehensive maintenance']) }
];
const ST = E(['فهم احتياجك','التخطيط','التصميم','التطوير','المراجعة والاختبار','الإطلاق','الدعم المستمر'],['Understanding Your Needs','Planning','Design','Development','Review & Testing','Launch','Ongoing Support']);
const FQ = E([
 ['لو محتاج ميزة مش موجودة في الباقات؟','ممكن. الميزات الإضافية بتتعمل حسب طلبك وبتتسعّر بشكل منفصل.'],
 ['أقدر أحدّث الموقع بعد الإطلاق؟','حسب الباقة، تقدر تدير المحتوى بنفسك أو تطلب التحديثات من خلال خطط الدعم.'],
 ['الموقع بالعربي والإنجليزي؟','أيوه، عربي وإنجليزي مشمولين في الباقة الأساسية.'],
 ['المرضى يقدروا يحجزوا مباشرة؟','أيوه. الباقة الأساسية فيها تقويم مواعيد بيعرض الأوقات المتاحة.'],
 ['إيه تكاليف الاستضافة والدومين؟','بتتغطى من خلال الخطة السنوية المتفق عليها. وأي متطلبات خاصة بنناقشها قبل التنفيذ.'],
 ['المشروع بياخد وقت قد إيه؟','بيعتمد على الباقة والمحتوى وتعقيد المشروع، وبنأكد لك المدة قبل ما نبدأ.'],
 ['لو عايز حاجة أكثر تقدماً؟','بنعد لك عرضاً مخصصاً حسب احتياجك.']
],[
 ['What if I need a feature that is not listed?','We can build it. Additional features are customized and priced separately.'],
 ['Can I update the website after launch?','Depending on your package, you can manage content yourself or request updates through the support plans.'],
 ['Is the website in Arabic and English?','Yes. Arabic and English are included in the Essential package.'],
 ['Can patients book directly?','Yes. The Essential package includes an appointment calendar that shows available slots.'],
 ['What about hosting and domain costs?','They are covered through the agreed annual plan. Any special requirements are discussed before implementation.'],
 ['How long does a project take?','It depends on the package, the content and the complexity. We confirm the timeline before we start.'],
 ['What if I need something more advanced?','We prepare a customized proposal around your needs.']
]);
const IMP = E(['دي أسعار خدمات خارجية، مش رسوم بتتحمّلها تلقائياً كل عميل.','ممكن تكفي الخطط المجانية في بعض الحالات.','الخدمات المدفوعة بتتختار حسب احتياج المشروع الفعلي.','اشتراكات ChatGPT وClaude هي أدوات لفريق التطوير، مش اشتراك لكل عميل.','تكاليف الاستضافة وقاعدة البيانات ممكن تزيد مع زيادة الزيارات.','أي تكلفة متكررة إضافية بنقولها لك ونأخذ موافقتك عليها قبل التنفيذ.'],
 ['These are third-party prices, not fees automatically charged to every client.','Free plans may be enough in some cases.','Paid services are chosen according to your actual requirements.','ChatGPT and Claude subscriptions are tools for our development team, not per-client subscriptions.','Hosting and database costs can rise with traffic.','Any additional recurring cost is communicated to you and approved by you before implementation.']);
return {
 lang, t, dir: AR ? 'rtl' : 'ltr',
 toggle: () => this.setState({ lang: AR ? 'en' : 'ar' }),
 pkgs: P.map((p, i) => ({ name:p.n, price:p.price + (AR ? ' ج.م' : ' EGP'), ideal:p.ideal, incH:p.incH, note:p.note, items:p.items.map(text => ({ text })), bw: i === 0 ? '2px' : '1.5px', bc: i === 0 ? '#06B6D4' : '#E1E6EF', tagShow: i === 0 ? '' : 'display:none' })),
 care: C.map(c => ({ name:c.n, price:c.price, lead:c.lead, items:c.items.map(text => ({ text })) })),
 steps: ST.map((title, i) => ({ n:String(i + 1), title })),
 faq: FQ.map((x, i) => ({ q:x[0], a:x[1], open:i === open, expanded:i === open ? 'true' : 'false', sign:i === open ? '−' : '+', toggle: () => this.setState({ open: i === open ? -1 : i }) })),
 imp: IMP.map(text => ({ text }))
};
}

  tpl(V: any) {
    return (
      <>
        <PageStyle id="Packages" css={css} />
      <div className="pg" dir={V.dir}>
      <Nav lang={V.lang} current="packages" onToggle={V.toggle} />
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
      <div className="wrap">
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "24px", "alignItems": "stretch" }}>
      {(V.pkgs || []).map((p: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="card" style={st(`display:flex;flex-direction:column;gap:16px;padding:32px;border-width:${p.bw};border-color:${p.bc}`)}>
      <div style={{ "minHeight": "28px" }}>
      <span className="tag" style={st(`${p.tagShow}`)}>
      {V.t.demoTag}
      </span>
      </div>
      <h2 style={{ "margin": "0", "fontSize": "28px", "lineHeight": "1.25" }}>
      {p.name}
      </h2>
      <div>
      <div style={{ "fontSize": "15px", "color": "#4A5168", "fontWeight": "700" }}>
      {V.t.from}
      </div>
      <div style={{ "fontSize": "40px", "fontWeight": "700", "lineHeight": "1.2" }} dir="ltr">
      {p.price}
      </div>
      </div>
      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "17px" }}>
      {p.ideal}
      </p>
      <div style={{ "fontWeight": "700", "fontSize": "16px", "color": "#0E7490" }}>
      {p.incH}
      </div>
      <ul style={{ "margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px", "flex": "1" }}>
      {(p.items || []).map((i: any, __i1: number) => (
      <Fragment key={__i1}>
      <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start", "fontSize": "16px" }}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ "flex": "none", "marginTop": "2px" }}>
      <path d="M5 12L10 17L19 7" fill="none" stroke="#0E7490" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <span>
      {i.text}
      </span>
      </li>
      </Fragment>
      ))}
      </ul>
      <p style={{ "margin": "0", "fontSize": "15px", "color": "#4A5168" }}>
      {p.note}
      </p>
      <A className="btn bc" href="Contact.dc.html">
      {V.t.reqCta}
      </A>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </section>
      <section className="sec soft">
      <div className="wrap">
      <span className="lbl">
      {V.t.cmpLbl}
      </span>
      <h2 className="h2">
      {V.t.cmpH}
      </h2>
      <div className="tw" style={{ "marginTop": "32px", "border": "1.5px solid #E1E6EF", "borderRadius": "20px", "background": "#fff" }}>
      <table className="ptb" style={{ "width": "100%", "minWidth": "760px" }}>
      <thead>
      <tr>
      <th scope="col" style={{ "width": "31%" }} className="th">
      {V.t.cH0}
      </th>
      <th scope="col" style={{ "width": "23%" }} className="th">
      {V.t.cH1}
      </th>
      <th scope="col" style={{ "width": "23%" }} className="th">
      {V.t.cH2}
      </th>
      <th scope="col" style={{ "width": "23%" }} className="th">
      {V.t.cH3}
      </th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row" className="rh">
      {V.t.c10}
      </th>
      <td className="td">
      {V.t.c11}
      </td>
      <td className="td">
      {V.t.c12}
      </td>
      <td className="td">
      {V.t.c13}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.c20}
      </th>
      <td className="td">
      {V.t.c21}
      </td>
      <td className="td">
      {V.t.c22}
      </td>
      <td className="td">
      {V.t.c23}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.c30}
      </th>
      <td className="td">
      {V.t.c31}
      </td>
      <td className="td">
      {V.t.c32}
      </td>
      <td className="td">
      {V.t.c33}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.c40}
      </th>
      <td className="td">
      {V.t.c41}
      </td>
      <td className="td">
      {V.t.c42}
      </td>
      <td className="td">
      {V.t.c43}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.c50}
      </th>
      <td className="td">
      {V.t.c51}
      </td>
      <td className="td">
      {V.t.c52}
      </td>
      <td className="td">
      {V.t.c53}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.c60}
      </th>
      <td className="td">
      {V.t.c61}
      </td>
      <td className="td">
      {V.t.c62}
      </td>
      <td className="td">
      {V.t.c63}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.c70}
      </th>
      <td className="td">
      {V.t.c71}
      </td>
      <td className="td">
      {V.t.c72}
      </td>
      <td className="td">
      {V.t.c73}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.c80}
      </th>
      <td className="td">
      {V.t.c81}
      </td>
      <td className="td">
      {V.t.c82}
      </td>
      <td className="td">
      {V.t.c83}
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      </div>
      </section>
      <section className="sec">
      <div className="wrap">
      <span className="lbl">
      {V.t.careLbl}
      </span>
      <h2 className="h2">
      {V.t.careH}
      </h2>
      <p className="lead">
      {V.t.careLead}
      </p>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "24px", "marginTop": "36px" }}>
      {(V.care || []).map((c: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="card" style={{ "display": "flex", "flexDirection": "column", "gap": "14px", "padding": "30px" }}>
      <h3 style={{ "margin": "0", "fontSize": "24px" }}>
      {c.name}
      </h3>
      <div>
      <span style={{ "fontSize": "36px", "fontWeight": "700" }} dir="ltr">
      {c.price}
      </span>
      {" "}
      <span style={{ "color": "#4A5168", "fontSize": "16px" }}>
      {V.t.perYear}
      </span>
      </div>
      <p style={{ "margin": "0", "color": "#0E7490", "fontWeight": "700", "fontSize": "16px" }}>
      {c.lead}
      </p>
      <ul style={{ "margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
      {(c.items || []).map((i: any, __i1: number) => (
      <Fragment key={__i1}>
      <li style={{ "display": "flex", "gap": "10px", "alignItems": "flex-start", "fontSize": "16px" }}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ "flex": "none", "marginTop": "2px" }}>
      <path d="M5 12L10 17L19 7" fill="none" stroke="#0E7490" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <span>
      {i.text}
      </span>
      </li>
      </Fragment>
      ))}
      </ul>
      </div>
      </Fragment>
      ))}
      </div>
      <p style={{ "margin": "24px 0 0", "color": "#4A5168", "fontSize": "16px", "maxWidth": "900px" }}>
      {V.t.careNote}
      </p>
      </div>
      </section>
      <section className="sec navy">
      <div className="wrap">
      <span className="lbl">
      {V.t.stepLbl}
      </span>
      <h2 className="h2">
      {V.t.stepH}
      </h2>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(4,minmax(0,1fr))", "gap": "20px", "marginTop": "36px" }}>
      {(V.steps || []).map((s: any, __i0: number) => (
      <Fragment key={__i0}>
      <div style={{ "background": "#1F2D52", "border": "2px solid #2D3D6B", "borderRadius": "20px", "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
      <span style={{ "width": "40px", "height": "40px", "borderRadius": "50%", "background": "#06B6D4", "color": "#16213E", "fontWeight": "700", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
      {s.n}
      </span>
      <h3 style={{ "margin": "0", "fontSize": "21px" }}>
      {s.title}
      </h3>
      </div>
      </Fragment>
      ))}
      </div>
      <div style={{ "marginTop": "28px" }}>
      <A className="btn bw" href="HowWeWork.dc.html">
      {V.t.stepLink}
      </A>
      </div>
      </div>
      </section>
      <section className="sec">
      <div className="wrap" style={{ "maxWidth": "960px" }}>
      <span className="lbl">
      {V.t.faqLbl}
      </span>
      <h2 className="h2">
      {V.t.faqH}
      </h2>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px", "marginTop": "32px" }}>
      {(V.faq || []).map((q: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="card" style={{ "padding": "0", "overflow": "hidden" }}>
      <button onClick={q.toggle} aria-expanded={q.expanded} style={{ "width": "100%", "minHeight": "64px", "padding": "16px 24px", "background": "#fff", "border": "0", "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "font": "700 19px/1.4 'Space Grotesk','Cairo',sans-serif", "color": "#16213E", "textAlign": "start", "cursor": "pointer" }}>
      <span>
      {q.q}
      </span>
      <span style={{ "fontSize": "28px", "color": "#0E7490", "flex": "none", "lineHeight": "1" }} aria-hidden="true">
      {q.sign}
      </span>
      </button>
      {(q.open) ? (
      <>
      <div style={{ "padding": "0 24px 22px", "color": "#4A5168", "fontSize": "17px", "lineHeight": "1.7" }}>
      {q.a}
      </div>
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
      {V.t.techLbl}
      </span>
      <h2 className="h2">
      {V.t.techH}
      </h2>
      <p className="lead">
      {V.t.techLead}
      </p>
      <h3 style={{ "margin": "40px 0 12px", "fontSize": "24px" }}>
      {V.t.techT}
      </h3>
      <div className="tw" style={{ "border": "1.5px solid #E1E6EF", "borderRadius": "20px", "background": "#fff" }}>
      <table className="ptb" style={{ "width": "100%", "minWidth": "560px" }}>
      <thead>
      <tr>
      <th scope="col" style={{ "width": "28%" }} className="th">
      {V.t.tH0}
      </th>
      <th scope="col" style={{ "width": "72%" }} className="th">
      {V.t.tH1}
      </th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row" className="rh">
      {V.t.tn_react}
      </th>
      <td className="td">
      {V.t.tp_react}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.tn_next}
      </th>
      <td className="td">
      {V.t.tp_next}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.tn_ts}
      </th>
      <td className="td">
      {V.t.tp_ts}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.tn_supa}
      </th>
      <td className="td">
      {V.t.tp_supa}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.tn_pg}
      </th>
      <td className="td">
      {V.t.tp_pg}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.tn_vercel}
      </th>
      <td className="td">
      {V.t.tp_vercel}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.tn_cf}
      </th>
      <td className="td">
      {V.t.tp_cf}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.tn_resend}
      </th>
      <td className="td">
      {V.t.tp_resend}
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.tn_gh}
      </th>
      <td className="td">
      {V.t.tp_gh}
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      <p style={{ "margin": "12px 0 0", "color": "#4A5168", "fontSize": "16px" }}>
      {V.t.techNote}
      </p>
      <h3 style={{ "margin": "48px 0 8px", "fontSize": "24px" }}>
      {V.t.priceT}
      </h3>
      <p style={{ "margin": "0 0 12px", "color": "#4A5168", "fontSize": "16px", "maxWidth": "820px" }}>
      {V.t.priceNote}
      </p>
      <div className="tw" style={{ "border": "1.5px solid #E1E6EF", "borderRadius": "20px", "background": "#fff" }}>
      <table className="ptb" style={{ "width": "100%", "minWidth": "640px" }}>
      <thead>
      <tr>
      <th scope="col" style={{ "width": "22%" }} className="th">
      {V.t.pH0}
      </th>
      <th scope="col" style={{ "width": "48%" }} className="th">
      {V.t.pH1}
      </th>
      <th scope="col" style={{ "width": "30%" }} className="th">
      {V.t.pH2}
      </th>
      </tr>
      </thead>
      <tbody>
      <tr>
      <th scope="row" className="rh">
      {V.t.pn_vercel}
      </th>
      <td className="td">
      {V.t.pp_vercel}
      </td>
      <td className="td">
      <A href="https://vercel.com/pricing" style={{ "color": "#0E7490", "fontWeight": "700" }} dir="ltr">
      vercel.com/pricing
      </A>
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.pn_supa}
      </th>
      <td className="td">
      {V.t.pp_supa}
      </td>
      <td className="td">
      <A href="https://supabase.com/pricing" style={{ "color": "#0E7490", "fontWeight": "700" }} dir="ltr">
      supabase.com/pricing
      </A>
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.pn_cf}
      </th>
      <td className="td">
      {V.t.pp_cf}
      </td>
      <td className="td">
      <A href="https://cloudflare.com/plans/" style={{ "color": "#0E7490", "fontWeight": "700" }} dir="ltr">
      cloudflare.com/plans/
      </A>
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.pn_resend}
      </th>
      <td className="td">
      {V.t.pp_resend}
      </td>
      <td className="td">
      <A href="https://resend.com/pricing" style={{ "color": "#0E7490", "fontWeight": "700" }} dir="ltr">
      resend.com/pricing
      </A>
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.pn_nc}
      </th>
      <td className="td">
      {V.t.pp_nc}
      </td>
      <td className="td">
      <A href="https://namecheap.com/domains/" style={{ "color": "#0E7490", "fontWeight": "700" }} dir="ltr">
      namecheap.com/domains/
      </A>
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.pn_gh}
      </th>
      <td className="td">
      {V.t.pp_gh}
      </td>
      <td className="td">
      <A href="https://github.com/pricing" style={{ "color": "#0E7490", "fontWeight": "700" }} dir="ltr">
      github.com/pricing
      </A>
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.pn_gpt}
      </th>
      <td className="td">
      {V.t.pp_gpt}
      </td>
      <td className="td">
      <A href="https://chatgpt.com/pricing/" style={{ "color": "#0E7490", "fontWeight": "700" }} dir="ltr">
      chatgpt.com/pricing/
      </A>
      </td>
      </tr>
      <tr>
      <th scope="row" className="rh">
      {V.t.pn_cl}
      </th>
      <td className="td">
      {V.t.pp_cl}
      </td>
      <td className="td">
      <A href="https://claude.com/pricing" style={{ "color": "#0E7490", "fontWeight": "700" }} dir="ltr">
      claude.com/pricing
      </A>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      <div className="card" style={{ "marginTop": "32px", "borderColor": "#06B6D4", "borderWidth": "2px" }}>
      <h3 style={{ "margin": "0 0 16px", "fontSize": "24px" }}>
      {V.t.impH}
      </h3>
      <ul style={{ "margin": "0", "padding": "0", "listStyle": "none", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
      {(V.imp || []).map((i: any, __i0: number) => (
      <Fragment key={__i0}>
      <li style={{ "display": "flex", "gap": "12px", "alignItems": "flex-start", "fontSize": "17px" }}>
      <span style={{ "width": "10px", "height": "10px", "borderRadius": "50%", "background": "#06B6D4", "marginTop": "10px", "flex": "none" }}></span>
      <span>
      {i.text}
      </span>
      </li>
      </Fragment>
      ))}
      </ul>
      </div>
      <div style={{ "marginTop": "32px", "background": "#16213E", "color": "#fff", "borderRadius": "24px", "padding": "32px 36px", "display": "flex", "gap": "20px", "alignItems": "flex-start" }}>
      <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true" style={{ "flex": "none" }}>
      <path d="M12 3L20 6V12C20 17 16 20 12 21C8 20 4 17 4 12V6ZM9 12L11 14L15 10" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <div>
      <div style={{ "fontWeight": "700", "fontSize": "22px", "marginBottom": "6px" }}>
      {V.t.comH}
      </div>
      <p style={{ "margin": "0", "color": "#C9D2E3", "fontSize": "18px" }}>
      {V.t.com}
      </p>
      </div>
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
      <A className="btn bw" href="https://wa.me/201015984998">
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
