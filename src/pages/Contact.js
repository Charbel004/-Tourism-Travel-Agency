import React from 'react';
import './App.css';
import './Adventure.css';

function Contact() {
  return (
    <div style={{ overflowX: 'hidden', width: '100%' }}>
      <div className="container-fluid bg-primary py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row justify-content-center py-5">
            <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
              <h1 className="display-3 text-white animated slideInDown">
                Contact Us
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
                    Contact
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>
      {/* Contact Start */}
      <div
        className="py-5"
        style={{
          width: "100%",
          margin: "0 auto",
          padding: "0 5%",
          backgroundColor: "#f8f9fa",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h6 className="section-title bg-white text-primary px-3">
            Contact Us
          </h6>
          <h1 className="mb-5">Contact For Any Query</h1>
        </div>
        <div
          className="row g-4"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <div
            className="col-lg-4 col-md-6"
            style={{
              maxWidth: "500px",
              flex: "1",
              minWidth: "300px",
              padding: "10px",
            }}
          >
            <h5>Get In Touch</h5>
            <p>
              We would be delighted to hear from you. Please feel free to reach
              out with any inquiries or feedback, and our team will get back to
              you as soon as possible.
            </p>
            <div className="d-flex align-items-center mb-4">
              <div
                className="d-flex align-items-center justify-content-center bg-primary"
                style={{ width: 50, height: 50 }}
              >
                <i className="fa fa-map-marker-alt text-white" />
              </div>
              <div className="ms-3">
                <h5 className="text-primary">Office</h5>
                <p>Lebanese University, Fanar, Lebanon</p>
              </div>
            </div>
            <div className="d-flex align-items-center mb-4">
              <div
                className="d-flex align-items-center justify-content-center bg-primary"
                style={{ width: 50, height: 50 }}
              >
                <i className="fa fa-phone-alt text-white" />
              </div>
              <div className="ms-3">
                <h5 className="text-primary">Mobile</h5>
                <p>+961 71 362 548</p>
              </div>
            </div>
            <div className="d-flex align-items-center">
              <div
                className="d-flex align-items-center justify-content-center bg-primary"
                style={{ width: 50, height: 50 }}
              >
                <i className="fa fa-envelope-open text-white" />
              </div>
              <div className="ms-3">
                <h5 className="text-primary">Email</h5>
                <p>info@touristofficials.com</p>
              </div>
            </div>
          </div>
          <div
            className="col-lg-4 col-md-6"
            style={{
              maxWidth: "600px",
              flex: "1",
              minWidth: "300px",
              padding: "10px",
            }}
          >
            <iframe
              className="rounded w-100"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3526.633787309278!2d35.563879!3d33.879315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151f3d87d88611ed%3A0x2850906ca23046bb!2sLebanese%20University%20-%20Faculty%20Of%20Sciences%20II!5e0!3m2!1sen!2slb!4v1682041968452!5m2!1sen!2slb"
              frameBorder={0}
              style={{ minHeight: "300px", width: "100%", border: "0" }}
              allowFullScreen=""
              aria-hidden="false"
              tabIndex={0}
            />
          </div>
        </div>
      </div>
      {/* Contact End */}
    </div>
  );
};

export default Contact;
