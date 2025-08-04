import React from 'react';

export default function Footer() {
  return (
    <div>
      {/* Footer Start */}
      <div
        className="container-fluid bg-dark text-light footer pt-5 wow fadeIn text-center"
        data-wow-delay="0.1s"
      >
        <div className="container py-5">
          <div className="row g-5 justify-content-center">
            <div className="col-lg-3 col-md-6 d-flex flex-column align-items-center">
              <h4 className="text-white mb-3">Company</h4>
              <a className="btn btn-link" href="./About">About Us</a>
              <a className="btn btn-link" href="./Contact">Contact Us</a>
              <a className="btn btn-link" href="./PrivacyPolicy">Privacy Policy</a>
              <a className="btn btn-link" href="./TermsCondition">Terms &amp; Condition</a>
            </div>
            <div className="col-lg-3 col-md-6 d-flex flex-column align-items-center">
              <h4 className="text-white mb-3">Contact</h4>
              <p className="mb-2"><i className="fa fa-map-marker-alt me-3" />Lebanese University, Fanar, Lebanon</p>
              <p className="mb-2"><i className="fa fa-phone-alt me-3" />+961 71 362 548</p>
              <p className="mb-2"><i className="fa fa-envelope me-3" />info@touristofficials.com</p>
            </div>
            <div className="col-lg-3 col-md-6 d-flex flex-column align-items-center">
              <h4 className="text-white mb-3">Gallery</h4>
              <div className="row g-2 pt-2 justify-content-center">
                {["package-1.jpg", "package-2.jpg", "package-3.jpg", "package-2.jpg", "package-3.jpg", "package-1.jpg"].map((img, index) => (
                  <div className="col-4" key={index}>
                    <img className="img-fluid bg-light p-1" src={`assets/img/${img}`} alt="Gallery" />
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-3 col-md-6 d-flex flex-column align-items-center">
            <h4 className="text-white mb-3">Explore</h4>
              <p className="mb-2">Immerse yourself in unforgettable journeys, where every moment is crafted to perfection. From breathtaking landscapes to seamless services, we ensure your travels are filled with comfort, adventure, and lasting memories.</p>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="copyright text-center">
            <p>
              © <a className="border-bottom" href="#">touristofficials</a>, All Rights Reserved.
              Designed By <a className="border-bottom" href="">Tourist Company</a>
            </p>
          </div>
        </div>
      </div>
      {/* Footer End */}
    </div>
  );
}
