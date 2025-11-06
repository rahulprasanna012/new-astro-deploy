import React, { useState } from "react";
import Background from "../../components/auth/AuthBackground";
import SignupIntro from "../../components/auth/signup/SignupIntro";
import EmailSignup from "../../components/auth/signup/EmailSignup";
import EmailVerify from "../../components/auth/signup/EmailVerify";
import CreatePassword from "../../components/auth/signup/CreatePassword";
import SignupSuccess from "../../components/auth/signup/SignupSuccess";
import Cookies from "js-cookie";
const Signup = () => {


  const [step, setStep] = useState(1);
  const [email, setEmail] = useState(""); // <-- lift email here

  const nextStep = () => setStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const token = Cookies.get("token");

  // If already authenticated, redirect away from login
  if (token) {
    return <Navigate to="/" replace />;
  }

  const renderStep = () => {
    switch(step) {
      case 1: return <SignupIntro nextStep={nextStep} />;
      case 2: return <EmailSignup nextStep={nextStep} prevStep={prevStep} email={email} setEmail={setEmail} />;
      case 3: return <EmailVerify nextStep={nextStep} prevStep={prevStep} email={email} />;
      case 4: return <CreatePassword nextStep={nextStep} prevStep={prevStep} email={email} />;
      case 5: return <SignupSuccess/>;
      default: return <SignupIntro nextStep={nextStep} />;
    }
  };

  return (
    <Background 
      image={step === 1 ? "/images/signup-bg.jpg" : undefined} 
      overlay={step === 1 ? "bg-black/30" : undefined}
    >
      {renderStep()}
    </Background>
  );
};

export default Signup;
