import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Header({ user, handleLogout}) {


  return (
    <div>
      {/* Topbar Start */}
      <div className="container-fluid bg-dark px-5 d-none d-lg-block">
        <div className="row gx-0">
          <div className="col-lg-8 text-center text-lg-start mb-2 mb-lg-0">
            <div
              className="d-inline-flex align-items-center"
              style={{ height: 45 }}
            >
              <small className="me-3 text-light">
                <i className="fa fa-map-marker-alt me-2" />
                Lebanese University, Fanar, Lebanon
              </small>
              <small className="me-3 text-light">
                <i className="fa fa-phone-alt me-2" />
                +961 71 362 548
              </small>
              <small className="text-light">
                <i className="fa fa-envelope-open me-2" />
                info@touristofficials.com
              </small>
            </div>
          </div>
          <div className="col-lg-4 text-center text-lg-end">
            <div
              className="d-inline-flex align-items-center"
              style={{ height: 45 }}
            >
              <a
                className="btn btn-sm btn-outline-light btn-sm-square rounded-circle me-2"
                to=""
              >
                <i className="fab fa-twitter fw-normal" />
              </a>
              <a
                className="btn btn-sm btn-outline-light btn-sm-square rounded-circle me-2"
                to=""
              >
                <i className="fab fa-facebook-f fw-normal" />
              </a>
              <a
                className="btn btn-sm btn-outline-light btn-sm-square rounded-circle me-2"
                to=""
              >
                <i className="fab fa-linkedin-in fw-normal" />
              </a>
              <a
                className="btn btn-sm btn-outline-light btn-sm-square rounded-circle me-2"
                to=""
              >
                <i className="fab fa-instagram fw-normal" />
              </a>
              <a
                className="btn btn-sm btn-outline-light btn-sm-square rounded-circle"
                to=""
              >
                <i className="fab fa-youtube fw-normal" />
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Topbar End */}

      {/* Navbar & Hero Start */}
      <div className="container-fluid position-relative p-0">
        <nav className="navbar navbar-expand-lg navbar-light px-4 px-lg-5 py-3 py-lg-0">
          <Link to="/" className="navbar-brand p-0">
            <h1 className="text-primary m-0 Touristlogo">
              <i className="fa fa-map-marker-alt me-3" />
              Tourist
            </h1>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
          >
            <span className="fa fa-bars" />
          </button>
          <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto py-0">
              <Link to="/" className="nav-item nav-link">
                Home
              </Link>
              <Link to="/About" className="nav-item nav-link">
                About
              </Link>
              <Link to="/Services" className="nav-item nav-link">
                Services
              </Link>
              <Link to="/Packages" className="nav-item nav-link">
                Packages
              </Link>
              <Link to="/products" className="nav-item nav-link">
                Products
              </Link>
              <Link to="/Contact" className="nav-item nav-link">
                Contact
              </Link>
              <Link to="/Payment" className="nav-item nav-link">
                Booking
              </Link>
            </div>
            <Link
              to="/PaymentList"
              className="btn btn-primary rounded-pill py-2 px-4 registerheaderbutton"
            >
              List
            </Link>

            {/* Conditionally render Login or Username */}
            {!user ? (
              <Link
                to="/authscreen"
                className="btn btn-outline-white rounded-pill py-2 mx-2 px-4 login-btn"
              >
                Login
              </Link>
            ) : (
              <>
                <div className="tooltip-container">
                  <button
                    className="btn btn-outline-white rounded-pill py-2 mx-2 px-4 login-btn"
                    onClick={handleLogout}
                  >
                    {user.Username}
                  </button>
                  <span className="tooltip-text">Click to logout</span>
                </div>
              </>
            )}
          </div>
        </nav>
      </div>
      {/* Navbar & Hero End */}
    </div>
  );
}

export default Header;
