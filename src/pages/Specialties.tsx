// @ts-nocheck
/* Generated from Specialties.dc.html and cleaned up by hand-friendly conversion. */
import { Fragment } from 'react';
import { openBookCall } from '../lib/bookCall';
import { DCLogic, PageStyle, st } from '../lib/dc';
import { A } from '../lib/A';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import css from '../styles/Specialties.css?inline';

export default class Specialties extends DCLogic {
  static title = "Specialties";
  static defaultProps: any = {};

renderVals() {
const s = this.state || {};
const lang = s.lang || 'ar';
const sel = s.sel === undefined ? 0 : s.sel;
const D = {
ar: {
lbl: 'التخصصات', h1: 'موقعك على مقاس تخصصك', lead: 'اختار تخصصك وشوف على طول الصفحات والمميزات والإضافات اللي بنقترحها.',
selH: 'اختار تخصصك', resLbl: 'المقترح لـ', resCta: 'احجز مكالمة مجانية', colPages: 'الصفحات المقترحة', colFeat: 'مميزات التخصص', colAdd: 'إضافات اختيارية',
exLbl: 'مثال كامل', exH: 'مثال: طب الأسنان', exLead: 'ده القالب اللي بنستخدمه لكل تخصص: أسئلة المرضى، الصفحات، المميزات، والإضافات.',
exQ: 'أسئلة بيسألها المرضى', exP: 'الصفحات المقترحة', exF: 'مميزات خاصة بالأسنان', exA: 'إضافات اختيارية', exDemo: 'شوف النموذج التجريبي', exLib: 'مكتبة المميزات',
exq: ['بكام تركيب زراعة الأسنان؟','التقويم بياخد وقت قد إيه؟','هل التبييض بيضر الأسنان؟','عندي ألم شديد، أعمل إيه؟','بتستقبلوا الأطفال؟'],
exp: ['الرئيسية','عن الدكتور','العلاجات (زراعة، تقويم، تبييض، عصب)','قسم الأطفال','حجز وطلب تقدير تكلفة','تواصل'],
exf: ['صفحة لكل علاج','زرار طوارئ الأسنان','نموذج طلب تقدير تكلفة','قسم الأطفال','معرض ابتسامات (لو مسموح وبموافقة المريض)'],
exa: ['دفع عربون أونلاين','تذكير بالموعد على واتساب','لوحة حجز بتقويم','جمع تقييمات جوجل'],
ctaH: 'تخصصك مش في القايمة؟', ctaSub: 'كلمنا. بنبني حسب طلبك.', cta1: 'احجز مكالمة مجانية', cta2: 'شوف الباقات',
sp: [
['أسنان',['الرئيسية','عن الدكتور','العلاجات','قسم الأطفال','حجز وتقدير تكلفة'],['صفحات علاجات','زرار طوارئ أسنان','نموذج تقدير تكلفة','معرض ابتسامات (لو مسموح)'],['دفع عربون أونلاين','تذكير واتساب']],
['جلدية وتجميل',['الرئيسية','عن الدكتور','العلاجات (حبوب، ليزر، شعر، عناية)','طلب استشارة','مقالات'],['صفحات علاجات','اختبار نوع البشرة (للمعلومات فقط)','طلب استشارة مع رفع صور خاص','معرض علاجات (لو مسموح)'],['دفع عربون','تذكير واتساب']],
['أطفال',['الرئيسية','عن الدكتور','التطعيمات','أدلة للأهل حسب السن','معلومات الطوارئ','حجز'],['رابط جدول التطعيمات المصري الرسمي','أدلة حسب عمر الطفل','معلومات الطوارئ','تصميم مناسب للأطفال'],['تذكير بالمواعيد','نشرة بريدية']],
['نساء وتوليد',['الرئيسية','عن الدكتورة','دليل أسابيع الحمل','جدول زيارات المتابعة','حجز'],['دليل أسابيع الحمل','حاسبة موعد الولادة','جدول زيارات المتابعة','تصميم هادئ وخصوصي'],['منطقة دخول للمريضة','تذكير واتساب']],
['عيون',['الرئيسية','عن الدكتور','العمليات (ليزك، مياه بيضاء)','تعليمات قبل وبعد العملية','الأجهزة','حجز'],['صفحات العمليات','تعليمات ما قبل وبعد العملية','نصايح العناية بالعين','صفحة الأجهزة'],['متابعة عن بعد','ويدجت تقييمات جوجل']],
['عظام وعلاج طبيعي',['الرئيسية','الحالات','خريطة الجسم','مكتبة التمارين','برامج التأهيل','حجز'],['قايمة الحالات','خريطة جسم تفاعلية حسب مكان الألم','مكتبة فيديوهات تمارين','صفحات برامج التأهيل'],['دفع أونلاين','منطقة دخول للمريض']],
['قلب وباطنة',['الرئيسية','عن الدكتور','باقات الفحص الدوري','مقالات صحة القلب','حاسبات توعوية','علامات الخطر'],['باقات فحص دوري','حاسبة BMI (توعوية)','مقالات صحة القلب','معلومات علامات الخطر'],['لوحة حجز','نشرة بريدية']],
['أنف وأذن وحنجرة',['الرئيسية','عن الدكتور','الحالات','أدلة السمع والجيوب','شرح العمليات','حجز'],['صفحات الحالات','أدلة السمع والجيوب','شرح الإجراءات'],['تذكير واتساب','ويدجت تقييمات جوجل']],
['نفسي',['الرئيسية','عن الدكتور','الخدمات','حجز جلسة أونلاين','استبيان أولي','السرية','أرقام الطوارئ'],['تصميم هادئ وخصوصي','حجز جلسة أونلاين برابط فيديو','استبيان أولي آمن','بيان السرية','أرقام الطوارئ'],['جلسات فيديو','منطقة دخول للمريض']],
['تغذية',['الرئيسية','عن الأخصائي','الحاسبات','باقات الأنظمة الغذائية','اشتراك وحجز'],['حاسبات BMI والسعرات (توعوية)','باقات أنظمة غذائية','اشتراك وحجز أونلاين'],['دفع أونلاين','نشرة بريدية','برنامج إحالة']],
['معامل وأشعة',['الرئيسية','دليل التحاليل','تعليمات التحضير','طلب سحب منزلي','نتائج','الفروع'],['دليل تحاليل مع تعليمات التحضير','طلب سحب عينة منزلي','رابط آمن للنتائج'],['دفع أونلاين','تذكير واتساب']],
['مراكز طبية',['الرئيسية','الأقسام','دليل الأطباء','حجز لكل دكتور','الفروع','التأمين والتعاقدات','وظائف'],['صفحات الأقسام','دليل أطباء بفلتر التخصص','حجز لكل دكتور وقسم','خريطة الفروع','صفحة التأمين والشركات','صفحة وظائف'],['لوحة تحكم للحجز','فروع متعددة','جداول أطباء متعددة']]
]
},
en: {
lbl: 'Specialties', h1: 'A website built around your specialty', lead: 'Pick your specialty and instantly see the pages, features and add-ons we recommend.',
selH: 'Choose your specialty', resLbl: 'Recommended for', resCta: 'Book a free call', colPages: 'Recommended pages', colFeat: 'Specialty features', colAdd: 'Optional add-ons',
exLbl: 'Full example', exH: 'Example: Dentistry', exLead: 'This is the template we use for every specialty: patient questions, pages, features and add-ons.',
exQ: 'Typical patient questions', exP: 'Recommended pages', exF: 'Dentistry features', exA: 'Optional add-ons', exDemo: 'See the demo', exLib: 'Features library',
exq: ['How much do dental implants cost?','How long do braces take?','Is whitening harmful to teeth?','I have severe pain, what should I do?','Do you see children?'],
exp: ['Home','About the doctor','Treatments (implants, braces, whitening, root canal)','Kids section','Booking & estimate request','Contact'],
exf: ['A page per treatment','Dental-emergency button','Treatment-estimate request form','Kids section','Smile gallery (only if allowed, with patient consent)'],
exa: ['Online deposit payment','WhatsApp appointment reminders','Booking dashboard with calendar','Google reviews collection'],
ctaH: 'Your specialty is not listed?', ctaSub: 'Talk to us. We build from your request.', cta1: 'Book a free call', cta2: 'See packages',
sp: [
['Dentistry',['Home','About the doctor','Treatments','Kids section','Booking & estimate'],['Treatment pages','Dental-emergency button','Treatment-estimate form','Smile gallery (if allowed)'],['Online deposit','WhatsApp reminders']],
['Dermatology & cosmetic',['Home','About the doctor','Treatments (acne, laser, hair, skin care)','Consultation request','Articles'],['Treatment pages','Skin-type quiz (information only)','Consultation request with private photo upload','Treatment gallery (if allowed)'],['Deposit payment','WhatsApp reminders']],
['Pediatrics',['Home','About the doctor','Vaccinations','Parent guides by age','Emergency information','Booking'],['Link to the official Egyptian vaccination schedule','Age-based parent guides','Emergency information','Child-friendly design'],['Appointment reminders','Newsletter']],
['Obstetrics & gynecology',['Home','About the doctor','Pregnancy week guide','Antenatal visit schedule','Booking'],['Pregnancy week guide','Due-date calculator','Antenatal visit schedule','Discreet, private design'],['Patient login area','WhatsApp reminders']],
['Ophthalmology',['Home','About the doctor','Procedures (LASIK, cataract)','Pre- and post-op instructions','Equipment','Booking'],['Procedure pages','Pre- and post-op instructions','Eye-care tips','Equipment page'],['Remote follow-up','Google reviews widget']],
['Orthopedics & physio',['Home','Conditions','Body map','Exercise library','Rehab programs','Booking'],['Conditions list','Interactive body map by pain area','Exercise video library','Rehab program pages'],['Online payment','Patient login area']],
['Cardiology & internal',['Home','About the doctor','Check-up packages','Heart-health articles','Educational calculators','Warning signs'],['Check-up packages','BMI calculator (educational)','Heart-health articles','Warning-sign information'],['Booking dashboard','Newsletter']],
['ENT',['Home','About the doctor','Conditions','Hearing & sinus guides','Procedure explanations','Booking'],['Condition pages','Hearing and sinus guides','Procedure explanations'],['WhatsApp reminders','Google reviews widget']],
['Psychiatry & psychology',['Home','About the doctor','Services','Online session booking','Intake questionnaire','Confidentiality','Emergency contacts'],['Discreet design','Online session booking with video link','Secure intake questionnaire','Confidentiality statement','Emergency contacts'],['Video sessions','Patient login area']],
['Nutrition',['Home','About the specialist','Calculators','Meal-plan packages','Subscription & booking'],['BMI and calorie calculators (educational)','Meal-plan packages','Online subscription and booking'],['Online payment','Newsletter','Referral program']],
['Labs & radiology',['Home','Test catalog','Preparation instructions','Home-sample request','Results','Branches'],['Test catalog with preparation instructions','Home-sample request','Secure link for results'],['Online payment','WhatsApp reminders']],
['Medical centers',['Home','Departments','Doctor directory','Booking per doctor','Branches','Insurance & contracts','Careers'],['Department pages','Doctor directory filtered by specialty','Booking per doctor and department','Branches map','Insurance and corporate page','Careers page'],['Admin dashboard','Multi-branch','Multi-doctor schedules']]
]
}
};
const t = D[lang];
const cur = t.sp[sel];
return {
lang, t, dir: lang === 'ar' ? 'rtl' : 'ltr',
toggle: () => this.setState({ lang: lang === 'ar' ? 'en' : 'ar' }),
specs: t.sp.map((x, i) => ({ label: x[0], on: i === sel, pick: () => this.setState({ sel: i }), bg: i === sel ? '#16213E' : '#fff', fg: i === sel ? '#fff' : '#16213E', bd: i === sel ? '#06B6D4' : '#C9D2E3' })),
cur: { label: cur[0], pages: cur[1].map(text => ({ text })), features: cur[2].map(text => ({ text })), addons: cur[3].map(text => ({ text })) },
exq: t.exq.map(text => ({ text })), exp: t.exp.map(text => ({ text })), exf: t.exf.map(text => ({ text })), exa: t.exa.map(text => ({ text }))
};
}

