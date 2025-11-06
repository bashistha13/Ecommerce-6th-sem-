import React, { useEffect, useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";
import "./CSS/Successpage.css";

const SuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useContext(ShopContext);
  const [orderDetails, setOrderDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const queryParams = new URLSearchParams(location.search);
  const transactionUuid = queryParams.get("transaction_uuid");

  useEffect(() => {
    const fetchOrderDetails = async () => {
      if (!transactionUuid) {
        setError("Invalid access: No transaction details found.");
        setLoading(false);
        return;
      }

      try {
        const token = localStorage.getItem("auth-token");
        const response = await fetch(
          `http://localhost:4000/getorder?transactionUuid=${transactionUuid}`,
          {
            headers: { "auth-token": token },
          }
        );
        const data = await response.json();

        if (data.success) {
          setOrderDetails(data.order);
          if (clearCart) clearCart();
        } else {
          setError(data.message || "Failed to fetch order details.");
        }
      } catch (err) {
        setError("An error occurred while fetching order details.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [transactionUuid, clearCart]);

  if (loading) {
    return (
      <div className="success-page">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Confirming your order...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="success-page">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h2>Order Status</h2>
          <p>{error}</p>
          <button className="continue-shopping-btn" onClick={() => navigate("/")}>
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-header">
          <div className="success-badge">
            <span>ORDER CONFIRMED</span>
          </div>
          <div className="success-icon">✅</div>
          <h2>Payment Successful! 🎉</h2>
          <p className="success-subtitle">
            Thank you for your purchase! Your order has been confirmed and will be processed shortly.
          </p>
        </div>

        {orderDetails && (
          <div className="order-details">
            <h3>Order Summary</h3>
            <div className="detail-item">
              <span className="detail-label">Order ID:</span>
              <span className="detail-value">{orderDetails.transactionUuid}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Total Amount:</span>
              <span className="detail-value amount">${orderDetails.totalAmount}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Order Date:</span>
              <span className="detail-value">
                {new Date(orderDetails.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Status:</span>
              <span className="detail-value status-confirmed">Confirmed</span>
            </div>
          </div>
        )}

        <div className="shoe-store-benefits">
          <h4>What's Next?</h4>
          <ul>
            <li>✓ You'll receive an order confirmation email shortly</li>
            <li>✓ Your shoes will be processed within 24 hours</li>
            <li>✓ Free express shipping (2-3 business days)</li>
            <li>✓ Track your order from your account dashboard</li>
          </ul>
        </div>

        <div className="delivery-timeline">
          <h4>Estimated Delivery</h4>
          <p>Your StepStyle order should arrive within 3-5 business days. We'll send you tracking information once your shoes ship!</p>
        </div>

        <div className="success-actions">
          <button className="continue-shopping-btn" onClick={() => navigate("/")}>
            <span>Continue Shopping</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 12H21M21 12L12 3M21 12L12 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="view-orders-btn" onClick={() => navigate("/orders")}>
            <span>View My Orders</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 12H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 16H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 9H9.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 16H9.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="support-section">
          <p>Questions about your order?</p>
          <a href="mailto:support@stepstyle.com" className="contact-support">
            Contact StepStyle Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default SuccessPage;