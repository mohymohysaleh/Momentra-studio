import { useEffect, useState } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { PageStyle, getStoredLang, storeLang } from '../lib/dc';
import css from '../styles/Info.css?inline';

// NOTE: this is a plain-language starting text for a small studio. Have a lawyer
// review it (especially the liability and governing-law parts) before you rely on it.
type Block = { h: string; p?: string[]; ul?: string[] };
type Doc = { id: string; title: string; blocks: Block[] };

const UPDATED = { ar: 'آخر تحديث: 14 ديسمبر 2026', en: 'Last updated: 14 December 2026' };

const D: Record<'ar' | 'en', { lbl: string; h1: string; lead: string; privacy: string; terms: string; docs: Doc[] }> = {
  ar: {
    lbl: 'قانوني', h1: 'سياسة الخصوصية والشروط والأحكام', lead: 'بنوضّح هنا بشكل بسيط إزاي بنتعامل مع بياناتك وإزاي بنشتغل معاك.',
    privacy: 'سياسة الخصوصية', terms: 'الشروط والأحكام',
    docs: [
      { id: 'privacy', title: 'سياسة الخصوصية', blocks: [
        { h: 'مين إحنا', p: ['Momentra Studio فريق صغير في مصر. تقدر تتواصل معانا على mohym3295@gmail.com أو mohie3738@gmail.com أو واتساب على +201015984998 و+201124547161.'] },
        { h: 'البيانات اللي بنستلمها', p: ['بنستلم بس اللي إنت بتبعته لنا: الاسم، رقم الموبايل، رسالتك، تخصصك، والوقت المناسب للمكالمة.', 'نماذج التواصل وحجز المكالمة في الموقع بتفتح واتساب أو تطبيق الإيميل عندك والرسالة جاهزة. الموقع نفسه مش بيخزّن البيانات دي، وملوش حسابات مستخدمين.'] },
        { h: 'الكوكيز والتحليلات', p: ['الموقع حالياً مش بيستخدم كوكيز إعلانية ولا أدوات تحليل. بنحفظ اختيارك للغة (عربي أو إنجليزي) في متصفحك فقط. لو أضفنا أدوات تحليل مستقبلاً هنحدّث الصفحة دي.'] },
        { h: 'أطراف تانية', ul: ['واتساب ومزوّد الإيميل بتاعك بيعالجوا الرسائل اللي بتبعتها.', 'خطوط جوجل (Google Fonts) بتتحمّل من جوجل، وممكن جوجل يشوف عنوان الـIP بتاعك.', 'مزوّد الاستضافة بيقدّم صفحات الموقع.'] },
        { h: 'إزاي بنستخدم بياناتك', p: ['بنستخدمها للرد عليك وتجهيز عرض مناسب لمشروعك. مش بنبيعها ومش بنشاركها لأغراض إعلانية.'] },
        { h: 'مدة الاحتفاظ', p: ['بنحتفظ بالمحادثات طول ما محتاجينها للمتابعة وتنفيذ المشروع والدعم، وبنحذفها لو طلبت منّا.'] },
        { h: 'حقوقك', p: ['تقدر تطلب تشوف بياناتك أو تصحّحها أو تحذفها في أي وقت بالتواصل معانا. بنراعي قوانين حماية البيانات الشخصية المعمول بها في مصر.'] },
        { h: 'تحديث السياسة', p: ['ممكن نحدّث الصفحة دي، وبنكتب تاريخ آخر تحديث فوق.'] },
      ] },
      { id: 'terms', title: 'الشروط والأحكام', blocks: [
        { h: 'نطاق الشروط', p: ['الشروط دي بتنطبق على استخدام موقعنا وعلى خدماتنا.'] },
        { h: 'الخدمات والعروض', p: ['نطاق الشغل والسعر والمدة بيتكتبوا في عرض مكتوب، والتنفيذ بيبدأ بعد موافقتك عليه.'] },
        { h: 'الأسعار والدفع', p: ['الأسعار المنشورة على الموقع هي "ابتداءً من" وللاسترشاد فقط. السعر النهائي والعربون وجدول الدفع بيتحددوا في العرض المكتوب.'] },
        { h: 'المحتوى والموافقات', p: ['إنت بتوفّر المحتوى (نصوص وصور وبيانات)، وإنت المسؤول عن صحته وعن حقك في استخدامه، ومنه أي معلومات طبية. مفيش حاجة بتتنشر من غير موافقتك.'] },
        { h: 'التعديلات', p: ['جولات التعديل المشمولة بتتحدد في العرض المكتوب. أي تعديل زيادة بنتفق عليه قبل ما نبدأ فيه.'] },
        { h: 'الملكية', p: ['الدومين والمحتوى بتوعك إنت. بنسلّمك الحسابات والملفات المتعلقة بموقعك حسب المتفق عليه في العرض.'] },
        { h: 'النماذج التجريبية', p: ['العيادات التجريبية في الموقع خيالية ومكتوب عليها DEMO، وللعرض فقط.'] },
        { h: 'مفيش ضمانات معينة', p: ['مش بنضمن ترتيباً معيناً في جوجل ولا عدد مرضى. ومش بنقدّم ادعاءات أو نصايح طبية، والطبيب هو المسؤول عن المحتوى الطبي في موقعه.'] },
        { h: 'خدمات الأطراف التانية', p: ['الاستضافة والدومين وأي خدمات خارجية بتتحمّل تكلفتها حسب الخطة السنوية المتفق عليها، وبتخضع لشروط مزوّديها.'] },
        { h: 'الدعم وخطط الصيانة', p: ['الدعم بعد الإطلاق بيكون حسب خطة الصيانة السنوية اللي تختارها.'] },
        { h: 'حدود المسؤولية', p: ['في الحدود اللي بيسمح بيها القانون، مش مسؤولين عن أي خسائر غير مباشرة، ومسؤوليتنا بتتحدد بقيمة اللي دفعته مقابل الخدمة المعنية.'] },
        { h: 'القانون الواجب التطبيق', p: ['الشروط دي بتخضع لقوانين جمهورية مصر العربية.'] },
        { h: 'تواصل', p: ['لأي استفسار عن الشروط تواصل معانا على mohym3295@gmail.com.'] },
      ] },
    ],
  },
  en: {
    lbl: 'Legal', h1: 'Privacy policy and terms', lead: 'A plain explanation of how we handle your information and how we work with you.',
    privacy: 'Privacy policy', terms: 'Terms of service',
    docs: [
      { id: 'privacy', title: 'Privacy policy', blocks: [
        { h: 'Who we are', p: ['Momentra Studio is a small team in Egypt. You can reach us at mohym3295@gmail.com, mohie3738@gmail.com, or on WhatsApp at +201015984998 and +201124547161.'] },
        { h: 'What we receive', p: ['We only receive what you send us: your name, mobile number, message, specialty and the best time for a call.', 'The contact and call-booking forms on this website open WhatsApp or your email app with the message ready. The website itself does not store these details and has no user accounts.'] },
        { h: 'Cookies and analytics', p: ['This website currently uses no advertising cookies and no analytics tools. We remember your language choice (Arabic or English) in your browser only. If we add analytics later, we will update this page.'] },
        { h: 'Third parties', ul: ['WhatsApp and your email provider handle the messages you send.', 'Google Fonts load from Google, which may see your IP address.', 'Our hosting provider serves the website pages.'] },
        { h: 'How we use your information', p: ['We use it to reply to you and to prepare a proposal for your project. We do not sell it or share it for advertising.'] },
        { h: 'How long we keep it', p: ['We keep conversations as long as we need them to follow up, deliver the project and provide support, and we delete them if you ask.'] },
        { h: 'Your rights', p: ['You can ask to see, correct or delete your information at any time by contacting us. We respect the personal data protection rules that apply in Egypt.'] },
        { h: 'Changes to this policy', p: ['We may update this page, and the date of the last update is shown above.'] },
      ] },
      { id: 'terms', title: 'Terms of service', blocks: [
        { h: 'Scope', p: ['These terms apply to your use of our website and to our services.'] },
        { h: 'Services and proposals', p: ['The scope of work, price and timeline are set out in a written proposal, and work starts after you approve it.'] },
        { h: 'Prices and payment', p: ['Prices shown on the website are "from" prices and are a guide only. The final price, deposit and payment schedule are set in the written proposal.'] },
        { h: 'Content and approvals', p: ['You provide the content (text, photos and information) and you are responsible for its accuracy and for your right to use it, including any medical information. Nothing is published without your approval.'] },
        { h: 'Revisions', p: ['The included revision rounds are set in the written proposal. Anything extra is agreed before we start it.'] },
        { h: 'Ownership', p: ['The domain and the content are yours. We hand over the accounts and files related to your site as agreed in the proposal.'] },
        { h: 'Demo clinics', p: ['The demo clinics on this website are fictional, labeled DEMO, and shown for illustration only.'] },
        { h: 'No specific guarantees', p: ['We do not guarantee a particular Google ranking or a number of patients. We do not make medical claims or give medical advice, and the doctor is responsible for the medical content on their own website.'] },
        { h: 'Third-party services', p: ['Hosting, domains and any outside services are paid for under the agreed annual plan and are subject to their providers’ terms.'] },
        { h: 'Support and care plans', p: ['Support after launch follows the annual care plan you choose.'] },
        { h: 'Limits of liability', p: ['To the extent the law allows, we are not liable for indirect losses, and our liability is limited to the amount you paid for the service concerned.'] },
        { h: 'Governing law', p: ['These terms are governed by the laws of the Arab Republic of Egypt.'] },
        { h: 'Contact', p: ['For any question about these terms, contact us at mohym3295@gmail.com.'] },
      ] },
    ],
  },
};

