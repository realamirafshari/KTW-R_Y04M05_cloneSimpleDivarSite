import { useState } from "react";

import SendOtpForm from "../components/tamplates/SendOtpForm";
import CheckOtpForm from "../components/tamplates/CheckOtpForm";

const AuthPage = () => {
  const [step, setStep] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpCode, setOtpCode] = useState("");
  return (
    <div className="h-screen flex justify-center items-center">
      {step === 1 && (
        <SendOtpForm
          setStep={setStep}
          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
        />
      )}
      {step === 2 && (
        <CheckOtpForm
          otpCode={otpCode}
          setOtpCode={setOtpCode}
          phoneNumber={phoneNumber}
          setStep={setStep}
        />
      )}
    </div>
  );
};

export default AuthPage;
