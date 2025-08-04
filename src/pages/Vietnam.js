import React from "react";
import './Adventure.css';
import Reviews from "../components/Review";
import { useNavigate } from "react-router-dom";

const VietnamTrip = () => {

  const navigate = useNavigate();
  return (
    <div className="All-trip">
      <header className="headerAdventure" style={{ marginTop: "10%" }}>
        <h1 style={{ color: "#cf7d05", textAlign: "center", fontSize: "3em" }}>Discover Vietnam</h1>
        <p style={{ color: "white", textAlign: "center", fontSize: "1.4em" }}>Your unforgettable journey awaits!</p>
      </header>

      <section className="overview" style={{ padding: "20px", borderRadius: "10px", margin: "20px" }}>
        <h2 className="overview-title">About the Trip</h2>

        <div className="overview-content">
          <div className="overview-column">
            <h3><strong>Vietnam Travel Guide</strong></h3>
            <p><strong>Source:</strong> Departure from Beirut–Rafic Hariri International Airport </p>
            <p><strong>Destination:</strong> Arrival at Noi Bai International Airport, Hanoi (HAN)</p>
            <p><strong>Date:</strong> June 10, 2025 - June 20, 2025</p>
            <p><strong>Timing:</strong> Departure at 9:00 AM PST, Arrival at 6:00 PM ICT (local time)</p>
            <p><strong>Uniform:</strong> Comfortable travel attire; modest clothing for cultural sites.</p>
          </div>

          <div className="overview-column2">
            <h3><strong>What is required</strong></h3>
            <ul>
              <li>Valid passport and visa</li>
              <li>Light and breathable clothing</li>
              <li>Comfortable walking shoes</li>
              <li>Travel-sized toiletries</li>
              <li>Reusable water bottle</li>
              <li>Sunscreen and insect repellent</li>
              <li>Camera or smartphone for capturing memories</li>
              <li>Power adapter for Vietnamese outlets</li>
            </ul>
          </div>
        </div>

        <img
          src="assets/img/beach31.jpg"
          alt="Stunning Beach in Vietnam"
          className="overview-image"
          style={{ width: "100%", borderRadius: "10px", marginTop: "20px" }}
        />
      </section>

      <section className="video-section" style={{ color: "white", padding: "20px", margin: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: 1, paddingRight: "20px", textAlign: "left" }}>
          <h1 className="Location">Trip Location and Itinerary</h1>
          <p><strong>Step 1:</strong> Arrival at Noi Bai International Airport (HAN)</p>
          <p><strong>Step 2:</strong> Explore Hanoi's Old Quarter and Hoan Kiem Lake</p>
          <p><strong>Step 3:</strong> Visit Halong Bay for a boat tour of the limestone islands</p>
          <p><strong>Step 4:</strong> Travel to Hue to discover the Imperial City</p>
          <p><strong>Step 5:</strong> Experience the lantern-lit streets of Hoi An</p>
          <p><strong>Step 6:</strong> Relax on the beaches of Da Nang</p>
          <p><strong>Step 7:</strong> Explore Ho Chi Minh City and the Cu Chi Tunnels</p>
        </div>
        <div style={{ flex: 2 }}>
          <iframe
            className="position-relative rounded w-100 h-100"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6264928.213176218!2d103.4432792!3d14.058324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135abc0ed69f493%3A0x7a251ee9208b2e97!2sVietnam!5e0!3m2!1sen!2sus!4v1603794290143!5m2!1sen!2sus"
            frameBorder={0}
            style={{ minHeight: 500, border: 0 }}
            allowFullScreen=""
            aria-hidden="false"
            tabIndex={0}
          />
        </div>
      </section>

      <section className="all-sections" style={{ backgroundColor: "white", padding: "20px", borderRadius: "10px", margin: "20px" }}>

        <section className="what-to-expect" style={{ color: "#3f778c", padding: "20px", margin: "20px" }}>
          <h1>What to Expect</h1>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <ul style={{
              listStyleType: "none",
              padding: "0",
              display: "flex",
              justifyContent: "space-around",
              margin: "0",
            }}>
              <li style={{
                padding: "10px 20px",
                cursor: "pointer",
                transition: "background-color 0.3s ease, color 0.3s ease",
                borderRadius: "5px",
                marginRight: "20px",
                backgroundColor: "#3f778c",
                color: "white",
              }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "white";
                  e.target.style.color = "#3f778c";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#3f778c";
                  e.target.style.color = "white";
                }}>
                Cruises on Halong Bay
              </li>
              <li style={{
                padding: "10px 20px",
                cursor: "pointer",
                transition: "background-color 0.3s ease, color 0.3s ease",
                borderRadius: "5px",
                marginRight: "20px",
                backgroundColor: "#3f778c",
                color: "white",
              }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "white";
                  e.target.style.color = "#3f778c";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#3f778c";
                  e.target.style.color = "white";
                }}>
                Lantern-lit streets in Hoi An
              </li>
              <li style={{
                padding: "10px 20px",
                cursor: "pointer",
                transition: "background-color 0.3s ease, color 0.3s ease",
                borderRadius: "5px",
                marginRight: "20px",
                backgroundColor: "#3f778c",
                color: "white",
              }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "white";
                  e.target.style.color = "#3f778c";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#3f778c";
                  e.target.style.color = "white";
                }}>
                Visits to Imperial City in Hue
              </li>

              <li style={{
                padding: "10px 20px",
                cursor: "pointer",
                transition: "background-color 0.3s ease, color 0.3s ease",
                borderRadius: "5px",
                backgroundColor: "#3f778c",
                color: "white",
              }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "white";
                  e.target.style.color = "#3f778c";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#3f778c";
                  e.target.style.color = "white";
                }}>
                Exploring vibrant markets in Hanoi
              </li>
            </ul>
          </div>
        </section>

        <section className="gallery" style={{ padding: "20px", margin: "20px" }}>
          <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
            <img src="assets/img/bay.jpg" alt="Halong Bay" style={{ width: "100%", borderRadius: "10px" }} />
            <img src="assets/img/city2.png" alt="Hoi An Lanterns" style={{ width: "100%", borderRadius: "10px" }} />
            <img src="assets/img/hue.jpg" alt="Hue Imperial City" style={{ width: "100%", borderRadius: "10px" }} />
            <img src="assets/img/beach32.jpg" alt="Da Nang Beach" style={{ width: "100%", borderRadius: "10px" }} />
          </div>
        </section>
      </section>

      <section className="video-section" style={{ color: "green", padding: "20px", margin: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: 1, paddingRight: "20px", textAlign: "left" }}>
          <h2>GET A GLIMPSE OF<br />THIS ONE-OF-A KIND<br />ADVENTURE IN VIETNAM</h2>
        </div>
        <div style={{ flex: 2 }}>
          <iframe
            width="100%"
            height="500"
            src="https://www.youtube.com/embed/z2LcdJ-cVCM"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ borderRadius: "10px", width: "100%" }}
          ></iframe>
        </div>
      </section>

      <Reviews packageId={6} />

      <section className="booking" style={{ color: "white", padding: "10%", borderRadius: "10px", margin: "20px" }}>
        <h2>Book Your Trip Now</h2>
        <p>Secure your spot today and immerse yourself in the beauty of Vietnam.</p>
        <button onClick={() =>navigate('/payment')} className="book-button" style={{ backgroundColor: "white", color: "#cf7d05", fontWeight: "bold", padding: "10px 20px", borderRadius: "5px", border: "none", cursor: "pointer" }}>Book Now</button>
      </section>
    </div>
  );
};


export default VietnamTrip;
