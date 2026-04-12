import React, { useState } from 'react';
import './login.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleLogin = () => {
    if (email === 'admin@example.com' && password === '123456') {
      setError('');
      navigate('/dashboard'); // 🔥 GO TO DASHBOARD
    } else {
      setError('Invalid email or password');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <section className='login'>
      <div className='logindiv'>
        <div className='logo'></div>

        <h1>Admin Portal</h1>
        <h2>Event Ticketing Platform</h2>

        <div className='logindiv1'>
          <h3>Sign In</h3>

          <div className='infofill'>
            <input
              className='input'
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <input
              className='input'
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button className='signinbt' onClick={handleLogin}>
              Sign In
            </button>

            {error && <p className='error'>{error}</p>}
          </div>

          <p className='loginp'>
            Demo: admin@example.com / 123456
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;