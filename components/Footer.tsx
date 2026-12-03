import { navigation } from '@/lib/data';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a className="footer-brand" href="#home" aria-label="Back to Shanti home">
          <img src="/images/shanti-logo.webp" width="480" height="144" alt="Shanti" loading="lazy" />
          <span>Natural Panorama View Hotel, Bar & Restaurant</span>
        </a>
        <nav aria-label="Footer navigation">
          <ul>
            {navigation.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}
          </ul>
        </nav>
        <div className="footer-contact">
          <a href="tel:+628123824800">+62 812 382 4800</a>
          <a href="mailto:info@shantinorthbali.com">info@shantinorthbali.com</a>
          <span>Sambangan, Buleleng, Bali</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Shanti North Bali</span>
        <span>Original website credit: A1GO Bali</span>
      </div>
    </footer>
  );
}
