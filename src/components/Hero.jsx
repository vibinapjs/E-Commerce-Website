function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-content">

        <div className="hero-text">
          <span className="eyebrow">
            NEW COLLECTION
          </span>

          <h1>
            Style that
            <br />
            <span>speaks for you.</span>
          </h1>

          <p>
            Discover our collection of clothing,
            electronics, jewelry and accessories.
          </p>

          <a
            href="#products"
            className="primary-button"
          >
            Shop Collection →
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
            alt="Shopping collection"
          />

          <div className="hero-badge">
            <strong>NEW</strong>
            <span>2026</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;