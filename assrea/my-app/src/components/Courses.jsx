import card1 from "../assets/imges/card1.jpg"
import card2 from "../assets/imges/card2.jpg"
import card3 from "../assets/imges/card3.jpg"
import card4 from "../assets/imges/card4.jpg"
import dc from "../assets/imges/DC.jpg"

function Courses() {
  return (
    <>
      <h4 className="Section-title text-center text-secondary mt-4 mb-4">
        Explore our courses catalogue
      </h4>

      <div className="search-wrapper mx-auto">
        <div className="input-group flex-nowrap">
          <input
            type="text"
            className="form-control"
            placeholder="Search cours catalog"
          />
          <span className="input-group-text">
            <i className="bi bi-search text-secondary"></i>
          </span>
        </div>
      </div>

      <div className="d-flex justify-content-center gap-3 mt-4">
        <button className="custom-btn btn-green">Recent Courses</button>
        <button className="custom-btn btn-green-outline">
          Featured category
        </button>
        <button className="custom-btn btn-green">Recent Courses</button>
      </div>

      <section className="py-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-3">
              <h4 className="fw-bold mb-0">Recent Courses</h4>
            </div>

            <div className="col-md-6 border-start ps-4 text-muted small">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              In vehicula nunc in neque sollicitudin.
            </div>

            <div className="col-md-3 text-md-end mt-3 mt-md-0">
              <button className="custom-btn btn-green-outline text-black">
                View all courses
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="container py-5">
        <div className="row g-4">

          {/* CARD 1 */}
          <div className="col-lg-3 col-md-6 d-flex">
            <div className="card course-card w-100">
              <div className="position-relative">
                <img src={card1} className="card-img-top course-img" />
              </div>

              <div className="card-body d-flex flex-column">
                <div className="d-flex align-items-center mb-3">
                  <img src={dc} className="instructor-img me-2" />
                  <div>
                    <small className="text-muted d-block">Instructor</small>
                    <strong className="instructor-name">
                      Dr. Harald Helfeger
                    </strong>
                  </div>
                </div>

                <h6 className="course-title">
                  Effective use and understanding of clinical ...
                </h6>

                <p className="text-muted small flex-grow-1">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>

                <button className="custom-btn btn-green">
                  Courses details
                  <span>
                    <i className="bi bi-arrow-right"></i>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-lg-3 col-md-6 d-flex">
            <div className="card course-card w-100">
              <div className="position-relative">
                <img src={card2} className="card-img-top course-img" />
              </div>

              <div className="card-body d-flex flex-column">
                <div className="d-flex align-items-center mb-3">
                  <img src={dc} className="instructor-img me-2" />
                  <div>
                    <small className="text-muted d-block">Instructor</small>
                    <strong className="instructor-name">
                      Dr. Harald Helfeger
                    </strong>
                  </div>
                </div>

                <h6 className="course-title">Effective use and...</h6>

                <p className="text-muted small flex-grow-1">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>

                <div className="price-box">
                  <span className="old-price">399$</span>
                  <span className="new-price">299$</span>
                </div>

                <button className="custom-btn btn-green-outline text-black">
                  Courses details
                  <span>
                    <i className="bi bi-arrow-right"></i>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-lg-3 col-md-6 d-flex">
            <div className="card course-card w-100">
              <div className="position-relative">
                <img src={card3} className="card-img-top course-img" />
              </div>

              <div className="card-body d-flex flex-column">
                <div className="d-flex align-items-center mb-3">
                  <img src={dc} className="instructor-img me-2" />
                  <div>
                    <small className="text-muted d-block">Instructor</small>
                    <strong className="instructor-name">
                      Dr. Harald Helfeger
                    </strong>
                  </div>
                </div>

                <h6 className="course-title">Effective use and...</h6>

                <p className="text-muted small flex-grow-1">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>

                <div className="price-box">
                  <span className="new-price">299$</span>
                </div>

                <button className="custom-btn btn-green-outline text-black">
                  Courses details
                  <span>
                    <i className="bi bi-arrow-right"></i>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="col-lg-3 col-md-6 d-flex">
            <div className="card course-card w-100">
              <div className="position-relative">
                <img src={card4} className="card-img-top course-img" />
              </div>

              <div className="card-body d-flex flex-column">
                <div className="d-flex align-items-center mb-3">
                  <img src={dc} className="instructor-img me-2" />
                  <div>
                    <small className="text-muted d-block">Instructor</small>
                    <strong className="instructor-name">
                      Dr. Harald Helfeger
                    </strong>
                  </div>
                </div>

                <h6 className="course-title">Effective use and...</h6>

                <p className="text-muted small flex-grow-1">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>

                <div className="mb-3">
                  <span className="new-price">149$</span>
                </div>

                <button className="custom-btn btn-green-outline text-black">
                  Courses details
                  <span>
                    <i className="bi bi-arrow-right"></i>
                  </span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Courses
