import React from 'react'
import './App.css'

export default function Home() {
  return (
    <div>
      <div className="video-container">
        <video autoPlay loop muted className="background-video">
          <source src="./assets/videos/The Breathtaking Beauty of Nature .mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="container-fluid py-5 mb-5">
          <div className="container py-5">
            <div className="row justify-content-center py-5">
              <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
                <h1 className="display-3 text-white pt-5 mb-3 animated slideInDown">
                  We strive to take you out of the ordinary!
                </h1>
                <p className="fs-4 text-white mb-4 animated slideInDown">
                  Your Adventures starts here , we serve adventures!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Start */}
      {/* About Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5">
            <div
              className="col-lg-6 wow fadeInUp"
              data-wow-delay="0.1s"
              style={{ minHeight: 400 }}
            >
              <div className="position-relative h-100">
                <img
                  className="img-fluid position-absolute w-100 h-100"
                  src="assets/img/Sexy.jpg"
                  alt=""
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
            <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
              <h6 className="section-title bg-white text-start text-primary pe-3">
                About Us
              </h6>
              <h1 className="mb-4">
                Welcome to <span className="text-primary">Tourist</span>
              </h1>
              <p className="mb-4">
                At Tourist, we specialize in delivering high-end, personalized travel services designed to create unique, enriching experiences. We are committed to making your journey seamless, comfortable, and unforgettable.
              </p>
              <p className="mb-4">
                With years of expertise in crafting curated travel experiences, our team works closely with you to ensure your every need is met. From luxury accommodations to personalized itineraries, we aim to exceed your expectations at every step of your journey.
              </p>
              <div className="row gy-2 gx-4 mb-4">
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2" />
                    Exclusive First Class Flights
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2" />
                    Handpicked, Luxurious Hotels
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2" />5-Star Accommodations
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2" />
                    Latest Model Vehicles for Comfort
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2" />
                    Curated City Tours & Experiences
                  </p>
                </div>
                <div className="col-sm-6">
                  <p className="mb-0">
                    <i className="fa fa-arrow-right text-primary me-2" />
                    Round-the-Clock Support
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>


      {/* Service Start */}
      {/* Service Start */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">
              Services
            </h6>
            <h1 className="mb-5">Our Services</h1>
          </div>
          <div className="row g-4">
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-plane text-primary mb-4" />
                  <h5>WorldWide Tours</h5>
                  <p>
                    We offer an extensive selection of worldwide tours to the most beautiful destinations.
                    Our packages include guided tours with top-rated experiences.
                    Whether you’re looking for adventure or relaxation, we have something for everyone.
                    Let us help you explore the world with comfort and ease.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-building text-primary mb-4" />
                  <h5>Hotel Reservation</h5>
                  <p>
                    We provide a range of hotel booking options for your convenience.
                    Choose from luxury resorts, boutique hotels, or budget-friendly accommodations.
                    Our team ensures that each hotel is carefully selected for its quality and location.
                    You’ll enjoy a comfortable stay wherever your journey takes you.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.5s">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-map-marker-alt text-primary mb-4" />
                  <h5>Travel Guides</h5>
                  <p>
                    Our expert travel guides will enhance your travel experience with insider knowledge.
                    From historical landmarks to hidden gems, we know the best spots to visit.
                    Let our guides take you on unforgettable adventures.
                    They’ll provide you with local insights to make your trip even more special.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.7s">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-car text-primary mb-4" />
                  <h5>Transportation Services</h5>
                  <p>
                    Our transportation services offer you flexibility and comfort during your travels.
                    From private cars to group buses, we cater to all your transport needs.
                    Enjoy a smooth and stress-free journey with our reliable services.
                    Whether for a short trip or a long adventure, we have the perfect solution.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-ticket-alt text-primary mb-4" />
                  <h5>Tour Bookings</h5>
                  <p>
                    We offer a range of pre-booked tours for popular tourist destinations.
                    Our tour packages are designed to provide the best experiences at competitive prices.
                    Whether you prefer a cultural or adventure tour, we have something for everyone.
                    All bookings are managed to ensure seamless travel with experienced guides.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-umbrella text-primary mb-4" />
                  <h5>Travel Insurance</h5>
                  <p>
                    Protect your trip with comprehensive travel insurance options.
                    We offer coverage for flight cancellations, medical emergencies, and lost luggage.
                    Our travel insurance is designed to give you peace of mind throughout your journey.
                    Travel stress-free knowing that you’re covered by trusted insurance providers.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.5s">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-suitcase text-primary mb-4" />
                  <h5>Luggage Assistance</h5>
                  <p>
                    We offer luggage assistance to help you carry your bags through airports and hotels.
                    Our team ensures your luggage is handled safely and efficiently.
                    This service is designed to make your travel experience smoother and more comfortable.
                    With our luggage assistance, you won’t have to worry about heavy bags.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.7s">
              <div className="service-item rounded pt-3">
                <div className="p-4">
                  <i className="fa fa-3x fa-compass text-primary mb-4" />
                  <h5>Custom Travel Planning</h5>
                  <p>
                    Our team of experts will help you plan your ideal travel itinerary.
                    From choosing destinations to booking accommodations, we cover all details.
                    We offer tailored travel solutions based on your preferences and interests.
                    Let us craft the perfect trip designed just for you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Service End */}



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
            {/* Package 1 */}
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
              <div className="package-item">
                <div className="overflow-hidden">
                  <img className="img-fluid" src="assets/img/package-1.jpg" alt="" />
                </div>
                <div className="d-flex border-bottom">
                  <small className="flex-fill text-center border-end py-2">
                    <i className="fa fa-map-marker-alt text-primary me-2" />
                    Thailand
                  </small>
                  <small className="flex-fill text-center border-end py-2">
                    <i className="fa fa-calendar-alt text-primary me-2" />3 days
                  </small>
                  <small className="flex-fill text-center py-2">
                    <i className="fa fa-user text-primary me-2" />2 Person
                  </small>
                </div>
                <div className="text-center p-4">
                  <h3 className="mb-0">$149.00</h3>
                  <div className="mb-3">
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                  </div>
                  <p>
                    A land of golden temples, pristine beaches, and rich cultural heritage waiting to be explored.
                  </p>
                  <div className="d-flex justify-content-center mb-2">
                    <a
                      href="Thailand"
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

            {/* Package 2 */}
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
              <div className="package-item">
                <div className="overflow-hidden">
                  <img className="img-fluid" src="assets/img/package-2.jpg" alt="" />
                </div>
                <div className="d-flex border-bottom">
                  <small className="flex-fill text-center border-end py-2">
                    <i className="fa fa-map-marker-alt text-primary me-2" />
                    Indonesia
                  </small>
                  <small className="flex-fill text-center border-end py-2">
                    <i className="fa fa-calendar-alt text-primary me-2" />3 days
                  </small>
                  <small className="flex-fill text-center py-2">
                    <i className="fa fa-user text-primary me-2" />2 Person
                  </small>
                </div>
                <div className="text-center p-4">
                  <h3 className="mb-0">$139.00</h3>
                  <div className="mb-3">
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                  </div>
                  <p>
                    A paradise of breathtaking islands, ancient temples, and rich traditions.
                  </p>
                  <div className="d-flex justify-content-center mb-2">
                    <a
                      href="Indonesia"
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

            {/* Package 3 */}
            <div className="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
              <div className="package-item">
                <div className="overflow-hidden">
                  <img className="img-fluid" src="assets/img/package-3.jpg" alt="" />
                </div>
                <div className="d-flex border-bottom">
                  <small className="flex-fill text-center border-end py-2">
                    <i className="fa fa-map-marker-alt text-primary me-2" />
                    Malaysia
                  </small>
                  <small className="flex-fill text-center border-end py-2">
                    <i className="fa fa-calendar-alt text-primary me-2" />3 days
                  </small>
                  <small className="flex-fill text-center py-2">
                    <i className="fa fa-user text-primary me-2" />4 Person
                  </small>
                </div>
                <div className="text-center p-4">
                  <h3 className="mb-0">$189.00</h3>
                  <div className="mb-3">
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                    <small className="fa fa-star text-primary" />
                  </div>
                  <p>
                    A vibrant blend of modern cities, lush rainforests, and diverse cultural heritage.
                  </p>
                  <div className="d-flex justify-content-center mb-2">
                    <a
                      href="Malaysia"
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
          </div>
        </div>
      </div>

      {/* Package End */}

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
                  style={{ width: 100, height: 100, backgroundColor: "#3f778c" }}
                >
                  <i className="fa fa-globe fa-3x text-white" />
                </div>
                <h5 className="mt-4">Choose A Destination</h5>
                <hr className="w-25 mx-auto bg-primary mb-1" />
                <hr className="w-50 mx-auto bg-primary mt-0" />
                <p className="mb-0">
                  Explore our curated selection of top destinations worldwide. Choose your ideal location for a memorable and seamless travel experience.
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
                  style={{ width: 100, height: 100, backgroundColor: "#3f778c" }}
                >
                  <i className="fa fa-dollar-sign fa-3x text-white" />
                </div>
                <h5 className="mt-4">Pay Online</h5>
                <hr className="w-25 mx-auto bg-primary mb-1" />
                <hr className="w-50 mx-auto bg-primary mt-0" />
                <p className="mb-0">
                  Enjoy secure and hassle-free online payment options. Our platform ensures a safe and efficient transaction process for your bookings.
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
                  style={{ width: 100, height: 100, backgroundColor: "#3f778c" }}
                >
                  <i className="fa fa-plane fa-3x text-white" />
                </div>
                <h5 className="mt-4">Fly Today</h5>
                <hr className="w-25 mx-auto bg-primary mb-1" />
                <hr className="w-50 mx-auto bg-primary mt-0" />
                <p className="mb-0">
                  Pack your bags and get ready to fly! Experience comfort and convenience as you embark on your journey with our trusted travel services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>


      <div className="container-xxl py-5">
        <div className="container">
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">
              Products
            </h6>
            <h1 className="mb-5">Travel Essentials</h1>
          </div>

          <div className="product-list">
            <div className="product-card">
              <img
                src="assets/img/back4.jpg"
                alt="Travel Backpack"
                style={{ width: "70%", borderRadius: "8px" }}
              />
              <h3 className="product-name">Thailand Adventure Backpack</h3>
              <p className="product-description">
                Perfect for hiking and exploring Thailand’s jungle trails.
              </p>
            </div>

            <div className="product-card">
              <img
                src="assets/img/phuket6.jpg"
                alt="Travel Pillow"
                style={{ width: "70%", borderRadius: "8px" }}
              />
              <h3 className="product-name">Phuket Beach Hat</h3>
              <p className="product-description">
                Stylish and protective for sunny days in Phuket.
              </p>
            </div>

            <div className="product-card">
              <img
                src="assets/img/adapter.jpg"
                alt="Portable Charger"
                style={{ width: "70%", borderRadius: "8px" }}
              />
              <h3 className="product-name">Singapore Travel Adapter</h3>
              <p className="product-description">
                Essential for your electrical gadgets while traveling in Southeast Asia.
              </p>
            </div>
          </div>

          {/* Button Section */}
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <a
              href="/products" // Change this URL to your actual product page
              className="product-button"
              style={{
                display: "inline-block",
                padding: "12px 24px",
                backgroundColor: "#cf7d05", // Default background color
                color: "white", // Default text color
                textDecoration: "none",
                border: "2px solid transparent", // Transparent border by default
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "bold",
                transition: "all 0.3s", // Smooth transition for hover effect
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "white";
                e.target.style.color = "#cf7d05";
                e.target.style.border = "2px solid #cf7d05";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "#cf7d05";
                e.target.style.color = "white";
                e.target.style.border = "2px solid transparent";
              }}
            >
              View All Products
            </a>
          </div>

        </div>
      </div>

      );



      {/* Process Start */}
      <div className="container-xxl py-5" style={{ display: "flex", justifyContent: "center" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
            <h6 className="section-title bg-white text-center text-primary px-3">
              Travel Guide
            </h6>
            <h1 className="mb-5">Meet Our Guide</h1>
          </div>
          <div className="row g-4" style={{ display: "flex", justifyContent: "center" }}>
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s" style={{ margin: "0 auto" }}>
              <div className="team-item">
                <div className="overflow-hidden">
                  <img className="img-fluid" src="assets/img/coco8.jpg" alt="" />
                </div>
                <div
                  className="position-relative d-flex justify-content-center"
                  style={{ marginTop: "-19px" }}
                >
                  <a className="btn btn-square mx-1" href="">
                    <i className="fab fa-facebook-f" />
                  </a>
                  <a className="btn btn-square mx-1" href="">
                    <i className="fab fa-twitter" />
                  </a>
                  <a className="btn btn-square mx-1" href="">
                    <i className="fab fa-instagram" />
                  </a>
                </div>
                <div className="text-center p-4">
                  <h5 className="mb-0">Carlos Mouawad</h5>
                  <small>Instructor</small>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s" style={{ margin: "0 auto" }}>
              <div className="team-item">
                <div className="overflow-hidden">
                  <img className="img-fluid" src="assets/img/Antoun.jpg" alt="" />
                </div>
                <div
                  className="position-relative d-flex justify-content-center"
                  style={{ marginTop: "-19px" }}
                >
                  <a className="btn btn-square mx-1" href="">
                    <i className="fab fa-facebook-f" />
                  </a>
                  <a className="btn btn-square mx-1" href="">
                    <i className="fab fa-twitter" />
                  </a>
                  <a className="btn btn-square mx-1" href="">
                    <i className="fab fa-instagram" />
                  </a>
                </div>
                <div className="text-center p-4">
                  <h5 className="mb-0">Charbel Antoun</h5>
                  <small>Management</small>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s" style={{ margin: "0 auto" }}>
              <div className="team-item">
                <div className="overflow-hidden">
                  <img className="img-fluid" src="assets/img/nassar2.jpg" alt="" />
                </div>
                <div
                  className="position-relative d-flex justify-content-center"
                  style={{ marginTop: "-19px" }}
                >
                  <a className="btn btn-square mx-1" href="">
                    <i className="fab fa-facebook-f" />
                  </a>
                  <a className="btn btn-square mx-1" href="">
                    <i className="fab fa-twitter" />
                  </a>
                  <a className="btn btn-square mx-1" href="">
                    <i className="fab fa-instagram" />
                  </a>
                </div>
                <div className="text-center p-4">
                  <h5 className="mb-0">Charbel Bou Nassar</h5>
                  <small>Tech Support</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  )
}
