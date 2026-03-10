import '../styles/Hero.css';

function Hero({ onCtaClick }) {
  const handleClick = (id) => {
    if (onCtaClick) onCtaClick(id);
  };

  return (
    <section className="bh-hero" aria-labelledby="hero-heading">
      <div className="bh-container">
        <div className="bh-hero-cover">
          <img
            className="bh-hero-cover-img"
            src="/cover-cookie.png"
            alt="Freshly baked cookies on a warm, cozy background"
          />

          <div className="bh-hero-overlay" role="presentation">
            <div className="bh-hero-panel-top">
              {/* <p className="bh-hero-tag">Freshly baked · Delivery ready</p> */}
              <h1 id="hero-heading">Welcome to BakeHug! 🍪</h1>
              <p className="bh-hero-subtitle">
                Your trusted cloud bakery for indulgent, handcrafted cookies made
                with love. And let’s not forget our soft, freshly baked
                cheesecakes, available in a variety of mouthwatering flavors —
                ready for your next reel or midnight craving.
              </p>
            </div>
            <div className="bh-hero-panel-bottom">
              <p className="bh-hero-line">
                The best BakeHug cookies, just a tap away.
              </p>
              <button
                className="bh-btn bh-btn-primary bh-hero-cta"
                onClick={() => handleClick('bestsellers')}
              >
                Order now
                <span className="bh-hero-cart" aria-hidden="true">
                  🛒
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

