let otpCache: { phone: string; otp: string; expiresAt: number } | null = null;

const generateOtp = () => `${Math.floor(100000 + Math.random() * 900000)}`;

export const auth = {
  requestOtp: async (phone: string) => {
    if (!phone || phone.length < 6) {
      throw new Error("Phone number required");
    }
    const otp = generateOtp();
    otpCache = { phone, otp, expiresAt: Date.now() + 5 * 60 * 1000 };
    return otp;
  },
  verifyOtp: async (phone: string, otp: string) => {
    if (!otpCache) throw new Error("OTP not generated");
    if (otpCache.phone !== phone) throw new Error("Phone mismatch");
    if (otpCache.expiresAt < Date.now()) throw new Error("OTP expired");
    if (otpCache.otp !== otp) throw new Error("Invalid OTP");
    return `token_${phone}_${Date.now()}`;
  },
};
