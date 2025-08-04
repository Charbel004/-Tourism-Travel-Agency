import React, { useEffect, useState } from "react";
import "./App.css";
import "./PaymentList.css";

const PaymentList = ({ user, isLoggedIn }) => {
  const [paymentsProducts, setPaymentsProducts] = useState([]);
  const [paymentsPackages, setPaymentsPackages] = useState([]);
  const [selectedReview, setSelectedReview] = useState(null);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(0);

  useEffect(() => {
    const fetchPayments = async () => {
      if (!user?.User_id) return;
      try {
        const response = await fetch(
          `http://localhost:5000/payments/${user.User_id}`
        );
        const data = await response.json();
        setPaymentsProducts(data.results2); // Products data
        setPaymentsPackages(data.results1); // Packages data
      } catch (err) {
        console.error("Failed to fetch payments:", err);
      }
    };

    fetchPayments();
  }, [user]);

  const deleteBooking = async (bookId) => {
    if (!user?.User_id) return;
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this booking?"
    );
    if (!isConfirmed) return;

    try {
      const response = await fetch(`http://localhost:5000/payments/delete`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ Book_id: bookId, User_id: user.User_id }),
      });

      const result = await response.json();
      alert(result.message);

      if (response.ok) {
        setPaymentsPackages((prev) =>
          prev.filter((payment) => payment.Book_id !== bookId)
        );
      }
    } catch (err) {
      console.error("Error deleting booking:", err);
      alert("Error deleting booking. Please try again later.");
    }
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hour12: true,
    });
  };

  const openReviewModal = (payment) => {
    setSelectedReview(payment);
    setReviewText(payment.Review_description || "");
    setReviewRating(payment.Review_rating || 0);
  };

  const submitReview = async () => {
    if (!selectedReview) return;

    if (!reviewText.trim()) {
      alert("Please write a review.");
      return;
    }

    if (reviewRating === 0) {
      alert("Please select a rating.");
      return;
    }

    const isConfirmed = window.confirm(
      "Are you sure you want to submit this review?"
    );
    if (!isConfirmed) return;

    try {
      const response = await fetch(`http://localhost:5000/reviews/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          Book_id: selectedReview.Book_id,
          User_id: user.User_id,
          Review_description: reviewText,
          Review_rating: reviewRating,
        }),
      });

      const result = await response.json();
      alert(result.message);

      if (response.ok) {
        setPaymentsPackages((prev) =>
          prev.map((p) =>
            p.Book_id === selectedReview.Book_id
              ? {
                  ...p,
                  Is_reviewed: 1,
                  Review_description: reviewText,
                  Review_rating: reviewRating,
                }
              : p
          )
        );
        setSelectedReview(null);
      }
    } catch (err) {
      console.error("Error submitting review:", err);
      alert("Error submitting review. Please try again later.");
    }
  };

  return (
    <div className="payment-list-container"  style={{ backgroundColor: "#d6eaf8", minHeight: "100vh", padding: "20px", color: "white" }}>
      <h1>Payment Records</h1>

      {!isLoggedIn ? (
        <h3>Sign in to view your records</h3>
      ) : (
        <>
          {/* Products Table */}
          {paymentsProducts.length > 0 ? (
            <>
              <h4>Products</h4>
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Name</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Date Purchased</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentsProducts.map((payment) => (
                    <tr key={payment.id}>
                      <td>{payment.Order_id}</td>
                      <td>{payment.Product_name}</td>
                      <td>{payment.quantity}</td>
                      <td>{payment.Product_price}</td>
                      <td>{formatDateTime(payment.Order_date)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <h3>No product purchase records</h3>
          )}

          {/* Bookings Table */}
          {paymentsPackages.length > 0 ? (
            <>
              <h4>Bookings</h4>
              <table>
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Destination</th>
                    <th>Nb of People</th>
                    <th>Booking Price</th>
                    <th>Date Booked</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paymentsPackages.map((payment) => (
                    <tr key={payment.id}>
                      <td>{payment.Book_id}</td>
                      <td>{payment.Package_destination}</td>
                      <td>{payment.Package_persons}</td>
                      <td>{payment.Package_price}</td>
                      <td>{formatDateTime(payment.Book_date)}</td>
                      <td>
                        <button
                          onClick={() => deleteBooking(payment.Book_id)}
                          className="delete-btn"
                        >
                          <i className="fa fa-trash text-danger me-1" />
                          Delete
                        </button>
                        <button
                          className="review-btn"
                          disabled={payment.Is_reviewed}
                          onClick={() => openReviewModal(payment)}
                        >
                          {payment.Is_reviewed ? "Reviewed" : "Add Review"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <h3>No booking records</h3>
          )}
        </>
      )}

      {/* Review Modal */}
      {selectedReview && (
        <div className="modal">
          <div className="modal-content">
            <h2>Submit Review</h2>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Write your review..."
            />
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`star ${reviewRating >= star ? "filled" : ""}`}
                  onClick={() => setReviewRating(star)}
                >
                  ★
                </span>
              ))}
            </div>
            <button
              className="submit-btn"
              onClick={submitReview}
              disabled={!reviewText.trim() || reviewRating === 0}
            >
              Submit
            </button>
            <button className="cancel-btn" onClick={() => setSelectedReview(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentList;

