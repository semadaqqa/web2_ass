function Footer() {
  return (
    <footer className="footer-green pt-5 position-relative">
      <div className="container">

        <div className="row text-white align-items-start">

          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-bold">SOCIÉTÉ</h6>
            <ul className="list-unstyled footer-links">
              <li>Contact</li>
              <li>Presse</li>
              <li>Recrutements</li>
              <li>English</li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-bold">Solutions</h6>
            <ul className="list-unstyled footer-links">
              <li>Plateformes d'apprentissage</li>
              <li>Fonctionnalités</li>
              <li>Mask</li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-bold">Offres</h6>
            <ul className="list-unstyled footer-links">
              <li>Académiques</li>
              <li>Organismes de formations</li>
              <li>Entreprise</li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4 text-lg-end">

            <div className="mb-3">
              <strong>trainer zone</strong><br />
              <strong>Softina</strong>
            </div>

            <div className="social-icons">
              <i className="bi bi-twitter me-3"></i>
              <i className="bi bi-instagram me-3"></i>
              <i className="bi bi-youtube me-3"></i>
              <i className="bi bi-facebook"></i>
            </div>

          </div>
        </div>

        <div className="row footer-bottom mt-4 pt-3 text-white-50 small">
          <div className="col-md-6 text-center text-md-start">
            Copyright © 2022
          </div>

          <div className="col-md-6 text-center text-md-end">
            All rights reserved. Worldwide.
            <span className="ms-3">
              Contact us | Sitemap | Legal disclaimer
            </span>
          </div>
        </div>

      </div>

      <button className="chat-btn btn">
        <i className="bi bi-chat-dots"></i>
      </button>
    </footer>
  )
}

export default Footers
