import { Link } from 'react-router-dom';
import { fileToPath } from '../routes';

/**
 * Link helper. Design links such as "Doctor.dc.html" become router links,
 * external links open in a new tab, and tel:/mailto: links stay plain.
 */
export function A({ href, children, ...rest }: any) {
  if (typeof href === 'string') {
    const m = /^([A-Za-z0-9_-]+)\.dc\.html(#.*)?$/.exec(href);
    if (m) {
      const to = (fileToPath[m[1]] || '/') + (m[2] || '');
      return <Link to={to} {...rest}>{children}</Link>;
    }
    if (/^https?:/.test(href)) {
      return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
    }
  }
  return <a href={href} {...rest}>{children}</a>;
}
