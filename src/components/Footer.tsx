// @ts-nocheck
/* Generated from Footer.dc.html and cleaned up by hand-friendly conversion. */
import { Fragment } from 'react';
import { openBookCall } from '../lib/bookCall';
import { DCLogic, PageStyle, st } from '../lib/dc';
import { A } from '../lib/A';
import css from '../styles/Footer.css?inline';

export default class Footer extends DCLogic {
  static title = "Footer";
  static defaultProps: any = {"lang":"ar"};

renderVals() {
const lang = this.props.lang === 'en' ? 'en' : 'ar';
const D = {
ar: { about: 'فريق صغير في مصر بيجمع البرمجة والتسويق. بنبني مواقع واضحة وسريعة للأطباء والمراكز الطبية.', cta: 'احجز مكالمة مجانية', h1: 'استكشف', h2: 'معلومات', h3: 'تواصل معنا', reply: 'بنرد خلال 6 ساعات كحد أقصى', base: 'مقرنا مصر', waLabel: 'واتساب', waAria: 'كلمنا على واتساب',
msg: 'مرحباً، عايز أعرف أكتر عن موقع لعيادتي',
explore: ['الرئيسية','من نحن','الخدمات','مواقع الأطباء','التخصصات','مكتبة المميزات'],
more: ['إزاي بنشتغل','الباقات','عيادة تجريبية','الأسئلة الشائعة','سياسة الخصوصية','الشروط والأحكام'] },
en: { about: 'A small team in Egypt combining software development and marketing, building clear, fast websites for doctors and medical centers.', cta: 'Book a free call', h1: 'Explore', h2: 'More', h3: 'Contact us', reply: 'We reply within 6 hours at most', base: 'Based in Egypt', waLabel: 'WhatsApp', waAria: 'Chat with us on WhatsApp',
msg: 'Hello, I would like to know more about a website for my clinic',
explore: ['Home','Who we are','Services','Medical websites','Specialties','Features library'],
more: ['How we work','Packages','Demo','FAQ','Privacy policy','Terms'] }
};
const t = D[lang];
const h1 = ['Main','About','Services','Medical','Specialties','Features'].map(n => n + '.dc.html');
const h2 = ['HowWeWork.dc.html','Packages.dc.html','Demo.dc.html','FAQ.dc.html','Legal.dc.html#privacy','Legal.dc.html#terms'];
const q = '?text=' + encodeURIComponent(t.msg);
return {
dir: lang === 'ar' ? 'rtl' : 'ltr', t,
just: lang === 'ar' ? 'flex-end' : 'flex-start',
al: lang === 'ar' ? 'right' : 'left',
wa1: 'https://wa.me/201015984998' + q,
wa2: 'https://wa.me/201124547161' + q,
explore: t.explore.map((label, i) => ({ label, href: h1[i] })),
more: t.more.map((label, i) => ({ label, href: h2[i] }))
};
}

