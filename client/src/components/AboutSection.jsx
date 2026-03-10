function AboutSection() {
  return (
    <section
      id="about"
      className="bh-section bh-section-alt"
      aria-labelledby="about-heading"
    >
      <div className="bh-container bh-about-grid">
        <div className="bh-about-copy">
          <p className="bh-eyebrow">About BakeHug</p>
          <h2 id="about-heading">
            Hand‑baked, aesthetic, made to hug your soul
          </h2>
          <p>
            BakeHug started with a simple idea — desserts should feel like a warm
            hug. Every cookie, brownie, cheesecake and tart is baked in small
            batches using quality ingredients and a lot of love.
          </p>
          <p>
            We design our bakes to be both comfort food and camera‑ready, so they
            look dreamy on Instagram while still tasting like home.
          </p>
          <ul className="bh-list">
            <li>Pastel, aesthetic dessert boxes for gifting &amp; events</li>
            <li>Custom messages, themes &amp; colours on request</li>
            <li>Limited batch drops for new flavours (watch our stories!)</li>
          </ul>
        </div>
        <div className="bh-about-visual">
          <div className="bh-about-card">
            <p className="bh-about-label">Perfect for:</p>
            <ul>
              <li>Birthday &amp; bridesmaid boxes</li>
              <li>Netflix &amp; study nights</li>
              <li>Office celebrations</li>
              <li>Weekend self‑care treats</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;

