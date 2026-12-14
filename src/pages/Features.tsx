// @ts-nocheck
/* Generated from Features.dc.html and cleaned up by hand-friendly conversion. */
import { Fragment } from 'react';
import { openBookCall } from '../lib/bookCall';
import { DCLogic, PageStyle, st } from '../lib/dc';
import { A } from '../lib/A';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import css from '../styles/Features.css?inline';

export default class Features extends DCLogic {
  static title = "Features library";
  static defaultProps: any = {};

renderVals() {
const s = this.state || {};
const lang = s.lang || 'ar';
const tab = s.tab || 0;
const D = {
ar: {
lbl: 'مكتبة المميزات', h1: 'كل ميزة ليها فايدة واضحة', lead: 'اختار القسم وشوف الميزات المتاحة. كل ميزة مكتوبة بلغة بسيطة: بتعمل إيه ليك ولمرضاك.',
tabs: ['الأساسية (لكل دكتور)','حسب التخصص','إضافات مخصصة'],
ctaH: 'عايز ميزة مش مكتوبة؟', ctaSub: 'بنصمم الموقع بميزات حسب طلبك. احكيلنا فكرتك.', cta1: 'احجز مكالمة مجانية', cta2: 'اختار تخصصك',
core: [['طلب حجز أونلاين','مواعيد متاحة ورسالة تأكيد للمريض.'],['واتساب بضغطة','رسالة جاهزة تبدأ المحادثة فوراً.'],['زرار اتصال','المريض يتصل بلمسة من موبايله.'],['خرائط واتجاهات','المريض يوصلك من غير ما يتوه.'],['مواعيد العمل و"مفتوح الآن"','يعرف لو العيادة مفتوحة قبل ما ييجي.'],['إشعار الإجازات','تنبّه المرضى لما العيادة تقفل.'],['نبذة الدكتور والمؤهلات','بتبني ثقة من أول زيارة.'],['قائمة الخدمات','كل خدمة بوصف قصير وواضح.'],['أسئلة شائعة ومقالات','بتجاوب المرضى وتوفر وقتك.'],['تقييمات حقيقية فقط','ثقة حقيقية، وبموافقة أصحابها.'],['معرض صور حقيقي','يوري العيادة والفريق على طبيعتهم.'],['عربي وإنجليزي','تخدم المرضى باللغتين.'],['للموبايل أولاً وسريع وSSL','يفتح بسرعة وبشكل آمن على الموبايل.'],['ظهور محلي وملف جوجل','بيساعد اللي حواليك يلاقوك.'],['تحليلات','تعرف الناس بتستخدم الموقع إزاي.'],['التأمين والدفع','المريض يعرف طرق الدفع مقدماً.'],['موافقة الخصوصية','كل نموذج فيه موافقة واضحة.']],
spec: [
['أسنان',[['صفحات العلاجات','المريض يفهم كل علاج قبل الحجز.'],['زرار طوارئ الأسنان','وصول سريع وقت الألم.'],['طلب تقدير تكلفة','يقلل الاتصالات المتكررة.'],['قسم الأطفال','أهل الأطفال يلاقوا اللي يحتاجوه.'],['معرض ابتسامات (لو مسموح وبموافقة)','نتايج حقيقية بموافقة صاحبها.']]],
['جلدية وتجميل',[['صفحات العلاجات','تعريف واضح بكل علاج.'],['اختبار نوع البشرة (للمعلومات فقط)','يوجّه الزائر لصفحة مناسبة، من غير تشخيص.'],['طلب استشارة مع رفع صور خاص','الاستشارة تبدأ بمعلومات أوضح.'],['معرض علاجات (لو مسموح)','يوضح النتايج بموافقة.']]],
['أطفال',[['رابط جدول التطعيمات الرسمي','يوصّل الأهل للجدول المصري الرسمي.'],['أدلة للأهل حسب السن','معلومات مناسبة لعمر الطفل.'],['معلومات الطوارئ','الأهل يعرفوا يتصرفوا ويتواصلوا بسرعة.'],['تصميم مناسب للأطفال','تجربة مريحة للصغار.']]],
['نساء وتوليد',[['دليل أسابيع الحمل','معلومات أسبوع بأسبوع.'],['حاسبة موعد الولادة','تقدير توعوي للموعد.'],['جدول زيارات المتابعة','الحامل تعرف زياراتها.'],['تصميم هادئ وخصوصي','راحة وخصوصية للمريضة.']]],
['عيون',[['صفحات العمليات (ليزك، مياه بيضاء)','شرح واضح قبل القرار.'],['تعليمات قبل وبعد العملية','المريض مستعد وعارف المطلوب.'],['نصايح العناية بالعين','توعية مفيدة ودايمة.'],['صفحة الأجهزة','تعريف بإمكانيات العيادة.']]],
['عظام وعلاج طبيعي',[['قايمة الحالات','المريض يلاقي حالته بسرعة.'],['خريطة جسم تفاعلية','يختار مكان الألم ويوصل للصفحة المناسبة.'],['مكتبة فيديوهات تمارين','تمارين واضحة يتابعها المريض.'],['صفحات برامج التأهيل','شرح لخطوات التأهيل.']]],
['قلب وباطنة',[['باقات الفحص الدوري','المريض يختار الفحص المناسب.'],['حاسبة BMI (توعوية)','أداة بسيطة للتوعية.'],['مقالات صحة القلب','محتوى يعرّف ويثقّف.'],['معلومات علامات الخطر','تنبيه توعوي واضح.']]],
['أنف وأذن وحنجرة',[['صفحات الحالات','شرح مبسط لكل حالة.'],['أدلة السمع والجيوب','معلومات عملية للمريض.'],['شرح الإجراءات','يقلل قلق المريض قبل الإجراء.']]],
['نفسي',[['تصميم هادئ وخصوصي','يحسّس المريض بالراحة.'],['حجز جلسة أونلاين برابط فيديو','جلسات من البيت.'],['استبيان أولي آمن','تنظيم أول جلسة.'],['بيان السرية','يطمّن المريض على خصوصيته.'],['أرقام الطوارئ','معلومات مهمة وقت الحاجة.']]],
['تغذية',[['حاسبات BMI والسعرات (توعوية)','أدوات بسيطة للمتابعة.'],['باقات أنظمة غذائية','اختيار واضح للباقة.'],['اشتراك وحجز أونلاين','متابعة منتظمة بسهولة.']]],
['معامل وأشعة',[['دليل التحاليل مع تعليمات التحضير','المريض يجي مستعد.'],['طلب سحب عينة منزلي','راحة للمريض.'],['رابط آمن للنتائج','وصول سهل وخاص للنتيجة.']]],
['مراكز طبية',[['صفحات الأقسام','كل قسم له صفحته.'],['دليل أطباء بفلتر التخصص','يوصل لدكتوره بسرعة.'],['حجز لكل دكتور وقسم','مواعيد مرتبة لكل طبيب.'],['خريطة الفروع','يلاقي أقرب فرع.'],['صفحة التأمين والتعاقدات','معلومات واضحة للشركات.'],['صفحة وظائف','استقبال طلبات التوظيف.']]]
],
add: [['دفع أونلاين أو عربون','تأكيد الحجز بعربون (باي موب أو فوري، للتأكيد).'],['منطقة دخول للمريض','المريض يشوف بياناته في مكان واحد.'],['لوحة حجز وتذكيرات','تقليل المواعيد الفايتة بتذكير SMS أو واتساب.'],['جلسات فيديو (طب عن بعد)','متابعة المرضى من بعيد.'],['فروع متعددة','موقع واحد لكل الفروع.'],['جداول أطباء متعددة','تقويم لكل دكتور.'],['تجميع التقييمات وويدجت جوجل','اجمع تقييمات حقيقية واعرضها.'],['شات بوت للأسئلة الشائعة','يجاوب الأسئلة المتكررة في أي وقت.'],['نشرة بريدية','فضل على تواصل مع مرضاك.'],['برنامج إحالة','كافئ اللي بيرشّحك.'],['كتابة محتوى','نكتب لك النصوص.'],['تنسيق صور وفيديو','صور حقيقية من غير وجع دماغ.'],['خطة سيو عربي','خطة واضحة للبحث بالعربي.'],['حزمة سوشيال ميديا','تصاميم أولية ومنشورات.'],['دومين وإيميل مهني','اسمك وإيميلك الخاص.'],['صيانة شهرية','نفضل نحدّث الموقع.'],['تقرير تحليلات','ملخص بسيط كل شهر.']]
},
en: {
lbl: 'Features library', h1: 'Every feature has a clear benefit', lead: 'Pick a tab to see what is available. Each feature is written in plain language: what it does for you and your patients.',
tabs: ['Core (every doctor)','By specialty','Custom add-ons'],
ctaH: 'Want a feature that is not listed?', ctaSub: 'We build sites with features made to your request. Tell us your idea.', cta1: 'Book a free call', cta2: 'Choose your specialty',
core: [['Online appointment request','Time slots and a confirmation message for the patient.'],['WhatsApp click-to-chat','A prefilled message starts the conversation at once.'],['Click-to-call','Patients call in one tap from their phone.'],['Maps & directions','Patients find you without getting lost.'],['Working hours & "open now"','Patients know if you are open before they come.'],['Holiday notice bar','Warn patients when the clinic is closed.'],['Doctor bio & qualifications','Builds trust from the first visit.'],['Services list','Each service with a short, clear description.'],['FAQ & patient articles','Answers patient questions and saves your time.'],['Real reviews only','Genuine trust, shown with consent.'],['Real photo gallery','Shows your clinic and team as they are.'],['Arabic & English','Serves patients in both languages.'],['Mobile-first, fast, SSL','Opens quickly and securely on phones.'],['Local SEO & Google profile','Helps people nearby find you.'],['Analytics','See how people use your site.'],['Insurance & payment info','Patients know payment options in advance.'],['Privacy consent on forms','Every form has a clear consent.']],
spec: [
['Dentistry',[['Treatment pages','Patients understand each treatment before booking.'],['Dental-emergency button','Quick access when in pain.'],['Treatment-estimate request','Cuts repetitive phone calls.'],['Kids section','Parents find what they need.'],['Smile gallery (only if allowed, with consent)','Real results, shown with permission.']]],
['Dermatology & cosmetic',[['Treatment pages','A clear introduction to each treatment.'],['Skin-type quiz (information only)','Guides visitors to a suitable page, no diagnosis.'],['Consultation request with private photo upload','Consultations start with clearer information.'],['Treatment gallery (if allowed)','Shows results with consent.']]],
['Pediatrics',[['Link to the official vaccination schedule','Sends parents to the official Egyptian schedule.'],['Age-based parent guides','Information that fits the child’s age.'],['Emergency information','Parents know what to do and who to contact.'],['Child-friendly design','A comfortable experience for kids.']]],
['Obstetrics & gynecology',[['Pregnancy week guide','Week-by-week information.'],['Due-date calculator','An educational estimate of the date.'],['Antenatal visit schedule','Mothers know their visits.'],['Discreet, private design','Comfort and privacy for patients.']]],
['Ophthalmology',[['Procedure pages (LASIK, cataract)','Clear explanations before a decision.'],['Pre- and post-op instructions','Patients arrive prepared.'],['Eye-care tips','Useful, lasting education.'],['Equipment page','Shows the clinic’s capabilities.']]],
['Orthopedics & physio',[['Conditions list','Patients find their condition fast.'],['Interactive body map','Pick the pain area and reach the right page.'],['Exercise video library','Clear exercises patients can follow.'],['Rehab program pages','Explains the rehab steps.']]],
['Cardiology & internal',[['Check-up packages','Patients pick the right check-up.'],['BMI calculator (educational)','A simple awareness tool.'],['Heart-health articles','Content that informs and educates.'],['Warning-sign information','A clear educational alert.']]],
['ENT',[['Condition pages','A simple explanation of each condition.'],['Hearing & sinus guides','Practical patient information.'],['Procedure explanations','Eases worry before a procedure.']]],
['Psychiatry & psychology',[['Discreet design','Helps patients feel at ease.'],['Online session booking with video link','Sessions from home.'],['Secure intake questionnaire','Prepares the first session.'],['Confidentiality statement','Reassures patients about privacy.'],['Emergency contacts','Important details when needed.']]],
['Nutrition',[['BMI & calorie calculators (educational)','Simple tools for tracking.'],['Meal-plan packages','A clear choice of plan.'],['Online subscription & booking','Regular follow-up made easy.']]],
['Labs & radiology',[['Test catalog with preparation','Patients arrive prepared.'],['Home-sample request','Convenience for patients.'],['Secure results link','Easy, private access to results.']]],
['Medical centers',[['Department pages','Each department has its page.'],['Doctor directory filtered by specialty','Patients reach the right doctor fast.'],['Booking per doctor & department','Organized slots for each doctor.'],['Branches map','Find the nearest branch.'],['Insurance & corporate page','Clear information for companies.'],['Careers page','Receive job applications.']]]
],
add: [['Online payment or deposit','Confirm bookings with a deposit (Paymob or Fawry, to be confirmed).'],['Patient login area','Patients see their information in one place.'],['Booking dashboard & reminders','Fewer missed appointments with SMS or WhatsApp reminders.'],['Telemedicine video sessions','Follow up with patients remotely.'],['Multi-branch','One site for all branches.'],['Multi-doctor schedules','A calendar for each doctor.'],['Review collection & Google widget','Collect real reviews and display them.'],['FAQ chatbot','Answers common questions any time.'],['Newsletter','Stay in touch with your patients.'],['Referral program','Reward those who recommend you.'],['Content writing','We write the texts for you.'],['Photo & video coordination','Real visuals without the hassle.'],['Arabic SEO plan','A clear plan for Arabic search.'],['Social media starter kit','First designs and posts.'],['Domain & professional email','Your name, your own email.'],['Monthly maintenance','We keep the site updated.'],['Analytics report','A simple monthly summary.']]
}
};
const t = D[lang];
const flatSrc = tab === 0 ? t.core : (tab === 2 ? t.add : []);
return {
lang, t, dir: lang === 'ar' ? 'rtl' : 'ltr',
toggle: () => this.setState({ lang: lang === 'ar' ? 'en' : 'ar' }),
tabs: t.tabs.map((label, i) => ({ label, on: i === tab, pick: () => this.setState({ tab: i }), bg: i === tab ? '#16213E' : '#fff', fg: i === tab ? '#fff' : '#16213E', bd: i === tab ? '#16213E' : '#C9D2E3' })),
showFlat: tab !== 1, showSpec: tab === 1,
flat: flatSrc.map(x => ({ name: x[0], benefit: x[1] })),
groups: t.spec.map(g => ({ title: g[0], items: g[1].map(x => ({ name: x[0], benefit: x[1] })) }))
};
}

