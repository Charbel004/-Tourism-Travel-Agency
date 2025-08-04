import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";



function Packages() {
  const [packages, setPackages] = useState([]);
  const navigate = useNavigate();

  const fetchPackages = async () => {
    try {
      const result = await fetch("http://localhost:5000/packages");
      const data = await result.json();
      setPackages(data.results);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  return (
    <div>
      <div className="container-fluid bg-primary py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row justify-content-center py-5">
            <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
              <h1 className="display-3 text-white animated slideInDown">
                Packages
              </h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li
                    className="breadcrumb-item text-white active"
                    aria-current="page"
                  >
                    Packages
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>
      {/* Package Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">
              Packages
            </h6>
            <h1 className="mb-5">Awesome Packages</h1>
          </div>
          <div className="row g-4 justify-content-center">
            {/* Map over packages array */}
            {packages.map((pkg) => (
              <div
                key={pkg.Package_id}
                className="col-lg-4 col-md-6 wow fadeInUp"
                data-wow-delay="0.1s"
              >
                <div className="package-item">
                  <div className="overflow-hidden">
                    <img
                      className="img-fluid"
                      src={pkg.Package_image}
                      alt={pkg.Package_destination}
                    />
                  </div>
                  <div className="d-flex border-bottom">
                    <small className="flex-fill text-center border-end py-2">
                      <i className="fa fa-map-marker-alt text-primary me-2" />
                      {pkg.Package_destination}
                    </small>
                    <small className="flex-fill text-center border-end py-2">
                      <i className="fa fa-calendar-alt text-primary me-2" />
                      {pkg.Package_duration}
                    </small>
                    <small className="flex-fill text-center py-2">
                      <i className="fa fa-user text-primary me-2" />
                      {pkg.Package_persons}
                    </small>
                  </div>
                  <div className="text-center p-4">
                    <h3 className="mb-0">{pkg.Package_price}</h3>
                    <div className="mb-3">
                      <small className="fa fa-star text-primary" />
                      <small className="fa fa-star text-primary" />
                      <small className="fa fa-star text-primary" />
                      <small className="fa fa-star text-primary" />
                      <small className="fa fa-star text-primary" />
                    </div>
                    <p>{pkg.description}</p>
                    <div className="d-flex justify-content-center mb-2">
                      <a
                        href={pkg.Package_link}
                        className="btn btn-sm text-white px-3 border-end"
                        style={{
                          borderRadius: "30px 0 0 30px",
                          backgroundColor: "#cf7d05",
                        }}
                      >
                        Read More
                      </a>
                      <a
                        href="Payment"
                        className="btn btn-sm text-white px-3"
                        style={{
                          borderRadius: "0 30px 30px 0",
                          backgroundColor: "#cf7d05",
                        }}
                      >
                        Book Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Package End */}
      {/* Booking Start */}
      <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
        <div className="container" > 
          <div className="booking p-5" style={{padding: '30px'}}>
            <div className="row g-5 align-items-center">
              <div className="col-md-6 text-white">
                <h6 className="text-white text-uppercase">Booking</h6>
                <h1 className="text-white mb-4" style={{ textAlign: 'left' }}>Online Booking</h1>
                <h6 style={{ color: "white", padding: "0", width: '30vw' }}>
                  Plan your dream adventure with ease! Our online booking system
                  lets you secure your spot in just a few clicks. Whether you're
                  exploring exotic destinations or unwinding on pristine
                  beaches, we make it simple and hassle-free. Book now and get
                  ready to create unforgettable memories!
                </h6>

              </div>
              
            </div>
            <section style={{paddingTop: '30px'}}>
                <button onClick={() =>navigate('/payment')} className="book-button" style={{ backgroundColor: "white", color: "#cf7d05", fontWeight: "bold", padding: "10px 20px", borderRadius: "5px", border: "none", cursor: "pointer" }}>Book Now</button>
            </section>
          </div>
        </div>
      </div>
      {/* Booking Start */}
      {/* Process Start */}
      {/* Process Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center pb-4 wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">
              Process
            </h6>
            <h1 className="mb-5">3 Easy Steps</h1>
          </div>
          <div className="row gy-5 gx-4 justify-content-center">
            {/* Step 1 */}
            <div
              className="col-lg-4 col-sm-6 text-center pt-4 wow fadeInUp"
              data-wow-delay="0.1s"
            >
              <div
                className="position-relative pt-5 pb-4 px-4"
                style={{ border: "2px solid #3f778c", borderRadius: "8px" }}
              >
                <div
                  className="d-inline-flex align-items-center justify-content-center rounded-circle position-absolute top-0 start-50 translate-middle shadow"
                  style={{
                    width: 100,
                    height: 100,
                    backgroundColor: "#3f778c",
                  }}
                >
                  <i className="fa fa-globe fa-3x text-white" />
                </div>
                <h5 className="mt-4">Choose A Destination</h5>
                <hr className="w-25 mx-auto bg-primary mb-1" />
                <hr className="w-50 mx-auto bg-primary mt-0" />
                <p className="mb-0">
                  Explore our curated selection of top destinations worldwide.
                  Choose your ideal location for a memorable and seamless travel
                  experience.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div
              className="col-lg-4 col-sm-6 text-center pt-4 wow fadeInUp"
              data-wow-delay="0.3s"
            >
              <div
                className="position-relative pt-5 pb-4 px-4"
                style={{ border: "2px solid #3f778c", borderRadius: "8px" }}
              >
                <div
                  className="d-inline-flex align-items-center justify-content-center rounded-circle position-absolute top-0 start-50 translate-middle shadow"
                  style={{
                    width: 100,
                    height: 100,
                    backgroundColor: "#3f778c",
                  }}
                >
                  <i className="fa fa-dollar-sign fa-3x text-white" />
                </div>
                <h5 className="mt-4">Pay Online</h5>
                <hr className="w-25 mx-auto bg-primary mb-1" />
                <hr className="w-50 mx-auto bg-primary mt-0" />
                <p className="mb-0">
                  Enjoy secure and hassle-free online payment options. Our
                  platform ensures a safe and efficient transaction process for
                  your bookings.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div
              className="col-lg-4 col-sm-6 text-center pt-4 wow fadeInUp"
              data-wow-delay="0.5s"
            >
              <div
                className="position-relative pt-5 pb-4 px-4"
                style={{ border: "2px solid #3f778c", borderRadius: "8px" }}
              >
                <div
                  className="d-inline-flex align-items-center justify-content-center rounded-circle position-absolute top-0 start-50 translate-middle shadow"
                  style={{
                    width: 100,
                    height: 100,
                    backgroundColor: "#3f778c",
                  }}
                >
                  <i className="fa fa-plane fa-3x text-white" />
                </div>
                <h5 className="mt-4">Fly Today</h5>
                <hr className="w-25 mx-auto bg-primary mb-1" />
                <hr className="w-50 mx-auto bg-primary mt-0" />
                <p className="mb-0">
                  Pack your bags and get ready to fly! Experience comfort and
                  convenience as you embark on your journey with our trusted
                  travel services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Packages;
