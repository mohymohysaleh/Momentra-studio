// Shared contact actions (no backend: everything opens WhatsApp or the email app).
export const WA_NUMBER = '201015984998';
export const EMAILS = ['mohym3295@gmail.com', 'mohie3738@gmail.com'];

/** Opens the "Book a free call" pop-up (mounted once in App.tsx). */
export function openBookCall() {
  window.dispatchEvent(new CustomEvent('open-book-call'));
}

/** Plain WhatsApp link with a short opening message in the visitor's language. */
export function waLink(lang: string) {
  const msg = lang === 'en'
    ? 'Hello, I would like to know more about a website for my clinic'
    : 'مرحباً، عايز أعرف أكتر عن موقع لعيادتي';
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}
