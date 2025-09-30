import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../Styles/ForgotPassword.css';

function ForgotPassword() {
  const [email, setEmail] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (email) {
      alert(`Password reset link sent to ${email}`);
      setEmail('');
    } else {
      alert('Please enter your email address');
    }
  }

  return (
    <div className="forgot-wrapper">
      <h2 className="forgot-heading">Forgot Password</h2>
      <form className="forgot-form" onSubmit={handleSubmit}>
        <label>Email Address:</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Send Reset Link</button>
      </form>
      <Link to="/user-login" className="forgot-links">Back to User Login</Link>
    </div>
  );
}

export default ForgotPassword;
