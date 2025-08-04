import React from "react";
import './Adventure.css';
import Reviews from "../components/Review";
import { useNavigate } from "react-router-dom";

// Ensure you style the page with this CSS file

const MalaysiaTrip = () => {
    const navigate = useNavigate();
    return (
        <div className="All-trip">
            <header className="headerAdventure" style={{ marginTop: "10%" }}>
                <h1 style={{ color: "#cf7d05", textAlign: "center", fontSize: "3em" }}>Discover Malaysia</h1>
                <p style={{ color: "white", textAlign: "center", fontSize: "1.4em" }}>Your dream adventure awaits in the land of wonders!</p>
            </header>

            <section className="overview" style={{ padding: "20px", borderRadius: "10px", margin: "20px" }}>
                <h2 className="overview-title">About the Trip</h2>

                <div className="overview-content">
                    <div className="overview-column">
                        <h3><strong>Malaysia Travel Guide</strong></h3>
                        <p><strong>Source:</strong> Departure from Beirut–Rafic Hariri International Airport </p>
                        <p><strong>Destination:</strong> Arrival at Langkawi International Airport (LGK)</p>
                        <p><strong>Date:</strong> July 15, 2025 - July 25, 2025</p>
                        <p><strong>Timing:</strong> Departure at 8:00 AM MYT, Arrival at 3:30 PM MYT (local time)</p>
                        <p><strong>Uniform:</strong> Comfortable travel attire; for temple visits, modest clothing that covers shoulders and knees.</p>
                    </div>

                    <div className="overview-column2">
                        <h3><strong>What is required</strong></h3>
                        <ul>
                            <li>Valid passport and visa (if required)</li>
                            <li>Lightweight and breathable clothing</li>
                            <li>Comfortable walking shoes</li>
                            <li>Travel-sized toiletries</li>
                            <li>Reusable water bottle</li>
                            <li>Sunscreen and insect repellent</li>
                            <li>Camera or smartphone for capturing memories</li>
                            <li>Power adapter for Malaysian outlets</li>
                        </ul>
                    </div>
                </div>

                <img
                    src="assets/img/beach21.jpg"
                    alt="Beautiful Malaysia Beach"
                    className="overview-image"
                    style={{ width: "100%", borderRadius: "10px", marginTop: "20px" }}
                />
            </section>
            <section className="video-section" style={{ color: "white", padding: "20px", margin: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
  <div style={{ flex: 1, paddingRight: "20px", textAlign: "left" }}>
    <h1 className="Location">Trip Location and Itinerary</h1>
    <p><strong>Step 1:</strong> Arrival at Kuala Lumpur International Airport (KUL)</p>
    <p><strong>Step 2:</strong> Visit the iconic Petronas Twin Towers and explore the city skyline</p>
    <p><strong>Step 3:</strong> Explore the Batu Caves and learn about Malaysian Hindu culture</p>
    <p><strong>Step 4:</strong> Travel to Penang to enjoy the island's vibrant food culture and heritage</p>
    <p><strong>Step 5:</strong> Discover Langkawi's beautiful beaches and natural parks</p>
    <p><strong>Step 6:</strong> Visit the UNESCO-listed George Town in Penang</p>
    <p><strong>Step 7:</strong> Explore the historical sites and tropical rainforest of Taman Negara</p>
  </div>
  <div style={{ flex: 2 }}>
    <iframe
      className="position-relative rounded w-100 h-100"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d622804.3078038229!2d98.9873355!3d4.210484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc295cefe9d30b%3A0xd9bfe31c625cd2d!2sMalaysia!5e0!3m2!1sen!2sus!4v1603794290143!5m2!1sen!2sus"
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
                                backgroundColor: "#3f778c", // Set background color from the beginning
                                color: "white",
                            }}
                                onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = "white";
                                    e.target.style.color = "#3f778c"; // Revert text color when hover ends
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = "#3f778c";
                                    e.target.style.color = "white"; // Revert text color when hover ends
                                }}
                            >
                                Visits to historic temples in Penang
                            </li>
                            <li style={{
                                padding: "10px 20px",
                                cursor: "pointer",
                                transition: "background-color 0.3s ease, color 0.3s ease",
                                borderRadius: "5px",
                                marginRight: "20px", backgroundColor: "#3f778c", // Set background color from the beginning
                                color: "white",
                            }}
                                onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = "white";
                                    e.target.style.color = "#3f778c"; // Change text color on hover
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = "#3f778c";
                                    e.target.style.color = "white"; // Revert text color when hover ends
                                }}>
                                Relaxing on the beaches of Langkawi
                            </li>
                            <li style={{
                                padding: "10px 20px",
                                cursor: "pointer",
                                transition: "background-color 0.3s ease, color 0.3s ease",
                                borderRadius: "5px",
                                marginRight: "20px", backgroundColor: "#3f778c", // Set background color from the beginning
                                color: "white",
                            }}
                                onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = "white";
                                    e.target.style.color = "#3f778c"; // Change text color on hover
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = "#3f778c";
                                    e.target.style.color = "white"; // Revert text color when hover ends
                                }}>
                                Trekking in the Cameron Highlands
                            </li>

                            <li style={{
                                padding: "10px 20px",
                                cursor: "pointer",
                                transition: "background-color 0.3s ease, color 0.3s ease",
                                borderRadius: "5px",
                                backgroundColor: "#3f778c", // Set background color from the beginning
                                color: "white",
                            }}
                                onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = "white";
                                    e.target.style.color = "#3f778c"; // Change text color on hover
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.backgroundColor = "#3f778c";
                                    e.target.style.color = "white"; // Revert text color when hover ends
                                }}>
                                Street food tours in Kuala Lumpur
                            </li>
                        </ul>
                    </div>
                </section>

                <section className="gallery" style={{ padding: "20px", margin: "20px" }}>
                    <div className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
                        <img src="assets/img/lang1.jpg" alt="Langkawi Beach" style={{ width: "100%", borderRadius: "10px" }} />
                        <img src="assets/img/temple21.jpg" alt="Penang Temple" style={{ width: "100%", borderRadius: "10px" }} />
                        <img src="assets/img/cam1.jpg" alt="Cameron Highlands" style={{ width: "100%", borderRadius: "10px" }} />
                        <img src="assets/img/food23.jpg" alt="Kuala Lumpur Street Food" style={{ width: "100%", borderRadius: "10px" }} />
                    </div>
                </section>
            </section>

            <section className="video-section" style={{ color: "#3f778c", padding: "20px", margin: "20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ flex: 1, paddingRight: "20px", textAlign: "left" }}>
                    <h2>GET A GLIMPSE OF<br />THIS ONE-OF-A KIND<br />ADVENTURE IN MALAYSIA</h2>
                </div>
                <div style={{ flex: 2 }}>
                    <iframe
                        width="100%"
                        height="500"
                        src="https://www.youtube.com/embed/8V7czbc0kxg" // Correct embed URL format
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ borderRadius: "10px", width: "100%" }}
                    ></iframe>
                </div>
            </section>

            <Reviews packageId={3} />

            <section className="booking" style={{ color: "white", padding: "10%", borderRadius: "10px", margin: "20px" }}>
                <h2>Book Your Trip Now</h2>
                <p>Secure your spot today and get ready for an unforgettable adventure.</p>
                <button onClick={() =>navigate('/payment')} className="book-button" style={{ backgroundColor: "white", color: "#cf7d05", fontWeight: "bold", padding: "10px 20px", borderRadius: "5px", border: "none", cursor: "pointer" }}>Book Now</button>
            </section>
        </div>
    );
};

export default MalaysiaTrip;
