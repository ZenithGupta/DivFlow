import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import request from "../../utils/request.utils";
import "./Success.scss"; // Assuming you have some basic styling here

const Success = () => {
  const { search } = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(search);
  const paymentIntentId = params.get("payment_intent");

  useEffect(() => {
    const confirmPayment = async () => {
      try {
        await request.patch(`/orders/${paymentIntentId}`); // Corrected path to directly target /orders/:paymentIntentId
        navigate("/orders"); // Redirect to orders page after confirmation
      } catch (err) {
        console.error("Error confirming payment:", err);
        // You might want to navigate to an error page or show a message
        navigate("/"); // Or to a dedicated error page
      }
    };

    if (paymentIntentId) {
      confirmPayment();
    } else {
      // If no paymentIntentId, something went wrong or user navigated directly
      navigate("/");
    }
  }, [paymentIntentId, navigate]);

  return (
    <div className="success">
      <div className="success-container">
        <img src="/img/success-icon.png" alt="Success" /> {/* Optional: Add a success icon */}
        <h2>Payment Successful!</h2>
        <p>Your order is being processed. You will be redirected to your orders page shortly.</p>
        <p>If not, click <a onClick={() => navigate("/orders")}>here</a>.</p>
      </div>
    </div>
  );
};

export default Success;