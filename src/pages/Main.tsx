// @ts-nocheck
/* Generated from Main.dc.html and cleaned up by hand-friendly conversion. */
import { Fragment } from 'react';
import { openBookCall, waLink } from '../lib/bookCall';
import { DCLogic, PageStyle, st } from '../lib/dc';
import { A } from '../lib/A';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import css from '../styles/Main.css?inline';

export default class Main extends DCLogic {
  static title = "Home";
  static defaultProps: any = {};

  renderVals() {
    const s = this.state || {};
    const lang = s.lang || 'ar';
    const open = s.open === undefined ? 0 : s.open;
    const I = {
      user: 'M12 12a4 4 0 100-8a4 4 0 000 8ZM4 21C4 16.500 7.500 14 12 14S20 16.500 20 21',
      building: 'M4 21V6L12 3L20 6V21M9 21V15H15V21M9 9H9.010M15 9H15.010M12 9H12.010',
      spark: 'M12 3L14 10L21 12L14 14L12 21L10 14L3 12L10 10Z',
      browser: 'M5 4H19A2 2 0 0121 6V18A2 2 0 0119 20H5A2 2 0 013 18V6A2 2 0 015 4ZM3 9H21M7 6.500H7.010M10 6.500H10.010',
      cal: 'M6 5H18A3 3 0 0121 8V18A3 3 0 0118 21H6A3 3 0 013 18V8A3 3 0 016 5ZM3 10H21M8 3V7M16 3V7M9 15L11 17L15 13',
      pin: 'M12 21C12 21 5 14.500 5 9.500a7 7 0 0114 0C19 14.500 12 21 12 21zM12 7.500a2 2 0 100 4a2 2 0 000-4z',
      chat: 'M4 5H20V16H11L6 20V16H4Z',
      image: 'M4 5H20V19H4ZM4 15L9 10L14 15L17 12L20 15M15 9H15.010',
      shield: 'M12 3L20 6V12C20 17 16 20 12 21C8 20 4 17 4 12V6ZM9 12L11 14L15 10'
    };
    const D = {
      ar: {
        heroLbl: 'مواقع للأطباء والمراكز الطبية', h1: 'موقع احترافي لعيادتك، والمريض يحجز بسهولة',
        heroSub: 'بنصمّم ونبني مواقع واضحة وسريعة، فيها حجز أونلاين وواتساب وخرائط جوجل. إنت ركّز على مرضاك، واحنا نظبط الباقي.',
        cta1: 'احجز مكالمة مجانية', cta2: 'شوف عيادة تجريبية', micro: 'من غير التزام · بنرد خلال 6 ساعات كحد أقصى',
        mockName: 'د. اسمك', mockBook: 'احجز', mockSpec: 'تخصصك · مدينتك', mockHead: 'رعاية تقدر تحجزها في دقيقة', m1: 'حجز', m2: 'واتساب', m3: 'الموقع',
        phoneTitle: 'احجز زيارتك', phoneWa: 'واتساب',
        s2Lbl: 'بنبني لمين', s2H: 'مواقع على مقاس شغلك',
        aud: [['الأطباء', 'عيادتك الخاصة بموقع يعرّف المرضى بيك وبخدماتك ويسهّل الحجز.', ''], ['المراكز الطبية', 'أقسام وأطباء كتير وحجز لكل دكتور في مكان واحد.', ''], ['أي نشاط تاني', 'بعد الطب هنبني مواقع لأي بيزنس.', 'قريباً']],
        s3Lbl: 'بنعمل إيه', s3H: 'كل اللي عيادتك محتاجاه أونلاين', s3Lead: 'ست خدمات أساسية، وبنضيف ميزات مخصوصة حسب طلبك.', s3Link: 'كل الخدمات',
        svc: [['تصميم وتطوير الموقع', 'موقع بيعبّر عن تخصصك وبيشتغل بسلاسة على كل الشاشات.'], ['حجز أونلاين', 'المريض يطلب ميعاد ويوصله رسالة تأكيد.'], ['جوجل والخرائط', 'نجهّز ظهورك المحلي وملف النشاط على جوجل.'], ['واتساب والاتصال', 'زرار واتساب برسالة جاهزة وزرار اتصال مباشر.'], ['المحتوى والتصوير', 'نساعدك ترتّب المحتوى وننسّق تصوير العيادة.'], ['الدومين والاستضافة والدعم', 'تجهيز الدومين والإيميل والاستضافة، ودعم بعد الإطلاق.']],
        s4Lbl: 'ليه موقع', s4H: 'ليه عيادتك محتاجة موقع؟',
        why: [['المريض بيدوّر قبل ما يتصل', 'كتير من الناس بيبدأوا ببحث على جوجل والخرائط. الموقع بيخليهم يلاقوا بياناتك الصح.'], ['مكان واحد إنت متحكم فيه', 'خدماتك وساعات شغلك وطريقة الحجز في مكان واحد، وإنت اللي بتحدّثه.'], ['تواصل بلمسة واحدة', 'واتساب واتصال واتجاهات من موبايل المريض بضغطة.']],
        s5Lbl: 'التخصصات', s5H: 'موقعك على مقاس تخصصك', s5Lead: 'اختار تخصصك وشوف الصفحات والمميزات المقترحة فوراً.', s5Link: 'جرّب اختيار التخصص',
        specs: ['أسنان', 'جلدية وتجميل', 'أطفال', 'نساء وتوليد', 'عيون', 'عظام وعلاج طبيعي', 'قلب وباطنة', 'أنف وأذن وحنجرة', 'نفسي', 'تغذية', 'معامل وأشعة', 'مراكز طبية'],
        s6Lbl: 'الخطوات', s6H: 'إزاي بنشتغل؟ ٥ خطوات', s6Link: 'التفاصيل كاملة',
        steps: [['مكالمة مجانية', 'نسمع احتياجك ونفهم تخصصك.'], ['عرض وخطة', 'نبعتلك الباقة والسعر والمدة.'], ['جمع المحتوى', 'نجمع صورك ومعلوماتك وخدماتك.'], ['مراجعة التصميم', 'تشوف التصميم وتبدي ملاحظاتك.'], ['الإطلاق والدعم', 'ننشر الموقع ونفضل جنبك.']],
        s7Lbl: 'عيادة تجريبية', s7H: 'شوف بنفسك', s7Lead: 'عيادات خيالية للتوضيح فقط — مش عملاء حقيقيين.', s7Link: 'كل النماذج',
        demos: [['عيادة أسنان', 'نموذج لعيادة أسنان: علاجات، حجز، وزرار طوارئ.', 'dentist-demo.example'], ['عيادة أطفال', 'نموذج لعيادة أطفال: مواعيد، جدول تطعيمات، ومعلومات للأهل.', 'pediatric-demo.example']],
        s8Lbl: 'الباقات', s8H: 'باقة تناسب حجم شغلك', s8Link: 'قارن الباقات', s8Btn: 'التفاصيل',
        packs: [['الباقة الأساسية', 'موقع طبي متكامل: ملف الدكتور، حجز أونلاين، واتساب، وعربي/إنجليزي.', 'ابتداءً من 15,000 ج.م'], ['حلول طبية مخصصة', 'حل مصمم حسب تخصصك وطريقة شغلك.', 'ابتداءً من 25,000 ج.م'], ['المراكز الطبية والمؤسسات', 'أطباء وأقسام وفروع متعددة، وحجز لكل دكتور.', 'ابتداءً من 45,000 ج.م']],
        s8Custom: 'محتاج حاجة مختلفة؟ فيه باقة مخصصة حسب طلبك.',
        s9Lbl: 'أسئلة', s9H: 'أسئلة بتتسأل كتير', s9Link: 'كل الأسئلة',
        faq: [['المواقع بتتكلف كام؟', 'السعر بيعتمد على الباقة والمميزات. شوف الباقات أو احجز مكالمة وهنحدد لك سعر واضح.'], ['الموقع بياخد وقت قد إيه؟', 'بيختلف حسب الباقة وكمية المحتوى وتعقيد المميزات. بنأكد لك المدة المتوقعة قبل ما نبدأ.'], ['هتضمنوا ظهوري الأول على جوجل؟', 'لأ. مفيش حد يقدر يضمن ترتيب معين على جوجل. بنجهّز موقعك وملفك المحلي بأفضل الممارسات.'], ['أقدر أعدّل على الموقع بنفسي؟', 'بنحدد ده معاك حسب الباقة: إما تعدّل بنفسك أو نعدّل لك ضمن الدعم.']],
        ctaH: 'جاهز نبدأ موقع عيادتك؟', ctaSub: 'احجز مكالمة مجانية واحكيلنا عن تخصصك. من غير التزام.', ctaWa: 'كلمنا على واتساب'
      },
      en: {
        heroLbl: 'Websites for doctors and medical centers', h1: 'A professional website for your clinic, where patients book with ease',
        heroSub: 'We design and build clear, fast websites with online booking, WhatsApp and Google Maps. You focus on your patients; we handle the rest.',
        cta1: 'Book a free call', cta2: 'See a demo clinic', micro: 'No commitment · We reply within 6 hours at most',
        mockName: 'Dr. Your Name', mockBook: 'Book', mockSpec: 'YOUR SPECIALTY', mockHead: 'Care you can book in a minute', m1: 'Booking', m2: 'WhatsApp', m3: 'Location',
        phoneTitle: 'Book your visit', phoneWa: 'WhatsApp',
        s2Lbl: 'Who we build for', s2H: 'Websites made around your work',
        aud: [['Doctors', 'Your private practice, with a site that introduces you and makes booking easy.', ''], ['Medical centers', 'Many doctors and departments, with booking per doctor in one place.', ''], ['Other businesses', 'After healthcare, we will build for any business.', 'Soon']],
        s3Lbl: 'What we do', s3H: 'Everything your clinic needs online', s3Lead: 'Six core services, plus custom features built from your request.', s3Link: 'All services',
        svc: [['Website design & development', 'A site that reflects your specialty and works smoothly on every screen.'], ['Online booking', 'Patients request a slot and get a confirmation message.'], ['Google & Maps', 'We set up your local presence and Google Business Profile.'], ['WhatsApp & calls', 'A WhatsApp button with a prefilled message, plus click-to-call.'], ['Content & photos', 'We help structure your content and coordinate clinic photography.'], ['Domain, hosting & support', 'Domain, email and hosting setup, plus support after launch.']],
        s4Lbl: 'Why a website', s4H: 'Why does your clinic need a website?',
        why: [['Patients search before they call', 'Many people start with Google and Maps. A website makes sure they find your correct details.'], ['One place you control', 'Your services, working hours and booking in one place, updated by you.'], ['One tap to reach you', 'WhatsApp, call and directions from the patient’s phone in one tap.']],
        s5Lbl: 'Specialties', s5H: 'Built around your specialty', s5Lead: 'Pick your specialty and instantly see the recommended pages and features.', s5Link: 'Try the specialty selector',
        specs: ['Dentistry', 'Dermatology & cosmetic', 'Pediatrics', 'Obstetrics & gynecology', 'Ophthalmology', 'Orthopedics & physio', 'Cardiology & internal', 'ENT', 'Psychiatry & psychology', 'Nutrition', 'Labs & radiology', 'Medical centers'],
        s6Lbl: 'Process', s6H: 'How we work in 5 steps', s6Link: 'Full details',
        steps: [['Free call', 'We listen and learn your specialty.'], ['Proposal', 'We send the package, price and timeline.'], ['Content', 'We collect your photos, bio and services.'], ['Design review', 'You see the design and give feedback.'], ['Launch & support', 'We publish and stay by your side.']],
        s7Lbl: 'Demo', s7H: 'See it yourself', s7Lead: 'Fictional clinics for illustration only — not real clients.', s7Link: 'All demos',
        demos: [['Dental clinic', 'A dental clinic sample: treatments, booking and an emergency button.', 'dentist-demo.example'], ['Pediatric clinic', 'A pediatric clinic sample: appointments, vaccination schedule and parent info.', 'pediatric-demo.example']],
        s8Lbl: 'Packages', s8H: 'A package for the size of your practice', s8Link: 'Compare packages', s8Btn: 'See details',
        packs: [['Essential Medical Website', 'A complete site: doctor profile, online booking, WhatsApp, Arabic & English.', 'From 15,000 EGP'], ['Custom Medical Solutions', 'A solution built around your specialty and workflow.', 'From 25,000 EGP'], ['Medical Center & Enterprise', 'Multiple doctors, departments and branches, with booking per doctor.', 'From 45,000 EGP']],
        s8Custom: 'Need something different? There is a custom package built from your request.',
        s9Lbl: 'FAQ', s9H: 'Frequently asked questions', s9Link: 'All questions',
        faq: [['How much does a website cost?', 'It depends on the package and features. See the packages, or book a call and we will give you a clear price.'], ['How long does it take?', 'It depends on the package, the content you provide and the complexity of the features. We confirm the expected timeline before we start.'], ['Will you guarantee I rank first on Google?', 'No. Nobody can guarantee a specific Google position. We set up your site and local profile using best practices.'], ['Can I edit the site myself?', 'We agree this with you per package: either you edit it yourself or we make changes within support.']],
        ctaH: 'Ready to start your clinic website?', ctaSub: 'Book a free call and tell us about your specialty. No commitment.', ctaWa: 'Chat on WhatsApp'
      }
    };
    const t = D[lang];
    const ai = ['user', 'building', 'spark'];
    const si = ['browser', 'cal', 'pin', 'chat', 'image', 'shield'];
    const wi = ['01', '02', '03'];
    return {
      lang, t, dir: lang === 'ar' ? 'rtl' : 'ltr',
      toggle: () => this.setState({ lang: lang === 'ar' ? 'en' : 'ar' }),
      arrowFlip: lang === 'ar' ? 'translate(1296 0) scale(-1 1)' : '',
      audiences: t.aud.map((a, i) => ({ title: a[0], body: a[1], tag: a[2] || (i === 0 ? '' : ''), d: I[ai[i]] })).map((a, i) => ({ ...a, tag: t.aud[i][2] || (lang === 'ar' ? ['للأطباء', 'للمراكز'][i] : ['Doctors', 'Centers'][i]) })),
      services: t.svc.map((x, i) => ({ title: x[0], body: x[1], d: I[si[i]] })),
      why: t.why.map((x, i) => ({ n: wi[i], title: x[0], body: x[1] })),
      specs: t.specs.map(label => ({ label })),
      steps: t.steps.map((x, i) => ({ n: String(i + 1), title: x[0], body: x[1] })),
      demos: t.demos.map(x => ({ title: x[0], body: x[1], url: x[2] })),
      packs: t.packs.map((x, i) => ({ title: x[0], body: x[1], price: x[2], border: i === 1 ? '#06B6D4' : '#E1E6EF' })),
      faq: t.faq.map((x, i) => ({ q: x[0], a: x[1], open: open === i, toggle: () => this.setState({ open: open === i ? -1 : i }) }))
    };
  }