export default function Legal() {
  const [lang, setLang] = useState<'ar' | 'en'>(getStoredLang() || 'ar');
  const ar = lang === 'ar';
  const d = D[lang];
  const toggle = () => { const n = ar ? 'en' : 'ar'; storeLang(n); setLang(n); };
  useEffect(() => { document.title = d.h1; }, [d.h1]);
  useEffect(() => {
    const go = () => { const id = window.location.hash.slice(1); if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, []);
  return (
    <div className="in" dir={ar ? 'rtl' : 'ltr'}>
      <PageStyle id="Info" css={css} />
      <Nav lang={lang} current="" onToggle={toggle} />
      <section className="in-soft" style={{ padding: '88px 0 72px' }}>
        <div className="in-wrap">
          <span className="in-lbl">{d.lbl}</span>
          <h1 className="in-h1">{d.h1}</h1>
          <p className="in-lead">{d.lead}</p>
          <div className="in-pills">
            <a className="in-pill" href="#privacy" onClick={(e) => { e.preventDefault(); document.getElementById('privacy')?.scrollIntoView({ behavior: 'smooth' }); }}>{d.privacy}</a>
            <a className="in-pill" href="#terms" onClick={(e) => { e.preventDefault(); document.getElementById('terms')?.scrollIntoView({ behavior: 'smooth' }); }}>{d.terms}</a>
          </div>
        </div>
      </section>
      <div className="in-narrow in-doc" style={{ paddingBottom: 72 }}>
        {d.docs.map((doc) => (
          <section key={doc.id} id={doc.id}>
            <h2>{doc.title}</h2>
            <span className="in-upd">{UPDATED[lang]}</span>
            {doc.blocks.map((b, i) => (
              <div key={i}>
                <h3>{i + 1}. {b.h}</h3>
                {b.p && b.p.map((x, j) => <p key={j} style={{ margin: '0 0 10px' }}>{x}</p>)}
                {b.ul && <ul>{b.ul.map((x, j) => <li key={j}>{x}</li>)}</ul>}
              </div>
            ))}
          </section>
        ))}
      </div>
      <Footer lang={lang} />
    </div>
  );
}
