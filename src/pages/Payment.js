import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const PaymentForm = ({ user, isLoggedIn }) => {
  const navigate = useNavigate();

  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("Thailand");
  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingCancelled, setBookingCancelled] = useState(false);
  const [packageId, setPackageId] = useState(1);
  const [packagePrice, setPackagePrice] = useState("$139.00");


  const handleCardNumberChange = (e) => {
    const value = e.target.value;
    if (value.replace(/\D/g, "").length <= 16) {
      setCardNumber(value.replace(/\D/g, ""));
    }
  };

  const handleExpiryDateChange = (e) => {
    const value = e.target.value;
    const expiry = value.replace(/\D/g, "");
  
    if (expiry.length <= 4) {
      const formatted =
        expiry.length > 2 ? expiry.slice(0, 2) + "/" + expiry.slice(2) : expiry;
      setExpiryDate(formatted);
  
      // Get current month and year
      const currentDate = new Date();
      const currentMonth = currentDate.getMonth() + 1; // Months are zero-indexed
      const currentYear = currentDate.getFullYear() % 100; // Get last two digits of the year
  
      // Extract entered month and year
      const enteredMonth = parseInt(expiry.slice(0, 2), 10);
      const enteredYear = parseInt(expiry.slice(2), 10);
  
      if (
        enteredYear < currentYear || 
        (enteredYear === currentYear && enteredMonth < currentMonth) || 
        enteredMonth < 1 || enteredMonth > 12
      ) {
        setError("Expiry date must be at least one month ahead of the current date.");
      } else {
        setError(""); // Reset the error if the date is valid
      }
    }
  };
  

  const handlePackageChange = (e) => {
    const selectedValue = e.target.value;
    setSelectedPackage(selectedValue);
    const packageMapping = {
      Thailand: { id: 1, price: "$149.00" },
      Indonesia: { id: 2, price: "$139.00" },
      Malaysia: { id: 3, price: "$189.00" },
      Taiwan: { id: 4, price: "$165.00" },
      China: { id: 5, price: "$210.00" },
      Vietnam: { id: 6, price: "$115.00" },
    };

    const selectedPackageDetails = packageMapping[selectedValue];

    setPackageId(selectedPackageDetails.id);
    setPackagePrice(selectedPackageDetails.price);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
  
    // Basic validation
    if (!name || !selectedPackage || !cardNumber || !expiryDate || !cvv) {
      setError("Please fill out all fields.");
      return;
    }
  
    // Card number validation
    if (cardNumber.replace(/\D/g, "").length !== 16) {
      setError("Please enter a valid 16-digit card number.");
      return;
    }
  
    // Expiry date validation
    const expiry = expiryDate.replace(/\D/g, "");
    if (expiry.length !== 4) {
      setError("Please enter a valid expiry date (MM/YY).");
      return;
    }
  
    const enteredMonth = parseInt(expiry.slice(0, 2), 10);
    const enteredYear = parseInt(expiry.slice(2), 10);
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1; // Months are zero-indexed
    const currentYear = currentDate.getFullYear() % 100; // Get last two digits of the year
  
    if (
      enteredYear < currentYear || 
      (enteredYear === currentYear && enteredMonth < currentMonth) || 
      enteredMonth < 1 || enteredMonth > 12
    ) {
      setError("Expiry date must be at least one month ahead of the current date.");
      return;
    }
  
    // CVV validation
    if (!/^\d{3}$/.test(cvv)) {
      setError("Please enter a valid CVV (3 digits).");
      return;
    }
  
    setError("");
    setIsProcessing(true);
  
    const endpoint = "http://localhost:5000/Payment";
    try {
      // Prepare request body with User_id_booking to match backend
      const requestBody = {
        user_id: user.User_id,
        Package_id: packageId,
        Card_nbr: cardNumber,
        Card_holdername: name,
        Card_expiryDate: expiryDate,
        cvv: cvv,
      };
  
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.message || "Payment failed");
      }
  
      // Clear Data
      setCardNumber("");
      setCvv("");
      setExpiryDate("");
      setName("");
  
      console.log(data);
  
      // Show success message with order details
      alert(
        `Thank you for your purchase!\nPackage Name: ${selectedPackage}\nTotal Amount: ${packagePrice}`
      );
  
      // Redirect to home page
      navigate("/");
    } catch (error) {
      console.error("Checkout error:", error);
      setError(error.message || "An error occurred during payment");
    }
  };
  

  return (
    <>
      {!isLoggedIn ? (
        <>
          <div
            style={{
              backgroundColor: '#AEAEB4',
              margin: "0 auto",
              width: "100vw",
              height: "100vh",
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              textAlign: "center",
              padding: "50px",
            }}
          >
            <h2>Please Log In</h2>
            <h4>You need to be logged in to book a trip .</h4>
            <br/>
            <button
              onClick={() => navigate("/authscreen")}
              style={{
                margin: '0px auto',
                width: "200px",
                padding: "10px 20px",
                backgroundColor: "#3f778c",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Go to Login
            </button>
          </div>
        </>
      ) : (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "100vh",
            backgroundImage: "url('assets/img/AirplaneBg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            paddingTop: "105px",
            paddingBottom: "105px",
            marginBottom: "-3.15%",
          }}
        >
          <div
            style={{
              background: "rgba(255, 255, 255, 0.5)",
              padding: "40px",
              borderRadius: "8px",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              width: "800px",
              color: "black",
            }}
          >
            <h1 style={{ color: "#2C3E50", textAlign: "center" }}>
              Book Your Trip
            </h1>
            <form onSubmit={handleSubmit}>
              {/* Package Selection */}
              <div style={{ marginBottom: "20px" }}>
                <label htmlFor="package">Choose a Package</label>
                <select
                  id="package"
                  value={selectedPackage}
                  onChange={handlePackageChange}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "5px",
                    border: "1px solid #ccc",
                  }}
                >
                  <option value="Thailand">Thailand</option>
                  <option value="Indonesia">Indonesia</option>
                  <option value="Malaysia">Malaysia</option>
                  <option value="Taiwan">Taiwan</option>
                  <option value="China">China</option>
                  <option value="Vietnam">Vietnam</option>
                </select>
              </div>

              {/* Card Details */}
              <>
                <div style={{ marginBottom: "20px" }}>
                  <label htmlFor="card-number">Card Number</label>
                  <input
                    type="text"
                    id="card-number"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder="1234 5678 9012 3456"
                    style={{
                      width: "100%",
                      padding: "10px",
                      borderRadius: "5px",
                      border: "1px solid #ccc",
                    }}
                  />
                </div>
                <div style={{ marginBottom: "20px" }}>
                  <label htmlFor="expiry-date">Expiry Date</label>
                  <input
                    type="text"
                    id="expiry-date"
                    value={expiryDate}
                    onChange={handleExpiryDateChange}
                    placeholder="MM/YY"
                    style={{
                      width: "100%",
                      padding: "10px",
                      borderRadius: "5px",
                      border: "1px solid #ccc",
                    }}
                  />
                </div>
                <div style={{ marginBottom: "20px" }}>
                  <label htmlFor="cvv">CVV</label>
                  <input
                    type="text"
                    id="cvv"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    placeholder="123"
                    style={{
                      width: "100%",
                      padding: "10px",
                      borderRadius: "5px",
                      border: "1px solid #ccc",
                    }}
                  />
                </div>
              </>

              {/* Cardholder Name */}
              <div style={{ marginBottom: "20px" }}>
                <label htmlFor="name">Cardholder Name</label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "5px",
                    border: "1px solid #ccc",
                  }}
                />
              </div>

              {/* Error Message */}
              {error && (
                <div style={{ color: "red", marginBottom: "10px" }}>
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isProcessing}
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "#3f778c",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                {isProcessing ? "Processing..." : "Pay Now"}
              </button>
            </form>

            {/* Summary */}
            <div style={{ marginTop: "20px", fontSize: "16px" }}>
              <h3>Order Summary:</h3>
              {bookingCancelled ? (
                <p style={{ color: "red" }}>Your booking has been cancelled.</p>
              ) : (
                <>
                  <p>Package: {selectedPackage}</p>
                  <p>Price: {packagePrice}</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PaymentForm;
