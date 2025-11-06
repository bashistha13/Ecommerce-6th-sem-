import React, { useState } from "react";
import "./CSS/LoginSignup.css?v=1.0.1";

const LoginSignup = () => {
  const [state, setState] = useState("Login");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: ""
  });
  const [loading, setLoading] = useState(false);

  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const login = async () => {
    setLoading(true);
    console.log("login function executed", formData);
    let responseData;
    try {
      await fetch('http://localhost:4000/login', {
        method: "POST",
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      }).then((response) => response.json()).then((data) => responseData = data);

      if (responseData.success) {
        localStorage.setItem('auth-token', responseData.token);
        window.location.replace("/");
      } else {
        alert(responseData.errors);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const signup = async () => {
    setLoading(true);
    console.log("signup function executed", formData);
    let responseData;
    try {
      await fetch('http://localhost:4000/signup', {
        method: "POST",
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      }).then((response) => response.json()).then((data) => responseData = data);

      if (responseData.success) {
        localStorage.setItem('auth-token', responseData.token);
        window.location.replace("/");
      } else {
        alert(responseData.errors);
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (state === "Login") {
      login();
    } else {
      signup();
    }
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <div className="loginsignup-header">
          <div className="loginsignup-badge">
            <span>WELCOME TO STEPSTYLE</span>
          </div>
          <h1>{state === "Login" ? "Welcome Back" : "Join StepStyle"}</h1>
          <p className="loginsignup-subtitle">
            {state === "Login" 
              ? "Sign in to access your account and continue your shoe journey" 
              : "Create an account to unlock exclusive deals and faster checkout"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="loginsignup-form">
          <div className="loginsignup-fields">
            {state === "Sign Up" && (
              <input 
                name='username' 
                value={formData.username} 
                onChange={changeHandler} 
                type="text" 
                placeholder="Your Full Name" 
                required
              />
            )}
            <input 
              name='email' 
              value={formData.email} 
              onChange={changeHandler} 
              type="email" 
              placeholder="Email Address" 
              required
            />
            <input 
              name="password" 
              value={formData.password} 
              onChange={changeHandler} 
              type="password" 
              placeholder="Password" 
              required
              minLength="6"
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? (
              <div className="button-loading">
                <div className="loading-spinner-small"></div>
                <span>Processing...</span>
              </div>
            ) : (
              state === "Login" ? "Sign In" : "Create Account"
            )}
          </button>
        </form>

        <div className="loginsignup-divider">
          <span>or</span>
        </div>

        <div className="loginsignup-social">
          <button className="social-btn google-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
        </div>

        {state === "Sign Up" ? (
          <p className="loginsignup-login">
            Already have an account?{" "}
            <span onClick={() => setState("Login")}>Sign In</span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Don't have an account?{" "}
            <span onClick={() => setState("Sign Up")}>Sign Up</span>
          </p>
        )}

        <div className="shoe-store-benefits">
          <h4>StepStyle Member Benefits</h4>
          <ul>
            <li>✓ Exclusive member-only discounts</li>
            <li>✓ Early access to new collections</li>
            <li>✓ Free shipping on all orders</li>
            <li>✓ Easy returns & size exchanges</li>
          </ul>
        </div>

        <div className="loginsignup-agree">
          <input type="checkbox" name="agree" id="agree" required />
          <label htmlFor="agree">
            By continuing, I agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>
          </label>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;