import React, { useEffect } from "react";

const PrivacyPolicy = () => {
  useEffect(() => {
    document.body.style.backgroundColor = "#d6eaf8"; // Set the background color for the whole page
    return () => {
      document.body.style.backgroundColor = ""; // Reset when component unmounts
    };
  }, []);

  return (
    <div style={{ paddingTop: "8% ",paddingLeft:"4%" , margin: "auto", textAlign: "left" }}>
      <h1 style={{ color: "#3f778c" }}>Privacy Policy</h1>
      <p>This Page will be updated each year.</p>
      
      <h2 style={{ color: "#3f778c" }}>1. Introduction</h2>
      <p>
        Welcome to Tourist. Your privacy is important to us. This
        Privacy Policy explains how we collect, use, and protect your personal
        data when you use our website to purchase travel packages and book
        products online.
      </p>

      <h2 style={{ color: "#3f778c" }}>2. Information We Collect</h2>
      <p>
        When you use our services, we may collect the following information:
      </p>
      <ul>
        <li>Personal details (name, email, phone number, address)</li>
        <li>Payment information (credit/debit card details, billing info)</li>
        <li>Travel preferences and booking history</li>
        <li>Device and browser details (IP address, cookies, etc.)</li>
      </ul>

      <h2 style={{ color: "#3f778c" }}>3. How We Use Your Information</h2>
      <p>We use your information to:</p>
      <ul>
        <li>Process bookings and transactions securely</li>
        <li>Provide customer support and send confirmations</li>
        <li>Improve user experience and website functionality</li>
        <li>Send promotional offers and updates (if opted-in)</li>
      </ul>

      <h2 style={{ color: "#3f778c" }}>4. Payment & Security</h2>
      <p>
        We use secure payment gateways to process transactions. Your financial
        details are encrypted and never stored on our servers.
      </p>

      <h2 style={{ color: "#3f778c" }}>5. Cookies & Tracking Technologies</h2>
      <p>
        Our website uses cookies to enhance user experience, analyze traffic,
        and personalize content. You can disable cookies in your browser settings.
      </p>

      <h2 style={{ color: "#3f778c" }}>6. Third-Party Sharing</h2>
      <p>
        We may share necessary details with third parties such as airlines,
        hotels, and payment processors to complete your bookings.
      </p>

      <h2 style={{ color: "#3f778c" }}>7. Your Rights</h2>
      <p>
        You have the right to access, modify, or delete your data. To exercise
        these rights, please contact us at info@touristofficials.com.
      </p>

      <h2 style={{ color: "#3f778c" }}>8. Data Retention & Protection</h2>
      <p>
        We retain user data only for as long as necessary for business and legal
        purposes. Our servers are secured to prevent unauthorized access.
      </p>

      <h2 style={{ color: "#3f778c" }}>9. Legal Compliance</h2>
      <p>
        We comply with data protection laws such as GDPR and CCPA. If you have
        concerns about our data practices, please reach out to us.
      </p>

      <h2 style={{ color: "#3f778c" }}>10. Contact Us</h2>
      <p>
        If you have any questions regarding this Privacy Policy, please contact
        us at: <strong>privacy@Tourist.com</strong>
      </p>
    </div>
  );
};

export default PrivacyPolicy;

