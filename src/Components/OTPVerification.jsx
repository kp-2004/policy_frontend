import React,{ useState } from 'react'
import axios from '../api';
import { useNavigate } from 'react-router-dom';

function OTPVerification() {
    const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userId = localStorage.getItem('pendingUserId');
    if (!userId) {
      setError('Session expired. Please sign up again.');
      return;
    }

    try {
      await axios.post('/verify-otp', { userId, otp });
      localStorage.removeItem('pendingUserId');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'OTP verification failed');
    }
  };
  return (
     <form onSubmit={handleSubmit}>
      <h2>Verify OTP</h2>
      <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter OTP" required />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit">Verify</button>
    </form>
  )
}

export default OTPVerification
