import { useState } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { PageStyle, getStoredLang, storeLang } from '../lib/dc';
import { openBookCall, waLink } from '../lib/bookCall';
import css from '../styles/Info.css?inline';

type QA = [string, string];
type Cat = { title: string; items: QA[] };

const D: Record<'ar' | 'en', { lbl: string; h1: string; lead: string; ctaH: string; ctaSub: string; book: string; wa: string; cats: Cat[] }> = {
  ar: {
    lbl: 'الأسئلة الشائعة', h1: 'إجابات واضحة قبل ما تبدأ', lead: 'جمعنا أكتر الأسئلة اللي بتتسأل علينا. لو سؤالك مش هنا، كلمنا ونرد خلال 6 ساعات كحد أقصى.',
    ctaH: 'لسه عندك سؤال؟', ctaSub: 'المكالمة الأولى مجانية ومن غير التزام.', book: 'احجز مكالمة مجانية', wa: 'كلمنا على واتساب',
    cats: [
      { title: 'عنّا', items: [
        ['مين هي Momentra؟', 'فريق صغير في مصر بيجمع تطوير البرمجيات وتحليل الأعمال مع تقنية المعلومات والتسويق. بنبني مواقع واضحة وسريعة، وبدأنا بالأطباء والمراكز الطبية.'],
        ['هل المكالمة الأولى فعلاً مجانية؟', 'أيوه. المكالمة الأولى مجانية ومن غير أي التزام، بنسمع احتياجك وبننصحك بصراحة.'],
        ['بترد بسرعة قد إيه؟', 'بنرد خلال 6 ساعات كحد أقصى، غالباً على واتساب.'],
        ['بتشتغلوا مع أي تخصص؟', 'بنبدأ بالأطباء والمراكز الطبية. لو تخصصك مش في القايمة، كلمنا وبنبني حسب طلبك.'],
      ] },
      { title: 'الباقات والأسعار', items: [
        ['الموقع بيتكلف كام؟', 'الباقة الأساسية تبدأ من 15,000 ج.م، والحلول المخصصة من 25,000 ج.م، والمراكز الطبية والمؤسسات من 45,000 ج.م. السعر النهائي بنكتبه لك بعد المكالمة.'],
        ['إيه اللي في الباقة الأساسية؟', 'ملف الدكتور، الخدمات الطبية، حجز المواعيد أونلاين وإدارتها، معرض صور، بيانات التواصل، واتساب، خريطة جوجل، عربي وإنجليزي، مناسب للموبايل، تجهيز للظهور في بحث جوجل، وإطلاق الموقع.'],
        ['إيه تكاليف الاستضافة والدومين؟', 'بتتغطى من خلال الخطة السنوية المتفق عليها. وأي متطلبات خاصة بنناقشها قبل التنفيذ.'],
        ['في عربون؟', 'العرض المكتوب بيحدد العربون وجدول الدفع قبل ما نبدأ.'],
      ] },
      { title: 'طريقة الشغل', items: [
        ['المشروع بياخد وقت قد إيه؟', 'بيعتمد على الباقة والمحتوى وتعقيد المشروع، وبنأكد لك المدة بشكل مكتوب قبل ما نبدأ.'],
        ['محتاجين منك إيه؟', 'صور، نبذة عنك، قايمة الخدمات، مواعيد العمل وبيانات التواصل. وبنساعدك في الصياغة والتصوير.'],
        ['فيه كام جولة تعديل؟', 'جولات التعديل المشمولة بتتحدد في العرض المكتوب. أي تعديل زيادة بنتفق عليه قبل ما نبدأ فيه.'],
        ['المرضى يقدروا يحجزوا مباشرة؟', 'أيوه. الباقة الأساسية فيها تقويم مواعيد بيعرض الأوقات المتاحة.'],
      ] },
      { title: 'بعد الإطلاق', items: [
        ['أقدر أحدّث الموقع بعد الإطلاق؟', 'حسب الباقة، تقدر تدير المحتوى بنفسك أو تطلب التحديثات من خلال خطط الدعم.'],
        ['مين بيملك الدومين والمحتوى؟', 'إنت. الدومين والمحتوى ملكك، وبنسلّمك الحسابات والملفات المتعلقة بموقعك.'],
        ['هتضمنوا لي المركز الأول في جوجل؟', 'لأ، ومحدش يقدر يضمن ده. بنجهّز الموقع عشان يتلاقى بسهولة (عناوين وأوصاف وهيكل واضح)، لكن مش بنوعد بترتيب ولا بعدد مرضى.'],
        ['بتكتبوا المحتوى الطبي؟', 'مش بنقدّم ادعاءات ولا نصايح طبية. المحتوى الطبي بيجي منك كطبيب، ونساعدك بس في الصياغة والعرض.'],
        ['فيه دعم بعد الإطلاق؟', 'أيوه، من خلال خطط الصيانة السنوية اللي تقدر تختار منها.'],
      ] },
    ],
  },
  en: {
    lbl: 'FAQ', h1: 'Clear answers before you start', lead: 'The questions we hear most. If yours is not here, message us and we reply within 6 hours at most.',
    ctaH: 'Still have a question?', ctaSub: 'Your first call is free, with no commitment.', book: 'Book a free call', wa: 'Chat on WhatsApp',
    cats: [
      { title: 'About us', items: [
        ['Who is Momentra?', 'A small team in Egypt that brings together software development and business analysis with IT and marketing. We build clear, fast websites, starting with doctors and medical centers.'],
        ['Is the first call really free?', 'Yes. The first call is free with no commitment. We listen to what you need and give honest advice.'],
        ['How fast do you reply?', 'Within 6 hours at most, usually on WhatsApp.'],
        ['Do you work with any specialty?', 'We start with doctors and medical centers. If your specialty is not listed, talk to us and we build around your request.'],
      ] },
      { title: 'Packages and pricing', items: [
        ['How much does a website cost?', 'The Essential package starts from 15,000 EGP, Custom Medical Solutions from 25,000 EGP, and Medical Center & Enterprise from 45,000 EGP. We confirm the final price in writing after the call.'],
        ['What is in the Essential package?', 'Doctor profile, medical services, online appointment booking and management, photo gallery, contact details, WhatsApp, Google Maps, Arabic and English, mobile-friendly design, Google-ready setup, and launch.'],
        ['What about hosting and domain costs?', 'They are covered through the agreed annual plan. Any special requirements are discussed before implementation.'],
        ['Is there a deposit?', 'The written proposal states the deposit and payment schedule before we start.'],
      ] },
      { title: 'How we work', items: [
        ['How long does a project take?', 'It depends on the package, the content and the complexity. We confirm the timeline in writing before we start.'],
        ['What do you need from me?', 'Photos, a short bio, your services list, working hours and contact details. We help with wording and photography.'],
        ['How many revision rounds are there?', 'The included revision rounds are set in the written proposal. Anything extra is agreed before we start it.'],
        ['Can patients book directly?', 'Yes. The Essential package includes an appointment calendar that shows available slots.'],
      ] },
      { title: 'After launch', items: [
        ['Can I update the website after launch?', 'Depending on your package, you can manage content yourself or request updates through the support plans.'],
        ['Who owns the domain and the content?', 'You do. The domain and content are yours, and we hand over the accounts and files related to your site.'],
        ['Will you guarantee me the first place on Google?', 'No, and nobody honestly can. We prepare the site to be found easily (titles, descriptions and a clear structure), but we do not promise a ranking or a number of patients.'],
        ['Do you write the medical content?', 'We do not make medical claims or give medical advice. Medical content comes from you as the doctor, and we only help with wording and presentation.'],
        ['Is there support after launch?', 'Yes, through the annual care plans you can choose from.'],
      ] },
    ],
  },
};

