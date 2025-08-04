import React from "react";
import './Adventure.css';
import Reviews from "../components/Review";
import { useNavigate } from "react-router-dom";

const ChinaTrip = () => {
  const navigate = useNavigate();
  return (
    <div className="All-trip">
      <header className="headerAdventure" style={{ marginTop: "10%" }}>
        <h1 style={{ color: "#cf7d05", textAlign: "center", fontSize: "3em" }}>Discover China</h1>
        <p style={{ color: "white", textAlign: "center", fontSize: "1.4em" }}>Your dream adventure awaits!</p>
      </header>

      <section className="overview" style={{ padding: "20px", borderRadius: "10px", margin: "20px" }}>
        <h2 className="overview-title">About the Trip</h2>

        <div className="overview-content">
          <div className="overview-column">
            <h3><strong>China Travel Guide</strong></h3>
            <p><strong>Source:</strong> Departure from Beirut–Rafic Hariri International Airport </p>
            <p><strong>Destination:</strong> Arrival at Beijing Capital International Airport (PEK)</p>
            <p><strong>Date:</strong> August 10, 2025 - August 20, 2025</p>
            <p><strong>Timing:</strong> Departure at 10:00 AM PST, Arrival at 3:00 PM CST (local time)</p>
            <p><strong>Uniform:</strong> Comfortable travel attire; dress code for historic sites includes modest clothing.</p>
          </div>

          <div className="overview-column2">
            <h3><strong>What is required</strong></h3>
            <ul>
              <li>Valid passport and visa</li>
              <li>Layered clothing for varied weather</li>
              <li>Comfortable walking shoes</li>
              <li>Travel-sized toiletries</li>
              <li>Reusable water bottle</li>
              <li>Sunscreen and hat</li>
              <li>Camera or smartphone for capturing memories</li>
              <li>Power adapter for Chinese outlets</li>
            </ul>
          </div>
        </div>

        <img
          src="assets/img/wall.jpg"
          alt="The Great Wall of China"
          className="overview-image"
          style={{ width: "100%", borderRadius: "10px", marginTop: "20px" }}
        />
      </section>

      <section className="video-section" style={{ color: "white", padding: "20px", margin: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: 1, paddingRight: "20px", textAlign: "left" }}>
          <h1 className="Location">Trip Location and Itinerary</h1>
          <p><strong>Step 1:</strong> Arrival at Beijing Capital International Airport (PEK)</p>
          <p><strong>Step 2:</strong> Visit the Forbidden City and Tiananmen Square</p>
          <p><strong>Step 3:</strong> Explore the Great Wall of China at Mutianyu</p>
          <p><strong>Step 4:</strong> Travel to Xi'an to see the Terracotta Warriors</p>
          <p><strong>Step 5:</strong> Cruise the Yangtze River and enjoy scenic views</p>
          <p><strong>Step 6:</strong> Visit Shanghai's Bund and Yu Garden</p>
          <p><strong>Step 7:</strong> End the journey in Chengdu to see giant pandas</p>
        </div>
        <div style={{ flex: 2 }}>
          <iframe
            className="position-relative rounded w-100 h-100"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13727702.781556297!2d90.58567958070167!3d35.86166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x35f9be1b26b1d431%3A0x49b7dbb80263f55c!2sChina!5e0!3m2!1sen!2sus!4v1603794290143!5m2!1sen!2sus"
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
              }}
            >
              Explore ancient landmarks in Beijing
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
              }}
            >
              Walk along the Great Wall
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
              }}
            >
              Experience local cuisine and markets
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
              }}
            >
              Visit giant pandas in Chengdu
            </li>
          </ul>
        </div>
      </section>
      

      <section className="gallery" style={{ padding: "20px", margin: "20px" }}>
        <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
          <img src="assets/img/city.jpg" alt="Forbidden City" style={{ width: "100%", borderRadius: "10px" }} />
          <img src="assets/img/warriors.jpg" alt="Terracotta Warriors" style={{ width: "100%", borderRadius: "10px" }} />
          <img src="assets/img/cruise.jpg" alt="Yangtze River Cruise" style={{ width: "100%", borderRadius: "10px" }} />
          <img src="assets/img/panda.jpg" alt="Giant Pandas" style={{ width: "100%", borderRadius: "10px" }} />
        </div>
      </section>
      </section>
      <section className="video-section" style={{ color: "green", padding: "20px", margin: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: 1, paddingRight: "20px", textAlign: "left" }}>
          <h2>GET A GLIMPSE OF<br />THIS ONE-OF-A KIND<br />ADVENTURE IN THAILAND</h2>
        </div>
        <div style={{ flex: 2 }}>
          <iframe
            width="100%"
            height="500"
            src="https://www.youtube.com/embed/FucsrQjSBX4"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ borderRadius: "10px", width: "100%" }}
          ></iframe>
        </div>
      </section>

      <Reviews packageId={5} />

      <section className="booking" style={{ color: "white", padding: "10%", borderRadius: "10px", margin: "20px" }}>
        <h2>Book Your Trip Now</h2>
        <p>Secure your spot today and get ready for an unforgettable adventure.</p>
        <button onClick={() =>navigate('/payment')} className="book-button" style={{ backgroundColor: "white", color: "#cf7d05", fontWeight: "bold", padding: "10px 20px", borderRadius: "5px", border: "none", cursor: "pointer" }}>Book Now</button>
      </section>
    </div>
  );
};

export default ChinaTrip;
