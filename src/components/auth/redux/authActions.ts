export const authActionTypes = {
  FORGOT_PASSWORD: 'FORGOT_PASSWORD',
  CHANGE_PASSWORD_BY_OTP: 'CHANGE_PASSWORD_BY_OTP',
};

export interface ForgotPasswordTypes {
  email: string;
}

export interface ChangePasswordByOtpTypes {
  email: string;
  newPassword: string;
  otp: string;
}

export function forgotPassword(payload: ForgotPasswordTypes) {
  return { type: authActionTypes.FORGOT_PASSWORD, payload };
}

export function changePassWordByOtp(payload: ChangePasswordByOtpTypes) {
    return { type: authActionTypes.CHANGE_PASSWORD_BY_OTP, payload };
  }