  tpl(V: any) {
    return (
      <>
        <PageStyle id="Main" css={css} />
        <div className="pg" dir={V.dir}>
          <Nav lang={V.lang} current="home" onToggle={V.toggle} />
          <section className="navy" style={{ "padding": "88px 0 96px", "backgroundImage": "radial-gradient(circle, rgba(255,255,255,0.07) 2.5px, transparent 3px)", "backgroundSize": "56px 56px" }}>
            <div className="wrap stack" style={{ "display": "grid", "gridTemplateColumns": "minmax(0,1.05fr) minmax(0,0.95fr)", "gap": "56px", "alignItems": "center" }}>
              <div>
                <span className="lbl">
                  {V.t.heroLbl}
                </span>
                <h1 style={{ "margin": "0 0 22px", "fontSize": "58px", "lineHeight": "1.2", "fontWeight": "700" }}>
                  {V.t.h1}
                </h1>
                <p className="lead" style={{ "marginBottom": "34px" }}>
                  {V.t.heroSub}
                </p>
                <div style={{ "display": "flex", "gap": "14px", "flexWrap": "wrap" }}>
                  <button type="button" className="btn bc" onClick={openBookCall}>
                    {V.t.cta1}
                  </button>
                  <A className="btn bw" href="https://momen-dentist-demo.vercel.app/" target="_blank" rel="noopener noreferrer">
                    {V.t.cta2}
                  </A>
                </div>
                <p style={{ "margin": "22px 0 0", "color": "#C9D2E3", "fontSize": "16px" }}>
                  {V.t.micro}
                </p>
              </div>
              <div className="hmock" style={{ "position": "relative", "height": "500px" }}>
                <div style={{ "position": "absolute", "top": "0", "insetInlineStart": "0", "width": "540px", "background": "#fff", "borderRadius": "22px", "boxShadow": "0 40px 80px rgba(0,0,0,0.45)", "overflow": "hidden", "color": "#16213E" }}>
                  <div style={{ "height": "48px", "background": "#E9EDF4", "display": "flex", "alignItems": "center", "gap": "8px", "padding": "0 18px" }}>
                    <span style={{ "width": "12px", "height": "12px", "borderRadius": "50%", "background": "#C3CBDA" }}></span>
                    <span style={{ "width": "12px", "height": "12px", "borderRadius": "50%", "background": "#C3CBDA" }}></span>
                    <span style={{ "width": "12px", "height": "12px", "borderRadius": "50%", "background": "#C3CBDA" }}></span>
                    <span dir="ltr" style={{ "marginInlineStart": "12px", "flex": "1", "height": "28px", "borderRadius": "14px", "background": "#fff", "font": "600 13px/28px 'Space Grotesk',sans-serif", "color": "#4A5168", "padding": "0 14px" }}>
                      yourclinic.com
                    </span>
                    <span style={{ "font": "700 12px/1 'Space Grotesk',sans-serif", "letterSpacing": ".1em", "color": "#0E7490", "background": "#E6F7FB", "padding": "6px 9px", "borderRadius": "6px" }}>
                      DEMO
                    </span>
                  </div>
                  <div style={{ "padding": "22px 26px 26px", "display": "flex", "flexDirection": "column", "gap": "18px" }}>
                    <div style={{ "display": "flex", "alignItems": "center", "justifyContent": "space-between" }}>
                      <span style={{ "display": "flex", "alignItems": "center", "gap": "8px" }}>
                        <svg viewBox="0 0 90 84" width="30" height="28" aria-hidden="true">
                          <path d="M10 76V32L36 58L62 32" fill="none" stroke="#16213E" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"></path>
                          <path d="M62 76V10M47 25L62 10L77 25" fill="none" stroke="#06B6D4" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                        <b style={{ "fontSize": "17px" }}>
                          {V.t.mockName}
                        </b>
                      </span>
                      <span style={{ "background": "#06B6D4", "color": "#16213E", "fontWeight": "700", "fontSize": "14px", "padding": "9px 16px", "borderRadius": "10px" }}>
                        {V.t.mockBook}
                      </span>
                    </div>
                    <div style={{ "display": "flex", "gap": "20px", "alignItems": "stretch" }}>
                      <div style={{ "flex": "1", "display": "flex", "flexDirection": "column", "gap": "12px", "justifyContent": "center" }}>
                        <span className="tag" style={{ "alignSelf": "flex-start" }}>
                          {V.t.mockSpec}
                        </span>
                        <div style={{ "fontSize": "30px", "lineHeight": "1.2", "fontWeight": "700" }}>
                          {V.t.mockHead}
                        </div>
                        <span style={{ "height": "9px", "width": "90%", "borderRadius": "5px", "background": "#E1E6EF" }}></span>
                        <span style={{ "height": "9px", "width": "62%", "borderRadius": "5px", "background": "#E1E6EF" }}></span>
                      </div>
                      <div style={{ "width": "170px", "height": "170px", "borderRadius": "22px", "background": "#E6F7FB", "flex": "none", "display": "flex", "alignItems": "flex-end", "justifyContent": "center", "overflow": "hidden" }}>
                        <svg viewBox="0 0 170 170" width="170" height="170" aria-hidden="true">
                          <path d="M18 170C18 126 52 108 85 108S152 126 152 170Z" fill="#fff" stroke="#16213E" strokeWidth="5"></path>
                          <circle cx="85" cy="68" r="30" fill="#16213E"></circle>
                          <path d="M62 112C62 138 72 146 85 146S108 138 108 112" fill="none" stroke="#06B6D4" strokeWidth="5" strokeLinecap="round"></path>
                        </svg>
                      </div>
                    </div>
                    <div style={{ "display": "flex", "gap": "10px" }}>
                      <span style={{ "flex": "1", "height": "54px", "borderRadius": "14px", "background": "#F3F6FA", "display": "flex", "alignItems": "center", "gap": "8px", "padding": "0 12px", "fontSize": "14px", "fontWeight": "700" }}>
                        <span className="ic" style={{ "width": "32px", "height": "32px", "borderRadius": "10px" }}>
                          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                            <path d="M6 5H18A3 3 0 0121 8V18A3 3 0 0118 21H6A3 3 0 013 18V8A3 3 0 016 5ZM3 10H21M8 3V7M16 3V7" fill="none" stroke="#0E7490" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </span>
                        {V.t.m1}
                      </span>
                      <span style={{ "flex": "1", "height": "54px", "borderRadius": "14px", "background": "#F3F6FA", "display": "flex", "alignItems": "center", "gap": "8px", "padding": "0 12px", "fontSize": "14px", "fontWeight": "700" }}>
                        <span className="ic" style={{ "width": "32px", "height": "32px", "borderRadius": "10px" }}>
                          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                            <path d="M4 5H20V16H11L6 20V16H4Z" fill="none" stroke="#0E7490" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </span>
                        {V.t.m2}
                      </span>
                      <span style={{ "flex": "1", "height": "54px", "borderRadius": "14px", "background": "#F3F6FA", "display": "flex", "alignItems": "center", "gap": "8px", "padding": "0 12px", "fontSize": "14px", "fontWeight": "700" }}>
                        <span className="ic" style={{ "width": "32px", "height": "32px", "borderRadius": "10px" }}>
                          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                            <path d="M12 21C12 21 5 14.500 5 9.500a7 7 0 0114 0C19 14.500 12 21 12 21z" fill="none" stroke="#0E7490" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </span>
                        {V.t.m3}
                      </span>
                    </div>
                  </div>
                </div>
                <div style={{ "position": "absolute", "bottom": "0", "insetInlineEnd": "0", "width": "200px", "height": "370px", "background": "#fff", "border": "8px solid #0B1226", "borderRadius": "38px", "boxShadow": "0 30px 60px rgba(0,0,0,0.55)", "overflow": "hidden", "color": "#16213E" }}>
                  <div style={{ "margin": "10px auto 0", "width": "60px", "height": "8px", "borderRadius": "4px", "background": "#0B1226" }}></div>
                  <div style={{ "padding": "16px 14px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                    <div style={{ "height": "104px", "borderRadius": "16px", "background": "#E6F7FB", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                      <svg viewBox="0 0 90 84" width="50" height="47" aria-hidden="true">
                        <path d="M10 76V32L36 58L62 32" fill="none" stroke="#16213E" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"></path>
                        <path d="M62 76V10M47 25L62 10L77 25" fill="none" stroke="#06B6D4" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"></path>
                      </svg>
                    </div>
                    <b style={{ "fontSize": "18px", "lineHeight": "1.3" }}>
                      {V.t.phoneTitle}
                    </b>
                    <span style={{ "height": "8px", "width": "90%", "borderRadius": "4px", "background": "#E1E6EF" }}></span>
                    <span style={{ "height": "8px", "width": "60%", "borderRadius": "4px", "background": "#E1E6EF" }}></span>
                    <span style={{ "background": "#06B6D4", "color": "#16213E", "textAlign": "center", "fontWeight": "700", "fontSize": "15px", "padding": "13px 0", "borderRadius": "12px" }}>
                      {V.t.mockBook}
                    </span>
                    <span style={{ "border": "2px solid #16213E", "textAlign": "center", "fontWeight": "700", "fontSize": "15px", "padding": "11px 0", "borderRadius": "12px" }}>
                      {V.t.phoneWa}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="sec">
            <div className="wrap">
              <span className="lbl">
                {V.t.s2Lbl}
              </span>
              <h2 className="h2">
                {V.t.s2H}
              </h2>
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "24px", "marginTop": "40px" }}>
                {(V.audiences || []).map((a: any, __i0: number) => (
                  <Fragment key={__i0}>
                    <div className="card" style={{ "display": "flex", "flexDirection": "column", "gap": "16px" }}>
                      <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "flex-start" }}>
                        <span className="ic">
                          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                            <path d={a.d} fill="none" stroke="#0E7490" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                          </svg>
                        </span>
                        <span className="tag">
                          {a.tag}
                        </span>
                      </div>
                      <h3 style={{ "margin": "0", "fontSize": "26px", "lineHeight": "1.3" }}>
                        {a.title}
                      </h3>
                      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "17px" }}>
                        {a.body}
                      </p>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </section>
          <section className="sec soft">
            <div className="wrap">
              <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px", "flexWrap": "wrap" }}>
                <div>
                  <span className="lbl">
                    {V.t.s3Lbl}
                  </span>
                  <h2 className="h2" style={{ "margin": "0" }}>
                    {V.t.s3H}
                  </h2>
                  <p className="lead" style={{ "marginTop": "12px" }}>
                    {V.t.s3Lead}
                  </p>
                </div>
                <A className="btn bo" href="Services.dc.html">
                  {V.t.s3Link}
                </A>
              </div>
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "24px", "marginTop": "44px" }}>
                {(V.services || []).map((s: any, __i0: number) => (
                  <Fragment key={__i0}>
                    <div className="card" style={{ "display": "flex", "flexDirection": "column", "gap": "14px", "minHeight": "230px" }}>
                      <span className="ic">
                        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                          <path d={s.d} fill="none" stroke="#0E7490" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </span>
                      <h3 style={{ "margin": "0", "fontSize": "22px", "lineHeight": "1.3" }}>
                        {s.title}
                      </h3>
                      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "16px" }}>
                        {s.body}
                      </p>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </section>
          <section className="sec navy">
            <div className="wrap">
              <span className="lbl">
                {V.t.s4Lbl}
              </span>
              <h2 className="h2" style={{ "maxWidth": "820px" }}>
                {V.t.s4H}
              </h2>
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "24px", "marginTop": "44px" }}>
                {(V.why || []).map((w: any, __i0: number) => (
                  <Fragment key={__i0}>
                    <div style={{ "background": "#1F2D52", "border": "2px solid #2D3D6B", "borderRadius": "22px", "padding": "32px", "display": "flex", "flexDirection": "column", "gap": "14px" }}>
                      <span style={{ "fontSize": "44px", "fontWeight": "700", "color": "#06B6D4", "lineHeight": "1" }}>
                        {w.n}
                      </span>
                      <h3 style={{ "margin": "0", "fontSize": "26px", "lineHeight": "1.3" }}>
                        {w.title}
                      </h3>
                      <p style={{ "margin": "0", "color": "#C9D2E3", "fontSize": "17px" }}>
                        {w.body}
                      </p>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </section>
          <section className="sec">
            <div className="wrap">
              <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px", "flexWrap": "wrap" }}>
                <div>
                  <span className="lbl">
                    {V.t.s5Lbl}
                  </span>
                  <h2 className="h2" style={{ "margin": "0" }}>
                    {V.t.s5H}
                  </h2>
                  <p className="lead" style={{ "marginTop": "12px" }}>
                    {V.t.s5Lead}
                  </p>
                </div>
                <A className="btn bn" href="Specialties.dc.html">
                  {V.t.s5Link}
                </A>
              </div>
              <div style={{ "display": "flex", "flexWrap": "wrap", "gap": "12px", "marginTop": "40px" }}>
                {(V.specs || []).map((p: any, __i0: number) => (
                  <Fragment key={__i0}>
                    <A className="chip" href="Specialties.dc.html">
                      {p.label}
                    </A>
                  </Fragment>
                ))}
              </div>
            </div>
          </section>
          <section className="sec soft">
            <div className="wrap">
              <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px", "flexWrap": "wrap" }}>
                <div>
                  <span className="lbl">
                    {V.t.s6Lbl}
                  </span>
                  <h2 className="h2" style={{ "margin": "0" }}>
                    {V.t.s6H}
                  </h2>
                </div>
                <A className="btn bo" href="HowWeWork.dc.html">
                  {V.t.s6Link}
                </A>
              </div>
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(5,minmax(0,1fr))", "gap": "18px", "marginTop": "44px" }}>
                {(V.steps || []).map((s: any, __i0: number) => (
                  <Fragment key={__i0}>
                    <div className="card" style={{ "padding": "24px", "display": "flex", "flexDirection": "column", "gap": "12px" }}>
                      <span style={{ "width": "44px", "height": "44px", "borderRadius": "50%", "background": "#16213E", "color": "#06B6D4", "fontWeight": "700", "fontSize": "18px", "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                        {s.n}
                      </span>
                      <h3 style={{ "margin": "0", "fontSize": "20px", "lineHeight": "1.3" }}>
                        {s.title}
                      </h3>
                      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "15px" }}>
                        {s.body}
                      </p>
                    </div>
                  </Fragment>
                ))}
              </div>
              <svg viewBox="0 0 1296 40" width="100%" height="40" aria-hidden="true" preserveAspectRatio="none" style={{ "marginTop": "28px", "display": "block" }}>
                <path d="M0 20H1250M1230 6L1250 20L1230 34" fill="none" stroke="#06B6D4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" transform={V.arrowFlip}></path>
              </svg>
            </div>
          </section>
          <section className="sec navy">
            <div className="wrap">
              <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px", "flexWrap": "wrap" }}>
                <div>
                  <span className="lbl">
                    {V.t.s7Lbl}
                  </span>
                  <h2 className="h2" style={{ "margin": "0" }}>
                    {V.t.s7H}
                  </h2>
                  <p className="lead" style={{ "marginTop": "12px" }}>
                    {V.t.s7Lead}
                  </p>
                </div>
                <A className="btn bw" href="Demo.dc.html">
                  {V.t.s7Link}
                </A>
              </div>
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(2,minmax(0,1fr))", "gap": "28px", "marginTop": "44px" }}>
                {(V.demos || []).map((d: any, __i0: number) => (
                  <Fragment key={__i0}>
                    <A href="Demo.dc.html" style={{ "textDecoration": "none", "color": "#16213E", "background": "#fff", "borderRadius": "24px", "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "18px" }}>
                      <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "center" }}>
                        <span className="tag">
                          DEMO
                        </span>
                        <span dir="ltr" style={{ "fontSize": "14px", "color": "#4A5168", "fontWeight": "700" }}>
                          {d.url}
                        </span>
                      </div>
                      {" "}
                      <div style={{ "height": "200px", "borderRadius": "16px", "background": "#E6F7FB", "display": "flex", "alignItems": "center", "justifyContent": "center", "gap": "24px" }}>
                        <div style={{ "width": "230px", "height": "150px", "borderRadius": "12px", "background": "#fff", "border": "2px solid #16213E", "padding": "14px", "display": "flex", "flexDirection": "column", "gap": "10px" }}>
                          <span style={{ "height": "10px", "width": "50%", "borderRadius": "5px", "background": "#16213E" }}></span>
                          <span style={{ "height": "8px", "width": "90%", "borderRadius": "4px", "background": "#E1E6EF" }}></span>
                          <span style={{ "height": "8px", "width": "65%", "borderRadius": "4px", "background": "#E1E6EF" }}></span>
                          <span style={{ "marginTop": "auto", "height": "26px", "width": "90px", "borderRadius": "8px", "background": "#06B6D4" }}></span>
                        </div>
                        <div style={{ "width": "84px", "height": "160px", "borderRadius": "18px", "background": "#fff", "border": "3px solid #16213E", "padding": "10px", "display": "flex", "flexDirection": "column", "gap": "8px" }}>
                          <span style={{ "height": "48px", "borderRadius": "8px", "background": "#BFEFF8" }}></span>
                          <span style={{ "height": "7px", "width": "80%", "borderRadius": "4px", "background": "#E1E6EF" }}></span>
                          <span style={{ "marginTop": "auto", "height": "20px", "borderRadius": "7px", "background": "#06B6D4" }}></span>
                        </div>
                      </div>
                      {" "}
                      <h3 style={{ "margin": "0", "fontSize": "24px" }}>
                        {d.title}
                      </h3>
                      {" "}
                      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "16px" }}>
                        {d.body}
                      </p>
                    </A>
                  </Fragment>
                ))}
              </div>
            </div>
          </section>
          <section className="sec">
            <div className="wrap">
              <div style={{ "display": "flex", "justifyContent": "space-between", "alignItems": "flex-end", "gap": "24px", "flexWrap": "wrap" }}>
                <div>
                  <span className="lbl">
                    {V.t.s8Lbl}
                  </span>
                  <h2 className="h2" style={{ "margin": "0" }}>
                    {V.t.s8H}
                  </h2>
                </div>
                <A className="btn bo" href="Packages.dc.html">
                  {V.t.s8Link}
                </A>
              </div>
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "24px", "marginTop": "44px" }}>
                {(V.packs || []).map((p: any, __i0: number) => (
                  <Fragment key={__i0}>
                    <div className="card" style={st(`display:flex;flex-direction:column;gap:14px;border-color:${p.border}`)}>
                      <h3 style={{ "margin": "0", "fontSize": "26px" }}>
                        {p.title}
                      </h3>
                      <p style={{ "margin": "0", "color": "#4A5168", "fontSize": "16px", "minHeight": "52px" }}>
                        {p.body}
                      </p>
                      <div style={{ "fontSize": "26px", "fontWeight": "700" }}>
                        {p.price}
                      </div>
                      <A className="btn bn" href="Packages.dc.html" style={{ "marginTop": "6px" }}>
                        {V.t.s8Btn}
                      </A>
                    </div>
                  </Fragment>
                ))}
              </div>
              <p style={{ "margin": "24px 0 0", "color": "#4A5168", "fontSize": "17px" }}>
                {V.t.s8Custom}
              </p>
            </div>
          </section>
          <section className="sec soft">
            <div className="wrap" style={{ "maxWidth": "960px" }}>
              <span className="lbl">
                {V.t.s9Lbl}
              </span>
              <h2 className="h2">
                {V.t.s9H}
              </h2>
              <div style={{ "display": "flex", "flexDirection": "column", "gap": "14px", "marginTop": "36px" }}>
                {(V.faq || []).map((q: any, __i0: number) => (
                  <Fragment key={__i0}>
                    <div style={{ "background": "#fff", "border": "1.5px solid #E1E6EF", "borderRadius": "18px", "overflow": "hidden" }}>
                      <button onClick={q.toggle} aria-expanded={q.open} style={{ "width": "100%", "minHeight": "64px", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px", "padding": "14px 24px", "background": "#fff", "border": "0", "cursor": "pointer", "font": "700 19px/1.4 'Space Grotesk','Cairo',sans-serif", "color": "#16213E", "textAlign": "start" }}>
                        <span>
                          {q.q}
                        </span>
                        {" "}
                        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" style={{ "flex": "none" }}>
                          <path d="M12 5V19M5 12H19" fill="none" stroke="#0E7490" strokeWidth="2.4" strokeLinecap="round"></path>
                        </svg>
                      </button>
                      {(q.open) ? (
                        <>
                          <div style={{ "padding": "0 24px 22px", "color": "#4A5168", "fontSize": "17px" }}>
                            {q.a}
                          </div>
                        </>
                      ) : null}
                    </div>
                  </Fragment>
                ))}
              </div>
              <A className="btn bo" href="FAQ.dc.html" style={{ "marginTop": "28px" }}>
                {V.t.s9Link}
              </A>
            </div>
          </section>
          <section className="navy" style={{ "padding": "96px 0", "backgroundImage": "radial-gradient(circle, rgba(255,255,255,0.07) 2.5px, transparent 3px)", "backgroundSize": "56px 56px" }}>
            <div className="wrap" style={{ "textAlign": "center", "display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "20px" }}>
              <h2 className="h2" style={{ "margin": "0", "maxWidth": "820px" }}>
                {V.t.ctaH}
              </h2>
              <p className="lead" style={{ "textAlign": "center" }}>
                {V.t.ctaSub}
              </p>
              <div style={{ "display": "flex", "gap": "14px", "flexWrap": "wrap", "justifyContent": "center", "marginTop": "10px" }}>
                <button type="button" className="btn bc" onClick={openBookCall}>
                  {V.t.cta1}
                </button>
                <A className="btn bw" href={waLink(V.lang)}>
                  {V.t.ctaWa}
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