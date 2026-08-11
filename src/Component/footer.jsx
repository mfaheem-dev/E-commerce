import { FaFacebookF, FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">
          {/* Company */}
          <div className="col-12 col-md-3 mb-4">
            <h3 className="text-warning fw-bold">UrbanWear</h3>
            <p className="text-secondary">
              Your one-stop destination for premium Shoes, Watches and T-Shirts
              with the latest fashion trends.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-2 mb-4">
            <h5 className="text-white">Quick Links</h5>

            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <a href="/" className="nav-link p-0 text-secondary">
                  Home
                </a>
              </li>

              <li className="nav-item mb-2">
                <a href="/discount" className="nav-link p-0 text-secondary">
                  Discount
                </a>
              </li>

              <li className="nav-item mb-2">
                <a href="/about" className="nav-link p-0 text-secondary">
                  About
                </a>
              </li>

              <li className="nav-item mb-2">
                <a href="/contact" className="nav-link p-0 text-secondary">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-6 col-md-2 mb-4">
            <h5 className="text-white">Categories</h5>

            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">
                  Shoes
                </a>
              </li>

              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">
                  Watches
                </a>
              </li>

              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">
                  T-Shirts
                </a>
              </li>

              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-secondary">
                  New Arrivals
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-12 col-md-5 mb-4">
            <h5>Subscribe to our Newsletter</h5>

            <p className="text-secondary">
              Get updates about our latest products and special discounts.
            </p>

            <div className="d-flex flex-column flex-sm-row gap-2">
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
              />

              <button className="btn btn-warning text-dark fw-bold">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <hr className="border-secondary" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="mb-3 mb-md-0 text-secondary">
            © 2026 UrbanWear. All Rights Reserved.
          </p>

          <div className="d-flex gap-3 fs-5">
            <a href="#" className="text-light">
              <FaFacebookF />
            </a>

            <a href="#" className="text-light">
              <FaInstagram />
            </a>

            <a href="#" className="text-light">
              <FaTwitter />
            </a>

            <a href="#" className="text-light">
              <FaGithub />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
