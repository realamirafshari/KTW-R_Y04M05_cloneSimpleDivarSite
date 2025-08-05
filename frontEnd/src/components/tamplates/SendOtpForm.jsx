import { useRef, useState } from "react";
import { useSendOtp } from "../../services/Authentication";
import { e2p } from "../../utils/helper";
const SendOtpForm = ({ setStep, phoneNumber, setPhoneNumber }) => {
  const [formSubmited, setFormSubmited] = useState(false);
  const phoneInputRef = useRef(null);

  const submitHandler = async (event) => {
    event.preventDefault();
    console.log("adfadf");
    setFormSubmited(true);
    if (!phoneNumber || phoneNumber.length !== 11) {
      phoneInputRef.current.focus();
      return;
    }

    const { response, error } = await useSendOtp(phoneNumber);
    response && setStep(2);
  };

  return (
    <form
      onSubmit={submitHandler}
      className="border-[1px] border-gray-300 w-100  rounded-2xl p-8"
    >
      <section className="w-full flex justify-center items-center mb-3">
        <img className="w-25" src="./divarLogo.svg" />
      </section>

      <section className="mt-8">
        <h1 className=" font-[700] text-[19px]">ورود | ثبت نام</h1>
        <div className="my-6">
          <p>سلام !</p>
          <p>لطفا شماره موبایل خود را وارد کنید .</p>
        </div>
      </section>

      <section className="w-full">
        <input
          type="text"
          className={`text-xl  border-blue-300 border-1 w-full h-12 px-3 rounded-lg required:border-primary flex items-center justify-center outline-none line- focus:border-primary transition-colors caret-blue-300 `}
          value={phoneNumber}
          ref={phoneInputRef}
          onChange={(e) => {
            setPhoneNumber(e.target.value);
          }}
        />
        <p className={`mt-3 text-primary hidden `}>
          لطفا این قسمت را خالی نگذارید .
        </p>

        <button
          type="submit"
          className="w-full h-12 py-3 px-4 bg-primary rounded-xl text-white mt-8 cursor-pointer hover:opacity-80 transition-all"
        >
          ورود
        </button>
        <p className="mt-6 text-[12px] text-center">
          ورود شما به معنای پذیرش{" "}
          <a href="#" className="text-blue-500">
            شرایط دیجی‌کالا
          </a>{" "}
          و{" "}
          <a href="#" className="text-blue-500">
            قوانین حریم‌خصوصی
          </a>{" "}
          است
        </p>
      </section>
    </form>
  );
};

export default SendOtpForm;
