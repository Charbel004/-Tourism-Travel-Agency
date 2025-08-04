import React, { useEffect } from "react";

const TermsCondition = () => {
  useEffect(() => {
    document.body.style.backgroundColor = "#d6eaf8"; // Set the background color for the whole page
    return () => {
      document.body.style.backgroundColor = ""; // Reset when component unmounts
    };
  }, []);

  return (
    <div style={{ padding: "8% 4%", margin: "auto", textAlign: "left" }}>
      <h1 style={{ color: "#3f778c" }}>Terms and Conditions</h1>
      <p>This Page will be updated each year.</p>

      <h2 style={{ color: "#3f778c" }}>1. Introduction</h2>
      <p>
        Welcome to Tourist! By using our website to purchase travel packages, book products, or interact with our services, you agree to the following terms and conditions. Please read them carefully.
      </p>

      <h2 style={{ color: "#3f778c" }}>2. Booking & Cancellations</h2>
      <p>When you book a trip or purchase a product through our platform, the following cancellation policies apply:</p>
      <ul>
        <li>If you cancel within 3 days of your trip, no refund will be provided.</li>
        <li>If you cancel within 1 week of your trip, we will refund 50% of the total amount.</li>
        <li>If you cancel within 2 weeks of your trip, we will refund 75% of the total amount.</li>
        <li>If you cancel more than 2 weeks in advance, you will receive a full refund.</li>
      </ul>

      <h2 style={{ color: "#3f778c" }}>3. Product Purchases</h2>
      <p>
        For every product you purchase, you have the option to schedule a meeting with us. You can choose to pay online or upon delivery of the product.
      </p>

      <h2 style={{ color: "#3f778c" }}>4. Reviews</h2>
      <p>
        We value your feedback. When submitting a review for a service or product, we ask that you be honest and constructive. Your input helps us to continuously improve our offerings. Thank you for taking the time to share your experience!
      </p>

      <h2 style={{ color: "#3f778c" }}>5. Payment Methods</h2>
      <p>
        We accept a variety of payment methods for bookings and purchases, including credit/debit cards and online payment systems. You can also pay upon delivery if that option is available.
      </p>

      <h2 style={{ color: "#3f778c" }}>6. Limitation of Liability</h2>
      <p>
        We are not responsible for any delays, damages, or loss of services/products that may occur due to external factors such as weather conditions, strikes, or third-party service providers.
      </p>

      <h2 style={{ color: "#3f778c" }}>7. Travel Insurance</h2>
      <p>
        We recommend purchasing travel insurance to protect against unexpected events. Tourist is not liable for any unforeseen circumstances affecting your trip.
      </p>

      <h2 style={{ color: "#3f778c" }}>8. Changes to Terms</h2>
      <p>
        Tourist reserves the right to modify or update these terms and conditions at any time. Any changes will be reflected on this page, and by continuing to use our services, you agree to the updated terms.
      </p>

      <h2 style={{ color: "#3f778c" }}>9. Legal Compliance</h2>
      <p>
        These terms and conditions are governed by the laws of [insert country or region]. Any disputes related to these terms will be resolved in accordance with the applicable laws.
      </p>

      <h2 style={{ color: "#3f778c" }}>10. Contact Us</h2>
      <p>
        If you have any questions regarding these terms and conditions, please contact us at: <strong>terms@Tourist.com</strong>
      </p>
    </div>
  );
};

export default TermsCondition;
