import footerImg from "../assets/imges/footer.jpg"

function Contact() {
  return (
    <>
      {/* Contact Section */}
      <section className="contact-section py-5">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 mb-4 mb-lg-0">
              <h2 className="mb-3">Get in touch</h2>

              <p className="text-muted">
                lorem ipusm dolor sit amet consec-tetur adipicing elit sed do 
                eiusmod tempor incideunt ut labore et dolore magna aliiquea.
              </p>

              <div className="mt-4">
                <h6 className="fw-bold">Address</h6>
                <p className="text-muted mb-3">
                  Some Straße<br />
                  Munchen, 11230<br />
                  Germany
                </p>

                <h6 className="fw-bold">Phone</h6>
                <p className="text-muted">
                  800-123-4567,<br />
                  Fax: 718-724-3312
                </p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="contact-box p-4">

                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control custom-input"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control custom-input"
                    placeholder="Your email address"
                  />
                </div>

                <div className="mb-3">
                  <textarea
                    className="form-control custom-input"
                    rows="5"
                    placeholder="Comments"
                  ></textarea>
                </div>

              </div>

              <button className="custom-btn btn-green mt-4">
                Send
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Footer image section */}
      <section className="partners text-center py-4">
        <div className="container">
          <img src={footerImg} className="img-fluid partners-img" alt="" />
        </div>
      </section>
    </>
  )
}

export default Contact
