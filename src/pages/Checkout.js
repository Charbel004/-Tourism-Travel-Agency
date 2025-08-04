import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadCart } from "./CartHelper";

function Checkout({ user, isLoggedIn }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    Card_nbr: "",
    Card_holdername: "",
    Card_expiryDate: "",
    cvv: "",
  });
  const [errorMessage, setErrorMessage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    switch (name) {
      case "Card_nbr":
        // Only allow numbers and limit to 16 digits
        if (value.replace(/\D/g, "").length <= 16) {
          setFormData((prev) => ({
            ...prev,
            [name]: value.replace(/\D/g, ""),
          }));
        }
        break;

      case "Card_expiryDate":
        // Remove non-numeric characters and check length
        const expiry = value.replace(/\D/g, "");

        if (expiry.length <= 4) {
          // Format MM/YY
          const formatted =
            expiry.length > 2
              ? expiry.slice(0, 2) + "/" + expiry.slice(2)
              : expiry;
          setFormData((prev) => ({
            ...prev,
            [name]: formatted,
          }));
        }

        // Expiry date validation
        if (expiry.length === 4) {
          const enteredMonth = parseInt(expiry.slice(0, 2), 10);
          const enteredYear = parseInt(expiry.slice(2), 10);
          const currentDate = new Date();
          const currentMonth = currentDate.getMonth() + 1; // Months are zero-indexed
          const currentYear = currentDate.getFullYear() % 100; // Get last two digits of the year

          if (
            enteredYear < currentYear ||
            (enteredYear === currentYear && enteredMonth < currentMonth) ||
            enteredMonth < 1 ||
            enteredMonth > 12
          ) {
            setErrorMessage(
              "Expiry date must be at least one month ahead of the current date."
            );
            return;
          } else {
            setErrorMessage(null); // Clear error if valid
          }
        }
        break;

      case "cvv":
        // Only allow numbers and limit to 4 digits
        if (value.replace(/\D/g, "").length <= 3) {
          setFormData((prev) => ({
            ...prev,
            [name]: value.replace(/\D/g, ""),
          }));
        }
        break;

      default:
        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }));
    }
  };

  const validateForm = () => {
    if (!formData.Card_nbr || formData.Card_nbr.length < 15) {
      setErrorMessage("Please enter a valid card number");
      return false;
    }
    if (!formData.Card_holdername) {
      setErrorMessage("Please enter the cardholder name");
      return false;
    }
    if (!formData.Card_expiryDate || !formData.Card_expiryDate.includes("/")) {
      setErrorMessage("Please enter a valid expiry date (MM/YY)");
      return false;
    }
    if (!formData.cvv || formData.cvv.length < 3) {
      setErrorMessage("Please enter a valid CVV");
      return false;
    }
    return true;
  };

  const handlePayment = async () => {
    // Reset error message at the start
    setErrorMessage(null);

    // Check login status
    if (!isLoggedIn || !user?.User_id) {
      setErrorMessage("Please login to proceed with payment");
      return;
    }

    // Validate form
    if (!validateForm()) {
      return;
    }

    // Load and validate cart
    const cart = loadCart();
    if (!cart || cart.length === 0) {
      setErrorMessage("Your cart is empty");
      return;
    }

    const endpoint = "http://localhost:5000/checkout";

    try {
      // Prepare request body with User_id_order to match backend
      const requestBody = {
        user_id: user.User_id,
        cart: cart.map((item) => ({
          Product_id: item.Product_id,
          quantity: item.quantity,
          Product_price: item.Product_price,
        })),
        Card_nbr: formData.Card_nbr,
        Card_holdername: formData.Card_holdername,
        Card_expiryDate: formData.Card_expiryDate,
        cvv: formData.cvv,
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

      // Clear form data and cart after successful order
      setFormData({
        Card_nbr: "",
        Card_holdername: "",
        Card_expiryDate: "",
        cvv: "",
      });

      localStorage.removeItem("cart");
      console.log(data);

      // Show success message with order details
      alert(
        `Thank you for your purchase!\nOrder ID: ${
          data.orderId
        }\nTotal Amount: $${data.order_AMT.toFixed(2)}`
      );

      // Redirect to home page
      navigate("/");
    } catch (error) {
      console.error("Checkout error:", error);
      setErrorMessage(error.message || "An error occurred during payment");
    }
  };

  return (
    <>
      {isLoggedIn ? (
        <div
          style={{
            backgroundImage: "url('assets/img/A5.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            padding: "20px",
            minHeight: "120vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginBottom: "-48px",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              padding: "30px",
              borderRadius: "8px",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              width: "100%",
              maxWidth: "400px",
              color: "black",
            }}
          >
            <div className="checkout-header">
              <h1 style={{ marginBottom: "10px" }}>Checkout</h1>
              <p style={{ marginBottom: "20px" }}>
                Complete your payment below.
              </p>
            </div>

            <div className="checkout-form">
              <input
                type="text"
                name="Card_nbr"
                placeholder="Card Number"
                value={formData.Card_nbr}
                onChange={handleInputChange}
                className="checkout-input"
                style={{
                  width: "100%",
                  padding: "10px",
                  margin: "10px 0",
                  border: "1px solid #ccc",
                  borderRadius: "5px",
                }}
                maxLength="16"
              />

              <input
                type="text"
                name="Card_holdername"
                placeholder="Cardholder Name"
                value={formData.Card_holdername}
                onChange={handleInputChange}
                className="checkout-input"
                style={{
                  width: "100%",
                  padding: "10px",
                  margin: "10px 0",
                  border: "1px solid #ccc",
                  borderRadius: "5px",
                }}
              />

              <input
                type="text"
                name="Card_expiryDate"
                placeholder="Expiry Date (MM/YY)"
                value={formData.Card_expiryDate}
                onChange={handleInputChange}
                className="checkout-input"
                style={{
                  width: "100%",
                  padding: "10px",
                  margin: "10px 0",
                  border: "1px solid #ccc",
                  borderRadius: "5px",
                }}
                maxLength="5"
              />

              <input
                type="text"
                name="cvv"
                placeholder="CVV"
                value={formData.cvv}
                onChange={handleInputChange}
                className="checkout-input"
                style={{
                  width: "100%",
                  padding: "10px",
                  margin: "10px 0",
                  border: "1px solid #ccc",
                  borderRadius: "5px",
                }}
                maxLength="4"
              />

              {errorMessage && (
                <p
                  style={{
                    color: "#ef4444",
                    textAlign: "center",
                    marginBottom: "1rem",
                    padding: "10px",
                    backgroundColor: "rgba(239, 68, 68, 0.1)",
                    borderRadius: "5px",
                  }}
                >
                  {errorMessage}
                </p>
              )}

              <button
                className="checkout-button"
                style={{
                  width: "100%",
                  padding: "12px",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginTop: "10px",
                  transition: "background-color 0.2s",
                }}
                onClick={handlePayment}
              >
                Pay Now
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            backgroundColor: "#AEAEB4",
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
          <h4>You need to be logged in to buy a product.</h4>
          <br />
          <button
            onClick={() => navigate("/authscreen")}
            style={{
              margin: "0px auto",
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
      )}
    </>
  );
}

export default Checkout;
