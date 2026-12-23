import { FOOTER_CONTENT } from '../data/content';
import { KnotNexLogo } from './KnotNexLogo';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a href="#top" aria-label="KnotNex — Back to top">
              <KnotNexLogo />
            </a>
            <p className="site-footer__statement">{FOOTER_CONTENT.brandStatement}</p>
          </div>

          <div className="site-footer__groups">
            {FOOTER_CONTENT.groups.map((group) => (
              <nav key={group.heading} aria-label={group.heading}>
                <h2 className="site-footer__group-title">{group.heading}</h2>
                <ul className="site-footer__list">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="site-footer__link">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div id="legal-info" className="site-footer__bottom">
          <span className="site-footer__copyright">{FOOTER_CONTENT.copyright}</span>
          <span className="site-footer__legal-pill">
            Privacy Policy &amp; Terms pages link here upon V1 launch
          </span>
        </div>
      </div>
    </footer>
  );
}
