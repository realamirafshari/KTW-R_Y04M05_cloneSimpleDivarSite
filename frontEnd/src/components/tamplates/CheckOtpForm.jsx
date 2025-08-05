import { useNavigate } from "react-router-dom";

import { useCheckOtp } from "../../services/Authentication";
import { setCookie } from "../../utils/cookies";
import { getUserProfile } from "../../services/user";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const CheckOtpForm = ({ otpCode, setOtpCode, phoneNumber, setStep }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { refetch } = useQuery({
    queryKey: ["profile"],
    queryFn: getUserProfile,
  });

  const submitHandler = async (event) => {
    event.preventDefault();
    if (otpCode.length !== 5) return;
    setIsSubmitting(true);

    const { response, error } = await useCheckOtp(phoneNumber, otpCode);

    if (response) {
      setCookie(response.data);
      refetch();
      navigate("/");
    } else {
      alert("WRONG NUMBER");
    }

    setIsSubmitting(false);
  };

  return (
    <form
      onSubmit={submitHandler}
      className="border-[1px] border-gray-300 w-100  rounded-2xl p-8"
    >
      <section className="w-full flex justify-center items-center mb-3">
        <img className="w-25" src="./divarLogo.svg" />
      </section>
      <section className="mt-8 flex flex-col gap-3">
        <h1 className="text-2xl font-[700]">کد تایید را وارد کنید</h1>
        <h3>
          کد تایید برای شماره{" "}
          <span className="text-primary mx-0.5 font-[600]">{phoneNumber}</span>{" "}
          ارسال شده است .
        </h3>
      </section>

      <section className="w-full mt-6">
        <input
          type="text"
          className={`text-xl border-blue-300 border-1 w-full h-12 px-3 rounded-lg required:border-primary text-center tracking-[4px] outline-none focus:border-primary transition-colors caret-blue-300 `}
          value={otpCode}
          onChange={(e) => setOtpCode(e.target.value)}
        />

        <button
          type="submit"
          className="w-full h-12 py-3 px-4 bg-primary rounded-xl text-white mt-8 cursor-pointer hover:opacity-80 transition-all"
        >
          {isSubmitting ? "در حال ورود ..." : "ورود"}
        </button>

        <button
          onClick={() => setStep(1)}
          className="mt-6 text-base text-center cursor-pointer text-blue-500 hover:text-primary transition-colors "
        >
          تغییر شماره تلفن
        </button>
      </section>
    </form>
  );
};

export default CheckOtpForm;
