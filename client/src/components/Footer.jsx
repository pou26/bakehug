import "../styles/Footer.css";

// ─── Social Icons ──────────────────────────────────────────
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.71 4.71 0 0 0 12 7.3Zm0 7.7A3 3 0 1 1 15 12a3 3 0 0 1-3 3Zm4.9-7.9a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1Z" />
    <path d="M17.8 3H6.2A3.2 3.2 0 0 0 3 6.2v11.6A3.2 3.2 0 0 0 6.2 21h11.6A3.2 3.2 0 0 0 21 17.8V6.2A3.2 3.2 0 0 0 17.8 3Zm1.9 14.8a1.9 1.9 0 0 1-1.9 1.9H6.2a1.9 1.9 0 0 1-1.9-1.9V6.2A1.9 1.9 0 0 1 6.2 4.3h11.6a1.9 1.9 0 0 1 1.9 1.9Z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M13 21v-7h2.3l.4-3H13V9.3C13 8.4 13.3 8 14.4 8H16V5.1A23.5 23.5 0 0 0 13.9 5C11.5 5 10 6.4 10 9v2H8v3h2v7Z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.04 3a8.9 8.9 0 0 0-7.6 13.5L3 21l4.6-1.4A9 9 0 1 0 12.04 3Zm5.2 12.7c-.2.6-1 1.1-1.6 1.2a3.3 3.3 0 0 1-1.5-.1 10.9 10.9 0 0 1-1.7-.7 9.8 9.8 0 0 1-4.3-4 4.9 4.9 0 0 1-1-2.6 2.8 2.8 0 0 1 .9-2.1 1 1 0 0 1 .8-.4h.6c.2 0 .4 0 .5.4l.7 1.7c0 .1.1.3 0 .4a1.6 1.6 0 0 1-.1.3l-.3.5c-.1.2-.2.3-.1.5a6.8 6.8 0 0 0 1.2 1.7 7.5 7.5 0 0 0 2 1.4.5.5 0 0 0 .5 0l.8-.9c.1-.1.3-.2.4-.2h.3l1.7.8c.2.1.4.2.5.4s.1.5 0 .8Z" />
  </svg>
);

const RedditIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm5.5 11.5c0 2.49-2.46 4.5-5.5 4.5s-5.5-2.01-5.5-4.5a2 2 0 0 1 2-2 1.98 1.98 0 0 1 1.16.38A6.32 6.32 0 0 1 12 11a6.32 6.32 0 0 1 2.34.38A1.98 1.98 0 0 1 15.5 11a2 2 0 0 1 2 2.5Zm-1-4a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm-8 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm3.25 3a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm2.5 0a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-1.25 2.5c-.69 0-1.25-.2-1.25-.5s.56-.5 1.25-.5 1.25.2 1.25.5-.56.5-1.25.5Z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V19a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.2 1L6.6 10.8Z" />
  </svg>
);

// ─── Component ─────────────────────────────────────────────
function Footer({ onContactClick }) {
  const handleContact = () => {
    if (onContactClick) onContactClick("contact");
  };

  return (
    <footer className="bh-footer">
      {/* Top grid */}
      <div className="bh-footer-top">

        {/* Brand */}
        <div className="bh-footer-brand-col">
          <p className="bh-footer-logo">Bake<span>Hug</span></p>
          <p className="bh-footer-logo-tag">Soft. Gooey. Huggable.</p>
          <p className="bh-footer-tagline">
            Small‑batch bakes with big feelings — crafted to hug your soul and
            your feed, one cookie at a time.
          </p>

          {/* Social icons */}
          <div className="bh-footer-socials">
            <a
              className="bh-social-icon"
              href="https://instagram.com/bakehug"
              aria-label="Instagram"
              target="_blank"
              rel="noreferrer"
            >
              <InstagramIcon />
            </a>
            <a
              className="bh-social-icon"
              href="https://facebook.com/bakehug"
              aria-label="Facebook"
              target="_blank"
              rel="noreferrer"
            >
              <FacebookIcon />
            </a>
            <a
              className="bh-social-icon"
              href="https://wa.me/918101299282"
              aria-label="WhatsApp"
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon />
            </a>
            <a
              className="bh-social-icon"
              href="https://reddit.com/r/bakehug"
              aria-label="Reddit"
              target="_blank"
              rel="noreferrer"
            >
              <RedditIcon />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bh-footer-col">
          <h4>Explore</h4>
          <ul>
            <li><a href="#bestsellers">Bestsellers</a></li>
            <li><a href="#menu">Full Menu</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#about">About Us</a></li>
          </ul>
        </div>

        {/* Order */}
        <div className="bh-footer-col">
          <h4>Order</h4>
          <ul>
            <li><a href="https://wa.me/910000000000" target="_blank" rel="noreferrer">Order on WhatsApp</a></li>
            <li><a href="#menu">Pre‑order</a></li>
            <li><a href="#menu">Gift Boxes</a></li>
            <li><a href="#menu">Bulk Orders</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="bh-footer-col">
          <h4>Contact</h4>
          <ul>
            <li>
              <a className="bh-footer-contact-item" href="mailto:hello@bakehug.com">
                <MailIcon />
                hello@bakehug.com
              </a>
            </li>
            <li>
              <a className="bh-footer-contact-item" href="tel:+910000000000">
                <PhoneIcon />
                +91‑00000‑00000
              </a>
            </li>
            <li>
              <a className="bh-footer-contact-item" href="https://wa.me/910000000000" target="_blank" rel="noreferrer">
                <WhatsAppIcon />
                Chat with us
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Divider */}
      <div className="bh-footer-divider" />

      {/* Bottom bar */}
      <div className="bh-footer-bottom">
        <p>© {new Date().getFullYear()} BakeHug. All rights reserved.</p>
        <p>Made with love, butter &amp; chocolate chips.</p>
      </div>
    </footer>
  );
}

export default Footer;