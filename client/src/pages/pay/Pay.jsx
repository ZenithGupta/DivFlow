import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";

import request from "../../utils/request.utils";
import { CheckoutForm } from "../../components";
import "./Pay.scss";

const stripePromise = loadStripe(
  "pk_test_51S2cBTQv1PFJIAhMDKJXPuQA7S2TAVM69eyWOJW6cV3LrtNhmqsdSsoc0uBGbEPI8ykVmSFx5Uzqt3XXSEklAF5w00rtd7eF9G"
);

const Pay = () => {
  const { id } = useParams();
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const makeRequest = async () => {
      try {
        const res = await request.post(`/gigs/${id}/order/stripe`);
        setClientSecret(res.data.data);
      } catch (err) {
        const errorMessage = err.response?.data?.message || "Could not initialize payment.";
        setError(errorMessage);
        console.error("Error creating payment intent:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      makeRequest();
    } else {
      setError("Gig ID not found.");
      setLoading(false);
    }
  }, [id]);

  const appearance = {
    theme: 'night',
    variables: {
      colorPrimary: '#B9FF66',
      colorBackground: '#2B2B2B',
      colorText: '#FFFFFF',
      colorDanger: '#df1b41',
      fontFamily: 'Gilroy, ideal-sans-serif, system-ui, sans-serif',
      spacingUnit: '2px',
      borderRadius: '4px',
    }
  };
  
  const options = {
    clientSecret,
    appearance,
  };

  return (
    <div className="pay">
      {loading && <p>Loading payment form...</p>}
      
      {error && (
        <div style={{ color: 'red', border: '1px solid red', padding: '10px', borderRadius: '5px' }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {clientSecret && (
        <Elements options={options} stripe={stripePromise} key={clientSecret}>
          <CheckoutForm />
        </Elements>
      )}
    </div>
  );
};

export default Pay;