import React, { useEffect, useState } from "react";

const Reviews = ({ packageId }) => {
  const [reviews, setReviews] = useState([]); // Initialize reviews as an empty array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `http://localhost:5000/reviews/${packageId}`
        );
        const data = await response.json();

        if (response.ok) {
          setReviews(Array.isArray(data.result) ? data.result : []); // Ensure data.reviews is an array
        } else {
          setError(data.message || "Failed to fetch reviews");
        }
      } catch (err) {
        console.error("Error fetching reviews:", err);
        setError("Error fetching reviews. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if (packageId) {
      fetchReviews();
    }
  }, [packageId]);

  // Handle loading state
  if (loading) {
    return (
      <>
        <div
          className="loading"
          style={{
            height: '30vh',
            width: "70vw",
            backgroundColor: "#fff",
            borderRadius: "8px",
            boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.4)",
            display: "flex",
            justifyContent: "center",
            flexDirection: 'column'
          }}
        >
          <p style={{ fontWeight: "bold" }} className="no-reviews">
            No reviews for this package.
          </p>
          ;
        </div>
      </>
    );
  }

  // Handle error state
  if (error) {
    return (
      <>
        <div
          className="reviews-container"
          style={{
            width: "70vw",
            height: '30vh',
            backgroundColor: "#fff",
            borderRadius: "8px",
            boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.4)",
            display: "flex",
            justifyContent: "center",
            flexDirection: 'column'
          }}
        >
          <p style={{ fontWeight: "bold", color: "#ff0000" }} className="error">
            Error
          </p>
          ;
        </div>
      </>
    );
  }

  // Handle no reviews state
  if (reviews.length === 0) {
    return (
      <>
        <div
          className="reviews-container"
          style={{
            margin:'0 auto',
            width: "70vw",
            height: '30vh',
            backgroundColor: "#fff",
            borderRadius: "8px",
            boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.4)",
            display: "flex",
            justifyContent: "center",
            flexDirection: 'column'
          }}
        >
          <p style={{ fontWeight: "bold" }} className="no-reviews">
            No reviews for this package.
          </p>
          ;
        </div>
      </>
    );
  }

  // Function to render stars based on rating
  const renderStars = (rating) => {
    const totalStars = 5;
    let stars = "";

    for (let i = 0; i < totalStars; i++) {
      stars += i < rating ? "★" : "☆"; // Fill star if index < rating, otherwise empty star
    }

    return stars;
  };

  // Function to format the date in a friendly way
  const formatDate = (date) => {
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    };
    return new Date(date).toLocaleDateString("en-US", options);
  };

  return (
    <div
      className="reviews-container"
      style={{
        width: "70vw",
        backgroundColor: "#fff",
        borderRadius: "8px",
        boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.4)",
      }}
    >
      <h3 style={{ textAlign: "center" }}>Reviews</h3>
      <ul className="reviews-list">
        {reviews
        .filter((review) => review.Review_rating > 3 )
        .map((review) => (
          <li
            key={review.Book_id}
            className="review-card"
            style={{ boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.4)" }}
          >
            <div className="review-header">
              <span className="review-user">
                <i
                  className="fa fa-user text-primary me-1"
                  style={{
                    padding: "10px",
                    borderRadius: "50px",
                    border: "2px solid #3F778C",
                    fontSize: "20px",
                  }}
                />{" "}
                {review.Username}
              </span>
              <span className="review-rating">
                Rating: {renderStars(review.Review_rating)} (
                {review.Review_rating} / 5)
              </span>
            </div>
            <p className="review-description">{review.Review_description}</p>
            <p className="review-date">
              <strong>Date:</strong> {formatDate(review.Book_date)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Reviews;
