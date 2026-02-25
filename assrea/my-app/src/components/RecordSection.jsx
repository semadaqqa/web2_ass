import years from "../assets/imges/10years.jpg"
import leaf from "../assets/imges/leaf.jpg"
import girl1 from "../assets/imges/girl1.jpg"
import girl2 from "../assets/imges/girl2.jpg"

function RecordSection() {
  return (
    <>
      <section className="record-wrapper py-5">
        <div className="container">

          <div className="row align-items-center mb-5">

            <div className="col-lg-4 text-center mb-4 mb-lg-0">
              <img src={years} className="img-fluid years-img" alt="" />
            </div>

            <div className="col-lg-3 mb-4 mb-lg-0">

              <div className="stat-item d-flex align-items-center mb-4">
                <img src={leaf} className="leaf me-3" />
                <div>
                  <h4 className="fw-bold mb-0">2K</h4>
                  <small>New products</small>
                </div>
              </div>

              <div className="stat-item d-flex align-items-center mb-4">
                <img src={leaf} className="leaf me-3" />
                <div>
                  <h4 className="fw-bold mb-0">100K</h4>
                  <small>Students</small>
                </div>
              </div>

              <div className="stat-item d-flex align-items-center">
                <img src={leaf} className="leaf me-3" />
                <div>
                  <h4 className="fw-bold mb-0">10K</h4>
                  <small>Students</small>
                </div>
              </div>

            </div>

            <div className="col-lg-5">
              <h2 className="track-title mb-3">Impressive track record</h2>
              <p className="text-muted">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

          </div>

          <h3 className="text-center mb-5">Softina Success Stories</h3>

          <div className="row g-5 align-items-center">

            <div className="col-lg-6">
              <div className="d-flex align-items-center story-card">
                <img src={girl1} className="story-img me-4" />
                <div>
                  <h5>Success Story Title</h5>
                  <p className="text-muted small">
                    lorem ipusm dolor sit amet consec-tetur adipicing elit sed do eiusmod tempor
                    incideunt ut labore et dolore magna aliiquea.
                  </p>
                  <a href="#" className="read-more">read more</a>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="d-flex align-items-center story-card">
                <img src={girl2} className="story-img me-4" />
                <div>
                  <h5>Success Story Title</h5>
                  <p className="text-muted small">
                    lorem ipusm dolor sit amet consec-tetur adipicing elit sed do eiusmod tempor
                    incideunt ut labore et dolore magna aliiquea.
                  </p>
                  <a href="#" className="read-more">read more</a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>
    </>
  )
}

export default RecordSection
