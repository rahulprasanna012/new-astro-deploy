import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import Background from "../../components/auth/AuthBackground";
import LoginIntro from "../../components/auth/login/LoginIntro";
import LoginForm from "../../components/auth/login/LoginForm";
import ForgotPassword from "../../components/auth/login/ForgotPassword";
import Cookies from "js-cookie";

const Login = () => {
  const token = Cookies.get("token");

  // If already authenticated, redirect away from login
  if (token) {
    return <Navigate to="/" replace />;
  }

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState(""); // carry email across steps

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const renderStep = () => {
    switch (step) {
      case 1:
        return <LoginIntro nextStep={nextStep} />;
      case 2:
        return (
          <LoginForm
            prevStep={prevStep}
            nextStep={nextStep}
            email={email}
            setEmail={setEmail}
          />
        );
      case 3:
        return (
          <ForgotPassword
            prevStep={prevStep}
            email={email}
            setEmail={setEmail}
          />
        );
      default:
        return (
          <LoginForm
            prevStep={prevStep}
            nextStep={nextStep}
            email={email}
            setEmail={setEmail}
          />
        );
    }
  };

  return (
    <Background image="/images/login-bg.jpg" overlay="bg-black/30">
      {renderStep()}
    </Background>
  );
};

export default Login;
