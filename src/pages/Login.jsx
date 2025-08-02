import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome to Tasker</h2>
        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <div className="remember">
            <input type="checkbox" />
            <label>Remember me</label>
          </div>
          <button type="submit">Sign In</button>
        </form>
        <p>Don’t have an account? <span className="link">Sign Up</span></p>
      </div>
    </div>
  );
};

export default Login;