  tpl(V: any) {
    return (
      <>
        <PageStyle id="Specialties" css={css} />
      <div className="pg" dir={V.dir}>
      <Nav lang={V.lang} current="specialties" onToggle={V.toggle} />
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
      <h2 className="h2" style={{ "fontSize": "36px" }}>
      {V.t.selH}
      </h2>
      <div className="keep2" style={{ "display": "grid", "gridTemplateColumns": "repeat(4,minmax(0,1fr))", "gap": "12px", "marginTop": "24px" }}>
      {(V.specs || []).map((p: any, __i0: number) => (
      <Fragment key={__i0}>
      <button className="sp" onClick={p.pick} aria-pressed={p.on} style={st(`background:${p.bg};color:${p.fg};border-color:${p.bd}`)}>
      {p.label}
      </button>
      </Fragment>
      ))}
      </div>
      <div style={{ "marginTop": "36px", "borderRadius": "28px", "background": "#16213E", "color": "#fff", "padding": "40px" }}>
      <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "flexWrap": "wrap", "marginBottom": "28px" }}>
      <div>
      <span className="lbl" style={{ "marginBottom": "6px" }}>
      {V.t.resLbl}
      </span>
      <h3 style={{ "margin": "0", "fontSize": "34px", "lineHeight": "1.25" }}>
      {V.cur.label}
      </h3>
      </div>
      <button type="button" className="btn bc" onClick={openBookCall}>
   {V.t.resCta}
   </button>
      </div>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "24px" }}>
      <div style={{ "background": "#1F2D52", "border": "2px solid #2D3D6B", "borderRadius": "20px", "padding": "26px" }}>
      <div style={{ "fontWeight": "700", "fontSize": "20px", "marginBottom": "16px", "color": "#06B6D4" }}>
      {V.t.colPages}
      </div>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
      {(V.cur.pages || []).map((x: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="li">
      <span className="dot" style={{ "background": "#06B6D4" }}></span>
      <span>
      {x.text}
      </span>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      <div style={{ "background": "#1F2D52", "border": "2px solid #2D3D6B", "borderRadius": "20px", "padding": "26px" }}>
      <div style={{ "fontWeight": "700", "fontSize": "20px", "marginBottom": "16px", "color": "#06B6D4" }}>
      {V.t.colFeat}
      </div>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
      {(V.cur.features || []).map((x: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="li">
      <span className="dot" style={{ "background": "#06B6D4" }}></span>
      <span>
      {x.text}
      </span>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      <div style={{ "background": "#1F2D52", "border": "2px dashed #3A4668", "borderRadius": "20px", "padding": "26px" }}>
      <div style={{ "fontWeight": "700", "fontSize": "20px", "marginBottom": "16px", "color": "#06B6D4" }}>
      {V.t.colAdd}
      </div>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
      {(V.cur.addons || []).map((x: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="li">
      <span className="dot" style={{ "background": "#C9D2E3" }}></span>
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
      </div>
      </section>
      <section className="sec soft">
      <div className="wrap">
      <span className="lbl">
      {V.t.exLbl}
      </span>
      <h2 className="h2">
      {V.t.exH}
      </h2>
      <p className="lead" style={{ "marginBottom": "40px" }}>
      {V.t.exLead}
      </p>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "24px" }}>
      <div className="card">
      <h3 style={{ "margin": "0 0 16px", "fontSize": "24px" }}>
      {V.t.exQ}
      </h3>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
      {(V.exq || []).map((x: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="li">
      <span className="dot" style={{ "background": "#0E7490" }}></span>
      <span>
      {x.text}
      </span>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      <div className="card">
      <h3 style={{ "margin": "0 0 16px", "fontSize": "24px" }}>
      {V.t.exP}
      </h3>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
      {(V.exp || []).map((x: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="li">
      <span className="dot" style={{ "background": "#0E7490" }}></span>
      <span>
      {x.text}
      </span>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      <div className="card">
      <h3 style={{ "margin": "0 0 16px", "fontSize": "24px" }}>
      {V.t.exF}
      </h3>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
      {(V.exf || []).map((x: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="li">
      <span className="dot" style={{ "background": "#0E7490" }}></span>
      <span>
      {x.text}
      </span>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      <div className="card">
      <h3 style={{ "margin": "0 0 16px", "fontSize": "24px" }}>
      {V.t.exA}
      </h3>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "12px" }}>
      {(V.exa || []).map((x: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="li">
      <span className="dot" style={{ "background": "#0E7490" }}></span>
      <span>
      {x.text}
      </span>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </div>
      <div style={{ "marginTop": "32px", "display": "flex", "gap": "14px", "flexWrap": "wrap" }}>
      <A className="btn bc" href="Demo.dc.html">
      {V.t.exDemo}
      </A>
      <A className="btn bo" href="Features.dc.html">
      {V.t.exLib}
      </A>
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