export default function FAQ() {
  const [lang, setLang] = useState<'ar' | 'en'>(getStoredLang() || 'ar');
  const [open, setOpen] = useState('0-0');
  const ar = lang === 'ar';
  const d = D[lang];
  const toggle = () => { const n = ar ? 'en' : 'ar'; storeLang(n); setLang(n); };
  document.title = ar ? 'الأسئلة الشائعة' : 'FAQ';
  return (
    <div className="in" dir={ar ? 'rtl' : 'ltr'}>
      <PageStyle id="Info" css={css} />
      <Nav lang={lang} current="" onToggle={toggle} />
      <section className="in-soft" style={{ padding: '88px 0 72px' }}>
        <div className="in-wrap">
          <span className="in-lbl">{d.lbl}</span>
          <h1 className="in-h1">{d.h1}</h1>
          <p className="in-lead">{d.lead}</p>
        </div>
      </section>
      <section style={{ padding: '72px 0 88px' }}>
        <div className="in-narrow">
          {d.cats.map((c, ci) => (
            <div key={ci} style={{ marginBottom: 40 }}>
              <h2 className="in-cat">{c.title}</h2>
              {c.items.map((qa, qi) => {
                const id = `${ci}-${qi}`;
                const on = open === id;
                return (
                  <div key={id} className={'in-q' + (on ? ' open' : '')}>
                    <button className="in-qb" aria-expanded={on} onClick={() => setOpen(on ? '' : id)}>
                      <span>{qa[0]}</span>
                      <span className="in-sign" aria-hidden="true">{on ? '−' : '+'}</span>
                    </button>
                    {on && <div className="in-a">{qa[1]}</div>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>
      <section className="in-navy" style={{ padding: '88px 0' }}>
        <div className="in-wrap" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <h2 className="in-h2" style={{ margin: 0 }}>{d.ctaH}</h2>
          <p className="in-lead" style={{ textAlign: 'center' }}>{d.ctaSub}</p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 }}>
            <button type="button" className="in-btn c" onClick={openBookCall}>{d.book}</button>
            <a className="in-btn w" href={waLink(lang)} target="_blank" rel="noopener noreferrer">{d.wa}</a>
          </div>
        </div>
      </section>
      <Footer lang={lang} />
    </div>
  );
}
