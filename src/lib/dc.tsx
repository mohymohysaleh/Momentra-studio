import React, { useInsertionEffect } from 'react';

const LANG_KEY = 'site-lang';

export function getStoredLang(): 'ar' | 'en' | undefined {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return v === 'ar' || v === 'en' ? v : undefined;
  } catch {
    return undefined;
  }
}

export function storeLang(lang: string) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* storage can be unavailable (private mode) */
  }
}

/**
 * Base class for the converted design components.
 * Every page keeps the logic of its design file: `renderVals()` returns the
 * values for the template and `tpl(V)` renders them.
 * The language (ar/en) is remembered between pages.
 */
export class DCLogic extends React.Component<any, any> {
  [key: string]: any;

  constructor(props: any) {
    super(props);
    this.state = { lang: getStoredLang() };
  }

  setState(partial: any, cb?: () => void) {
    if (partial && typeof partial === 'object' && typeof partial.lang === 'string') storeLang(partial.lang);
    super.setState(partial, cb);
  }

  componentDidMount() {
    const title = (this.constructor as any).title;
    if (title) document.title = title;
  }

  renderVals(): any {
    return {};
  }

  tpl(_V: any): React.ReactNode {
    return null;
  }

  render() {
    return this.tpl(this.renderVals());
  }
}

/** Parses an inline CSS string into a React style object. */
export function st(css: string): React.CSSProperties {
  const out: any = {};
  let cur = '';
  let depth = 0;
  let quote = '';
  const decls: string[] = [];
  for (const ch of css || '') {
    if (quote) { cur += ch; if (ch === quote) quote = ''; continue; }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { decls.push(cur); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) decls.push(cur);
  for (const d of decls) {
    const i = d.indexOf(':');
    if (i < 0) continue;
    let k = d.slice(0, i).trim();
    const v = d.slice(i + 1).trim();
    if (!k) continue;
    if (!k.startsWith('--')) {
      k = k.replace(/^-ms-/, 'ms-').replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
      if (/^(webkit|moz)/.test(k)) k = k[0].toUpperCase() + k.slice(1);
    }
    out[k] = v;
  }
  return out;
}

const registry = new Map<string, { el: HTMLStyleElement; count: number }>();

/**
 * Injects the CSS of a page or component while it is on screen and removes it
 * afterwards, so the styles of different pages never clash.
 */
export function PageStyle({ id, css }: { id: string; css: string }) {
  useInsertionEffect(() => {
    let entry = registry.get(id);
    if (!entry) {
      const el = document.createElement('style');
      el.setAttribute('data-page-style', id);
      el.textContent = css;
      document.head.appendChild(el);
      entry = { el, count: 0 };
      registry.set(id, entry);
    }
    entry.count++;
    const e = entry;
    return () => {
      e.count--;
      if (e.count === 0) {
        e.el.remove();
        registry.delete(id);
      }
    };
  }, [id, css]);
  return null;
}
