// @ts-nocheck
/* Generated from Nav.dc.html and cleaned up by hand-friendly conversion. */
import { Fragment } from 'react';
import { openBookCall } from '../lib/bookCall';
import { DCLogic, PageStyle, st } from '../lib/dc';
import { A } from '../lib/A';
import css from '../styles/Nav.css?inline';

export default class Nav extends DCLogic {
  static title = "Navbar";
  static defaultProps: any = {"lang":"ar","current":""};

renderVals() {
const lang = this.props.lang === 'en' ? 'en' : 'ar';
const cur = this.props.current || '';
const menuOpen = !!(this.state && this.state.menu);
const D = {
ar: { bar: 'بنستقبل أول مشاريعنا دلوقتي — المكالمة الأولى مجانية.', barLink: 'احجز مكالمتك', cta: 'احجز مكالمة مجانية', toggle: 'EN', toggleAria: 'Switch to English', menuAria: 'القائمة',
labels: ['مواقع الأطباء','التخصصات','الخدمات','الباقات','عيادة تجريبية','من نحن'] },
en: { bar: 'Now taking our first projects — your first call is free.', barLink: 'Book your call', cta: 'Book a free call', toggle: 'عربي', toggleAria: 'التبديل إلى العربية', menuAria: 'Menu',
labels: ['Medical websites','Specialties','Services','Packages','Demo','About'] }
};
const hrefs = ['Medical.dc.html','Specialties.dc.html','Services.dc.html','Packages.dc.html','Demo.dc.html','About.dc.html'];
const keys = ['medical','specialties','services','packages','demo','about'];
const t = D[lang];
return {
dir: lang === 'ar' ? 'rtl' : 'ltr',
t,
menuOpen,
menuToggle: () => this.setState({ menu: !menuOpen }),
onToggle: this.props.onToggle,
links: t.labels.map((label, i) => ({ label, href: hrefs[i], bar: keys[i] === cur ? '#06B6D4' : 'transparent' }))
};
}

  tpl(V: any) {
    return (
      <>
        <PageStyle id="Nav" css={css} />
      <div dir={V.dir} style={{ "fontFamily": "'Space Grotesk','Cairo',sans-serif", "color": "#16213E", "background": "#fff", "position": "sticky", "top": "0", "zIndex": "50" }}>
      <div className="nvbar" style={{ "background": "#16213E", "color": "#fff", "padding": "10px 24px", "fontSize": "15px", "lineHeight": "1.4", "display": "flex", "gap": "12px", "justifyContent": "center", "alignItems": "center", "flexWrap": "wrap", "textAlign": "center" }}>
      <span style={{ "width": "8px", "height": "8px", "borderRadius": "50%", "background": "#06B6D4", "flex": "none" }}></span>
      <span>
      {V.t.bar}
      </span>
      <button type="button" style={{ "background": "none", "border": "0", "padding": "0", "cursor": "pointer", "fontFamily": "inherit", "fontSize": "inherit", "color": "#06B6D4", "fontWeight": "700", "textDecoration": "underline" }} onClick={openBookCall}>
   {V.t.barLink}
   </button>
      </div>
      <div style={{ "borderBottom": "1.5px solid #E1E6EF", "background": "#fff" }}>
      <div className="nvh" style={{ "maxWidth": "1296px", "margin": "0 auto", "padding": "0 24px", "height": "84px", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "16px" }}>
      <A href="Main.dc.html" aria-label="Momentra Studio" style={{ "display": "flex", "alignItems": "center", "gap": "12px", "textDecoration": "none", "color": "#16213E", "flex": "none" }}>
      <svg viewBox="0 0 90 84" width="46" height="43" aria-hidden="true">
      <path d="M10 76V32L36 58L62 32" fill="none" stroke="#16213E" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"></path>
      <path d="M62 76V10M47 25L62 10L77 25" fill="none" stroke="#06B6D4" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
      {" "}
      <span dir="ltr" style={{ "display": "flex", "flexDirection": "column", "gap": "5px" }}>
      <b style={{ "font": "700 24px/1 'Space Grotesk',sans-serif", "letterSpacing": "0.06em" }}>
      MOMENTRA
      </b>
      <span style={{ "font": "500 11px/1 'Space Grotesk',sans-serif", "letterSpacing": "0.5em", "color": "#4A5168" }}>
      STUDIO
      </span>
      </span>
      </A>
      <nav className="nvd" aria-label="Main" style={{ "display": "flex", "alignItems": "center", "gap": "26px" }}>
      {(V.links || []).map((l: any, __i0: number) => (
      <Fragment key={__i0}>
      <A className="nvl" href={l.href} style={st(`font-size:16px;font-weight:700;color:#16213E;text-decoration:none;padding:11px 2px;border-bottom:3px solid ${l.bar}`)}>
      {l.label}
      </A>
      </Fragment>
      ))}
      </nav>
      <div style={{ "display": "flex", "alignItems": "center", "gap": "10px", "flex": "none" }}>
      <button onClick={V.onToggle} aria-label={V.t.toggleAria} style={{ "minHeight": "48px", "minWidth": "60px", "padding": "0 14px", "border": "2px solid #16213E", "background": "#fff", "borderRadius": "12px", "font": "700 16px/1 'Space Grotesk','Cairo',sans-serif", "color": "#16213E", "cursor": "pointer" }}>
      {V.t.toggle}
      </button>
      <button type="button" className="nvd nvcta" style={{ "border": "0", "cursor": "pointer", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "minHeight": "48px", "padding": "0 22px", "borderRadius": "12px", "background": "#06B6D4", "color": "#16213E", "font": "700 16px/1 'Space Grotesk','Cairo',sans-serif", "textDecoration": "none" }} onClick={openBookCall}>
   {V.t.cta}
   </button>
      <button className="nvb" onClick={V.menuToggle} aria-label={V.t.menuAria} aria-expanded={V.menuOpen} style={{ "minHeight": "48px", "minWidth": "48px", "alignItems": "center", "justifyContent": "center", "border": "2px solid #16213E", "background": "#16213E", "borderRadius": "12px", "cursor": "pointer" }}>
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <path d="M4 7H20M4 12H20M4 17H20" fill="none" stroke="#06B6D4" strokeWidth="2.6" strokeLinecap="round"></path>
      </svg>
      </button>
      </div>
      </div>
      {(V.menuOpen) ? (
      <>
      <div className="nvp" style={{ "borderTop": "1.5px solid #E1E6EF", "background": "#fff", "padding": "12px 24px 20px", "display": "flex", "flexDirection": "column", "gap": "2px" }}>
      {(V.links || []).map((l: any, __i0: number) => (
      <Fragment key={__i0}>
      <A href={l.href} style={{ "display": "flex", "alignItems": "center", "minHeight": "52px", "padding": "0 12px", "borderRadius": "12px", "fontSize": "18px", "fontWeight": "700", "color": "#16213E", "textDecoration": "none" }}>
      {l.label}
      </A>
      </Fragment>
      ))}
      <button type="button" style={{ "border": "0", "cursor": "pointer", "marginTop": "10px", "display": "flex", "alignItems": "center", "justifyContent": "center", "minHeight": "52px", "borderRadius": "12px", "background": "#06B6D4", "color": "#16213E", "font": "700 17px/1 'Space Grotesk','Cairo',sans-serif", "textDecoration": "none" }} onClick={openBookCall}>
   {V.t.cta}
   </button>
      </div>
      </>
      ) : null}
      </div>
      </div>
      </>
    );
  }
}
