import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./CSS/Failurepage.css";

const FailurePage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const queryParams = new URLSearchParams(location.search);
  const reason = queryParams.get("reason");
  const transactionUuid = queryParams.get("transaction_uuid");

  useEffect(() => {
    const logFailure = async () => {
      if (transactionUuid) {
        setLoading(true);
        try {
          await fetch("http://localhost:4000/logfailure", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ transactionUuid, reason }),
          });
        } catch (error) {
          console.error("Failed to log failure:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    logFailure();
  }, [transactionUuid, reason]);

  const getMessage = () => {
    if (!reason) {
      return transactionUuid
        ? "Your payment could not be processed. Please check your details and try again."
        : "Something went wrong with your payment. If this persists, contact support.";
    }
    switch (reason) {
      case "payment_cancelled":
        return "Your payment was cancelled. You can try again or continue shopping.";
      case "payment_failed":
        return "The payment processing failed. Please check your payment method and try again.";
      case "server_error":
        return "A server error occurred. Please try again later or contact support.";
      default:
        return "Something went wrong with your payment. Please try again.";
    }
  };

  if (loading) {
    return (
      <div className="failure-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Processing your request...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="failure-page">
      <div className="failure-card">
        <div className="failure-header">
          <div className="failure-badge">
            <span>PAYMENT ISSUE</span>
          </div>
          <div className="failure-icon">❌</div>
          <h2>Payment Failed</h2>
          <p className="failure-subtitle">{getMessage()}</p>
        </div>

        {transactionUuid && (
          <div className="transaction-details">
            <div className="detail-item">
              <span className="detail-label">Transaction ID:</span>
              <span className="detail-value">{transactionUuid}</span>
            </div>
          </div>
        )}

        <div className="shoe-store-note">
          <h4>Don't Worry!</h4>
          <p>Your items are still saved in your cart. You can complete your purchase whenever you're ready.</p>
        </div>

        <div className="failure-actions">
          <button className="try-again" onClick={() => navigate("/cart")}>
            <span>Try Payment Again</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M23 4V10H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M1 20V14H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3.51 9C4.01717 7.56678 4.87913 6.2854 6.01547 5.27542C7.1518 4.26543 8.52547 3.55976 10.0083 3.22426C11.4911 2.88875 13.0348 2.93434 14.4952 3.35677C15.9556 3.77921 17.2853 4.56471 18.36 5.64L23 10M1 14L5.64 18.36C6.71475 19.4353 8.04437 20.2208 9.50481 20.6432C10.9652 21.0657 12.5089 21.1113 13.9917 20.7757C15.4745 20.4402 16.8482 19.7346 17.9845 18.7246C19.1209 17.7146 19.9828 16.4332 20.49 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="continue" onClick={() => navigate("/")}>
            <span>Continue Shopping</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12H21M21 12L12 3M21 12L12 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="support-section">
          <p>Need help with your order?</p>
          <a href="mailto:support@stepstyle.com" className="contact-support">
            Contact StepStyle Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FailurePage;