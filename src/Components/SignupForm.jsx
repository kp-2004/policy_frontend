import React,{ useState } from 'react'
import axios from '../api';
import { useNavigate } from 'react-router-dom';

function SignupForm() {
    const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    team: '',
    password: '',
    repassword: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  
  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('/signup', formData);
      localStorage.setItem('pendingUserId', res.data.userId);
      navigate('/verify');
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed');
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>Signup</h2>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
      <input name="phone" placeholder="Phone" onChange={handleChange} required />
      <input name="team" placeholder="Team Name" onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
      <input name="repassword" type="password" placeholder="Confirm Password" onChange={handleChange} required />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit">Send OTP</button>
    </form>
  )
}

export default SignupForm
