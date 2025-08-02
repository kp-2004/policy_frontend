import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import SignupForm from './Components/SignupForm';
import OTPVerification from './Components/OTPVerification';
import LoginForm from './Components/LoginForm';
import LifeInsurance from './Components/LifeInsurance';
import MotorInsurance from './Components/MotorInsurance';
import HealthInsurance from './Components/HealthInsurance';

function App() {
  

  return (
    <>
      <Router>
      <Routes>
        <Route path="/" element={<SignupForm />} />
        <Route path="/verify" element={<OTPVerification />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/life" element={<LifeInsurance />} />
        <Route path="/motor" element={<MotorInsurance />} />
        <Route path="/health" element={<HealthInsurance />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
