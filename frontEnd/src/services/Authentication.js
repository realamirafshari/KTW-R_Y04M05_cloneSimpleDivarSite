import { api } from "../configs/api.js";

const useSendOtp = async (phoneNumber) => {
  try {
    const response = await api.post("/auth/send-otp", { mobile: phoneNumber });
    return { response };
  } catch (error) {
    return { error };
  }
};

const useCheckOtp = async (phoneNumber, otpCode) => {
  try {
    const response = await api.post("/auth/check-otp", {
      mobile: phoneNumber,
      code: otpCode,
    });
    return { response };
  } catch (error) {
    return { error };
  }
};

export { useSendOtp, useCheckOtp };
