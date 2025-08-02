import React from 'react'
import axios from '../api';
import { useNavigate } from 'react-router-dom';

function LoginForm() {
    const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [insuranceType, setInsuranceType] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('/login', {
        email,
        password,
        insuranceType
      });

      // ✅ Navigate correctly based on selected insurance
      if (insuranceType === 'life') navigate('/life');
      else if (insuranceType === 'motor') navigate('/motor');
      else if (insuranceType === 'health') navigate('/health');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };
  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <select
        value={insuranceType}
        onChange={(e) => setInsuranceType(e.target.value)}
        required
      >
        <option value="">Select Insurance Type</option>
        <option value="life">Life Insurance</option>
        <option value="motor">Motor Insurance</option>
        <option value="health">Health Insurance</option>
      </select>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit">Login</button>
    </form>
  )
}

export default LoginForm
