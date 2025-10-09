import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios"; // Using axios directly to avoid import issues.

// In a real project, you would install and import the official Stripe libraries:
// import { loadStripe } from "@stripe/stripe-js";
// import { Elements, useStripe, useElements, CardElement } from "@stripe/react-stripe-js";

// --- Axios Instance ---
// This configured instance ensures all requests to your backend send the necessary cookies for authentication.
const request = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true, // This is crucial for authentication.
});

// --- Placeholder Checkout Form ---
// In a real application, this component would use hooks from "@stripe/react-stripe-js"
// like useStripe() and useElements() to securely handle the payment.
const CheckoutForm = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    // Logic to submit payment to Stripe would go here.
    alert("Payment submitted! (Placeholder)");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', background: '#f9f9f9' }}>
      <h4 style={{ marginBottom: '20px', color: '#333' }}>Enter Card Details</h4>
      <div style={{ marginBottom: '15px' }}>
        {/* In a real implementation, this would be the <CardElement /> from Stripe */}
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Card Information</label>
        <div style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', background: 'white' }}>
          Stripe Card Element would be rendered here.
        </div>
      </div>
      <button type="submit" style={{ width: '100%', padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}>
        Pay Now
      </button>
    </form>
  );
};

// --- Main Payment Page Component ---
const Pay = () => {
  const { id } = useParams();
  const [clientSecret, setClientSecret] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const makeRequest = async () => {
      setError(null);
      setLoading(true);
      try {
        // Use the relative URL to make the authenticated request
        const res = await request.post(`/gigs/${id}/order/stripe`);
        setClientSecret(res.data.data);
      } catch (err) {
        // Display a user-friendly error if the API call fails
        setError(err.response ? err.response.data.message : "An unexpected error occurred.");
        console.error("Error creating payment intent:", err);
      } finally {
        setLoading(false);
      }
    };

    // FIX: Add a check to ensure the 'id' exists before making the API call.
    // This prevents the "undefined" parameter issue.
    if (id) {
      makeRequest();
    } else {
      setLoading(false);
      setError("Gig ID not found. Please go back and select a gig.");
    }
  }, [id]); // Effect runs when the gig 'id' changes

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Complete Your Payment</h2>
      
      {loading && <p style={{ textAlign: 'center' }}>Loading payment details...</p>}

      {error && (
        <div style={{ color: '#d9534f', background: '#f2dede', border: '1px solid #ebccd1', padding: '15px', borderRadius: '4px', marginBottom: '20px' }}>
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {clientSecret && (
        // In a real app, you would wrap <CheckoutForm> with the <Elements> provider from Stripe
        // For example:
        // const stripePromise = loadStripe("YOUR_PUBLISHABLE_KEY");
        // <Elements stripe={stripePromise} options={{ clientSecret }}>
        //   <CheckoutForm />
        // </Elements>
        <CheckoutForm />
      )}
    </div>
  );
};

export default Pay;