  tpl(V: any) {
    return (
      <>
        <PageStyle id="Footer" css={css} />
      <footer className="ftw" dir={V.dir} style={{ "fontFamily": "'Space Grotesk','Cairo',sans-serif", "background": "#0E1730", "color": "#fff", "padding": "72px 0 32px" }}>
      <div style={{ "maxWidth": "1296px", "margin": "0 auto", "padding": "0 24px" }}>
      <div className="ftg" style={{ "display": "grid", "gridTemplateColumns": "1.5fr 1fr 1fr 1.4fr", "gap": "48px" }}>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "18px" }}>
      <div style={{ "display": "flex", "alignItems": "center", "gap": "12px" }}>
      <svg viewBox="0 0 90 84" width="46" height="43" aria-hidden="true">
      <path d="M10 76V32L36 58L62 32" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"></path>
      <path d="M62 76V10M47 25L62 10L77 25" fill="none" stroke="#06B6D4" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      <span dir="ltr" style={{ "display": "flex", "flexDirection": "column", "gap": "5px" }}>
      <b style={{ "font": "700 24px/1 'Space Grotesk',sans-serif", "letterSpacing": "0.06em" }}>
      MOMENTRA
      </b>
      <span style={{ "font": "500 11px/1 'Space Grotesk',sans-serif", "letterSpacing": "0.5em", "color": "#C9D2E3" }}>
      STUDIO
      </span>
      </span>
      </div>
      <p style={{ "margin": "0", "fontSize": "16px", "lineHeight": "1.7", "color": "#C9D2E3", "maxWidth": "360px" }}>
      {V.t.about}
      </p>
      <button type="button" style={{ "border": "0", "cursor": "pointer", "display": "inline-flex", "alignSelf": "flex-start", "alignItems": "center", "justifyContent": "center", "minHeight": "48px", "padding": "0 22px", "borderRadius": "12px", "background": "#06B6D4", "color": "#16213E", "font": "700 16px/1 'Space Grotesk','Cairo',sans-serif", "textDecoration": "none" }} onClick={openBookCall}>
   {V.t.cta}
   </button>
      </div>
      <div>
      <div style={{ "fontWeight": "700", "fontSize": "17px", "marginBottom": "10px" }}>
      {V.t.h1}
      </div>
      <div style={{ "display": "flex", "flexDirection": "column" }}>
      {(V.explore || []).map((l: any, __i0: number) => (
      <Fragment key={__i0}>
      <A className="fl" href={l.href}>
      {l.label}
      </A>
      </Fragment>
      ))}
      </div>
      </div>
      <div>
      <div style={{ "fontWeight": "700", "fontSize": "17px", "marginBottom": "10px" }}>
      {V.t.h2}
      </div>
      <div style={{ "display": "flex", "flexDirection": "column" }}>
      {(V.more || []).map((l: any, __i0: number) => (
      <Fragment key={__i0}>
      <A className="fl" href={l.href}>
      {l.label}
      </A>
      </Fragment>
      ))}
      </div>
      </div>
      <div>
      <div style={{ "fontWeight": "700", "fontSize": "17px", "marginBottom": "10px" }}>
      {V.t.h3}
      </div>
      <div style={{ "display": "flex", "flexDirection": "column", "gap": "2px" }}>
      <div dir="ltr" style={st(`display:flex;gap:14px;align-items:center;flex-wrap:wrap;justify-content:${V.just}`)}>
      <A className="fl" href="tel:+201015984998">
      +201015984998
      </A>
      <A className="fl" href={V.wa1} style={{ "color": "#06B6D4", "fontWeight": "700" }}>
      WhatsApp
      </A>
      </div>
      <div dir="ltr" style={st(`display:flex;gap:14px;align-items:center;flex-wrap:wrap;justify-content:${V.just}`)}>
      <A className="fl" href="tel:+201124547161">
      +201124547161
      </A>
      <A className="fl" href={V.wa2} style={{ "color": "#06B6D4", "fontWeight": "700" }}>
      WhatsApp
      </A>
      </div>
      <div dir="ltr" style={st(`text-align:${V.al}`)}>
      <A className="fl" href="mailto:mohym3295@gmail.com">
      mohym3295@gmail.com
      </A>
      </div>
      <div dir="ltr" style={st(`text-align:${V.al}`)}>
      <A className="fl" href="mailto:mohie3738@gmail.com">
      mohie3738@gmail.com
      </A>
      </div>
      <div dir="ltr" style={st(`text-align:${V.al}`)}>
      <A className="fl" href="https://www.instagram.com/momentra.dev/">
      Instagram · @momentra.dev
      </A>
      </div>
      <span style={{ "color": "#C9D2E3", "fontSize": "16px", "padding": "6px 0" }}>
      {V.t.reply}
      </span>
      </div>
      </div>
      </div>
      <div style={{ "marginTop": "56px", "paddingTop": "24px", "borderTop": "1px solid #2D3D6B", "display": "flex", "justifyContent": "space-between", "gap": "16px", "flexWrap": "wrap", "color": "#C9D2E3", "fontSize": "15px" }}>
      <span dir="ltr">
      © Momentra Studio
      </span>
      <span>
      {V.t.base}
      </span>
      </div>
      </div>
      <A className="wafab" href={V.wa1} aria-label={V.t.waAria} style={{ "position": "fixed", "bottom": "16px", "insetInlineEnd": "16px", "zIndex": "60", "minHeight": "56px", "padding": "0 22px", "borderRadius": "999px", "background": "#06B6D4", "color": "#16213E", "font": "700 17px/1 'Space Grotesk','Cairo',sans-serif", "textDecoration": "none", "alignItems": "center", "gap": "10px", "boxShadow": "0 12px 28px rgba(0,0,0,0.35)" }}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d="M4 5H20V16H11L6 20V16H4Z" fill="none" stroke="#16213E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      {V.t.waLabel}
      </A>
      </footer>
      </>
    );
  }
}
