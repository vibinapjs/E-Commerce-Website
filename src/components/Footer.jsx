function Footer() {
  return (
    <footer
      className="footer"
      id="about"
    >
      <div className="container footer-grid">

        <div>
          <a
            href="#"
            className="logo footer-logo"
          >
            Shop<span>ly</span>
          </a>

          <p>
            A modern shopping experience
            powered by Fake Store API.
          </p>
        </div>

        <div>
          <h4>Shop</h4>

          <a href="#products">
            Products
          </a>

          <a href="#categories">
            Categories
          </a>
        </div>

        <div>
          <h4>Help</h4>

          <a href="#">
            Shipping
          </a>

          <a href="#">
            Returns
          </a>

          <a href="#">
            Contact
          </a>
        </div>

        <div>
          <h4>Follow</h4>

          <a href="#">
            Instagram
          </a>

          <a href="#">
            Facebook
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Shoply. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;