  tpl(V: any) {
    return (
      <>
        <PageStyle id="Features" css={css} />
      <div className="pg" dir={V.dir}>
      <Nav lang={V.lang} current="features" onToggle={V.toggle} />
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
      <div role="tablist" style={{ "display": "flex", "gap": "12px", "flexWrap": "wrap", "marginBottom": "36px" }}>
      {(V.tabs || []).map((b: any, __i0: number) => (
      <Fragment key={__i0}>
      <button className="tab" role="tab" aria-selected={b.on} onClick={b.pick} style={st(`background:${b.bg};color:${b.fg};border-color:${b.bd}`)}>
      {b.label}
      </button>
      </Fragment>
      ))}
      </div>
      {(V.showFlat) ? (
      <>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "20px" }}>
      {(V.flat || []).map((f: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="card" style={{ "display": "flex", "gap": "16px", "alignItems": "flex-start" }}>
      <span style={{ "width": "40px", "height": "40px", "borderRadius": "12px", "background": "#E6F7FB", "display": "flex", "alignItems": "center", "justifyContent": "center", "flex": "none" }}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M5 12L10 17L19 7" fill="none" stroke="#0E7490" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      </span>
      <div>
      <h3 style={{ "margin": "0 0 4px", "fontSize": "19px", "lineHeight": "1.4" }}>
      {f.name}
      </h3>
      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "16px" }}>
      {f.benefit}
      </p>
      </div>
      </div>
      </Fragment>
      ))}
      </div>
      </>
      ) : null}
      {(V.showSpec) ? (
      <>
      <div style={{ "display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "24px" }}>
      {(V.groups || []).map((g: any, __i0: number) => (
      <Fragment key={__i0}>
      <div className="card" style={{ "padding": "28px" }}>
      <h3 style={{ "margin": "0 0 16px", "fontSize": "24px", "color": "#0E7490" }}>
      {g.title}
      </h3>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "14px" }}>
      {(g.items || []).map((f: any, __i1: number) => (
      <Fragment key={__i1}>
      <div style={{ "display": "flex", "gap": "12px", "alignItems": "flex-start" }}>
      <span style={{ "width": "10px", "height": "10px", "borderRadius": "50%", "background": "#06B6D4", "marginTop": "10px", "flex": "none" }}></span>
      <div>
      <b style={{ "fontSize": "18px" }}>
      {f.name}
      </b>
      <div style={{ "color": "#4A5168", "fontSize": "16px" }}>
      {f.benefit}
      </div>
      </div>
      </div>
      </Fragment>
      ))}
      </div>
      </div>
      </Fragment>
      ))}
      </div>
      </>
      ) : null}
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
      <A className="btn bw" href="Specialties.dc.html">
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
