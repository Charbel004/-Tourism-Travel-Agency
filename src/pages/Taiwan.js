import React from "react";
import './Adventure.css';
import Reviews from "../components/Review";
import { useNavigate } from "react-router-dom";

const TaiwanTrip = () => {
  const navigate = useNavigate();
  return (
    <div className="All-trip">
      <header className="headerAdventure" style={{ marginTop: "10%" }}>
        <h1 style={{ color: "#cf7d05", textAlign: "center", fontSize: "3em" }}>Discover Taiwan</h1>
        <p style={{ color: "white", textAlign: "center", fontSize: "1.4em" }}>Your dream adventure awaits!</p>
      </header>

      <section className="overview" style={{ padding: "20px", borderRadius: "10px", margin: "20px" }}>
        <h2 className="overview-title">About the Trip</h2>

        <div className="overview-content">
          <div className="overview-column">
            <h3><strong>Taiwan Travel Guide</strong></h3>
            <p><strong>Source:</strong> Departure from Beirut–Rafic Hariri International Airport </p>
            <p><strong>Destination:</strong> Arrival at Taoyuan International Airport, Taipei (TPE)</p>
            <p><strong>Date:</strong> April 10, 2025 - April 20, 2025</p>
            <p><strong>Timing:</strong> Departure at 9:00 AM PST, Arrival at 5:00 PM CST (local time)</p>
            <p><strong>Uniform:</strong> Comfortable travel attire; modest clothing for temple visits is recommended.</p>
          </div>

          <div className="overview-column2">
            <h3><strong>What is required</strong></h3>
            <ul>
              <li>Valid passport and visa (if required)</li>
              <li>Light and comfortable clothing</li>
              <li>Walking shoes for city exploration</li>
              <li>Travel-sized toiletries</li>
              <li>Reusable water bottle</li>
              <li>Sunscreen and umbrella (for sun and rain protection)</li>
              <li>Camera or smartphone for photos</li>
              <li>Power adapter for Taiwanese outlets</li>
            </ul>
          </div>
        </div>

        <img
          src="assets/img/taiwan2.jpeg"
          alt="Beautiful Taiwan Scenery"
          className="overview-image"
          style={{ width: "100%", borderRadius: "10px", marginTop: "20px" }}
        />
      </section>

      <section className="video-section" style={{ color: "white", padding: "20px", margin: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: 1, paddingRight: "20px", textAlign: "left" }}>
          <h1 className="Location">Trip Location and Itinerary</h1>
          <p><strong>Step 1:</strong> Arrival at Taoyuan International Airport (TPE)</p>
          <p><strong>Step 2:</strong> Explore Taipei 101 and the National Palace Museum</p>
          <p><strong>Step 3:</strong> Visit Jiufen Old Street for traditional snacks and stunning views</p>
          <p><strong>Step 4:</strong> Travel to Sun Moon Lake for a relaxing boat tour</p>
          <p><strong>Step 5:</strong> Journey to Taroko Gorge for hiking and breathtaking landscapes</p>
          <p><strong>Step 6:</strong> Enjoy a hot spring bath in Beitou</p>
          <p><strong>Step 7:</strong> Night market experience at Shilin Night Market</p>
        </div>
        <div style={{ flex: 2 }}>
          <iframe
            className="position-relative rounded w-100 h-100"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d577674.6294628532!2d120.5827021!3d23.69781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x345ef226e97a4a7f%3A0x20c59b7d80592df2!2sTaiwan!5e0!3m2!1sen!2sus!4v1603794290143!5m2!1sen!2sus"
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
                Visits to Taipei 101 and National Palace Museum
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
                Scenic boat tour at Sun Moon Lake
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
                Hiking at Taroko Gorge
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
                Night market food tours
              </li>
            </ul>
          </div>
        </section>

        <section className="gallery" style={{ padding: "20px", margin: "20px" }}>
          <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
            <img src="assets/img/t101.jpg" alt="Taipei 101" style={{ width: "100%", borderRadius: "10px" }} />
            <img src="assets/img/jui.jpg" alt="Jiufen Old Street" style={{ width: "100%", borderRadius: "10px" }} />
            <img src="assets/img/gorge.jpg" alt="Taroko Gorge" style={{ width: "100%", borderRadius: "10px" }} />
            <img src="assets/img/lake.jpg" alt="Sun Moon Lake" style={{ width: "100%", borderRadius: "10px" }} />
          </div>
        </section>
      </section>

      <section className="video-section" style={{ color: "green", padding: "20px", margin: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: 1, paddingRight: "20px", textAlign: "left" }}>
          <h2>GET A GLIMPSE OF<br />THIS ONE-OF-A-KIND<br />ADVENTURE IN TAIWAN</h2>
        </div>
        <div style={{ flex: 2 }}>
          <iframe
            width="100%"
            height="500"
            src="https://www.youtube.com/embed/e_WRJzk22pE"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ borderRadius: "10px", width: "100%" }}
          ></iframe>
        </div>
      </section>

      <Reviews packageId={4} />

      <section className="booking" style={{ color: "white", padding: "10%", borderRadius: "10px", margin: "20px" }}>
        <h2>Book Your Trip Now</h2>
        <p>Secure your spot today and get ready for an unforgettable adventure.</p>
        <button onClick={() =>navigate('/payment')} className="book-button" style={{ backgroundColor: "white", color: "#cf7d05", fontWeight:"bold" , padding: "10px 20px", borderRadius: "5px", border: "none", cursor: "pointer" }}>Book Now</button>
      </section> 

     

    </div>
  );
};

export default TaiwanTrip;
