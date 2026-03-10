import '../styles/Navbar.css';
import CartIcon from "./CartIcon";

function Header({ onNavClick }) {
  const handleClick = (id) => {
    if (onNavClick) onNavClick(id);
  };

  return (
    <header className="bh-header">
      <div className="bh-container bh-header-inner">
        <div className="bh-logo">
          <span className="bh-logo-mark">🍪</span>
          <div className="bh-logo-text">
            <span className="bh-logo-title">BakeHug</span>
            <span className="bh-logo-subtitle">Soft. Gooey. Huggable.</span>
          </div>
        </div>
        <nav className="bh-nav">
          <button onClick={() => handleClick('bestsellers')}>Bestsellers</button>
          <button onClick={() => handleClick('menu')}>Menu</button>
          <button onClick={() => handleClick('about')}>About</button>
          <button onClick={() => handleClick('contact')}>Contact</button>
          <button
            className="bh-nav-cta"
            onClick={() => handleClick('contact')}
          >
            Pre‑order now
          </button>
          <CartIcon />
        </nav>
      </div>
    </header>
  );
}

export default Header;

