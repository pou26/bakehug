function MenuSection() {
  return (
    <section
      id="menu"
      className="bh-section bh-menu-section"
      aria-labelledby="menu-heading"
    >
      <div className="bh-container">
        <div className="bh-menu-header">
          <div>
            <p className="bh-eyebrow">Cookies</p>
            <h2 id="menu-heading">Premium</h2>
          </div>
          <button type="button" className="bh-menu-link">
            See more
          </button>
        </div>

        <div className="bh-menu-row">
          <article className="bh-menu-card">
            <div className="bh-menu-card-media">
              <img
                src="https://images.pexels.com/photos/4110000/pexels-photo-4110000.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Chocolate chip cookies"
              />
            </div>
            <div className="bh-menu-card-body">
              <h3>Chocolate Chips</h3>
              <p className="bh-menu-tag">
                <span className="bh-menu-tag-icon">👑</span> Premium
              </p>
              <div className="bh-menu-card-footer">
                <p className="bh-menu-price">₹350</p>
                <button
                  type="button"
                  className="bh-menu-arrow"
                  aria-label="View chocolate chip cookies"
                >
                  <span>→</span>
                </button>
              </div>
            </div>
          </article>

          <article className="bh-menu-card">
            <div className="bh-menu-card-media">
              <img
                src="https://images.pexels.com/photos/4109998/pexels-photo-4109998.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Oatmeal cookies with raisins"
              />
            </div>
            <div className="bh-menu-card-body">
              <h3>Oatmeal with raisins</h3>
              <p className="bh-menu-tag">
                <span className="bh-menu-tag-icon">👑</span> Premium
              </p>
              <div className="bh-menu-card-footer">
                <p className="bh-menu-price">₹320</p>
                <button
                  type="button"
                  className="bh-menu-arrow"
                  aria-label="View oatmeal cookies with raisins"
                >
                  <span>→</span>
                </button>
              </div>
            </div>
          </article>
        </div>

        <div className="bh-menu-offers">
          <div className="bh-menu-header bh-menu-header-offers">
            <h3>Offers</h3>
            <button type="button" className="bh-menu-link">
              See more
            </button>
          </div>

          <article className="bh-menu-card bh-menu-card-offer">
            <div className="bh-menu-card-media">
              <img
                src="https://images.pexels.com/photos/890577/pexels-photo-890577.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Double chocolate cookie"
              />
            </div>
            <div className="bh-menu-card-body">
              <h3>Double Chocolate</h3>
              <p className="bh-menu-tag">
                <span className="bh-menu-tag-icon">👑</span> Premium
              </p>
              <div className="bh-menu-card-footer">
                <p className="bh-menu-price-old">₹380</p>
                <p className="bh-menu-price">₹320</p>
                <button
                  type="button"
                  className="bh-menu-arrow"
                  aria-label="View double chocolate offer"
                >
                  <span>→</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default MenuSection;

