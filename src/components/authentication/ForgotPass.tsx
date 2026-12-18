"use client";
import React, { useState } from "react";
import { IAuthElementProps } from "@/components/authentication/AuthButton";
import {
  Box,
  Button,
  TextField,
  Typography,
} from "@/components/ui-elements";
import toast from "react-hot-toast";
import api from "@/services/api";
import { IBaseApiResponse } from "@/interface/base";

interface Props {
  setForgot?: React.Dispatch<React.SetStateAction<boolean>>;
  setState?: React.Dispatch<React.SetStateAction<IAuthElementProps>>;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPass(props: Props) {
  const [formData, setFormData] = useState<{
    email: string;
    password: string;
    otp: string;
    confirmPassword: string;
  }>({
    email: "",
    password: "",
    otp: "",
    confirmPassword: "",
  });

  const [emailDialogShow, setEmailDialogShow] = useState<boolean>(false);
  const [passwordUpdated, setPasswordUpdated] = useState<boolean>(false);
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [canResend, setCanResend] = useState<boolean>(false);
  const [resendTimer, setResendTimer] = useState<number>(30);
  const [otpResponse, setOtpResponse] = useState<number | null>(null);
  const [isSendingOtp, setIsSendingOtp] = useState<boolean>(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState<boolean>(false);
  const normalizedOtp: string = formData.otp.replace(/\s+/g, "");
  const isValidOpt: boolean =
    normalizedOtp.length === otpResponse && /^\d+$/.test(normalizedOtp);

  const senOtp = (): void => {
    if (!formData.email) {
      toast.error("Please enter your email.");
      return;
    }
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsSendingOtp(true);
    api
      .sentOtp({ type: "forgot_pass", email: formData.email })
      .then((res): void => {
        if (res.success) {
          toast.success(res.msg);
          setOtpResponse(res.length);
          setOtpSent(true);
          setEmailDialogShow(true);
          setCanResend(false);
          setResendTimer(30);
          let counter = 30;
          const interval = setInterval(() => {
            counter--;
            setResendTimer(counter);
            if (counter <= 0) {
              clearInterval(interval);
              setCanResend(true);
            }
          }, 1000);
        } else {
          toast.error(res.msg);
        }
      })
      .catch((): void => {
        toast.error("Something went wrong");
      })
      .finally(() => {
        setIsSendingOtp(false);
      });
  };

  const ResetPass = (): void => {
    if (!normalizedOtp) {
      toast.error("Please enter OTP.");
      return;
    }

    if (!isValidOpt) {
      toast.error(`OTP must be ${otpResponse} digits.`);
      return;
    }

    if (!formData.email || !formData.password || !formData.confirmPassword) {
      toast.error("Please fill out all required fields.");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Confirm password not match password.");
      return;
    }

    setIsUpdatingPassword(true);
    api
      .resetPass({
        otp: normalizedOtp,
        email: formData.email,
        password: formData.confirmPassword,
      })
      .then((res: IBaseApiResponse): void => {
        if (res.success) {
          toast.success(res.msg);
          setFormData({
            otp: "",
            email: "",
            password: "",
            confirmPassword: "",
          });
          setPasswordUpdated(true);

          // Auto open login popup after successful password reset
          setTimeout(() => {
            props.setForgot && props.setForgot(false);
            props.setState &&
              props.setState({
                forgot: false,
                openLogin: true,
                openModal: true,
                openSignUp: false,
              });
          }, 1500); // Wait 1.5 seconds to show success message
        } else {
          toast.error(res.msg);
        }
      })
      .catch((): void => {
        toast.error("Something went wrong");
      })
      .finally(() => {
        setIsUpdatingPassword(false);
      });
  };

  return (
    <Box
      className={
        "rounded-2xl bg-white w-[100%] md:w-[500px] pt-[35px] pb-[24px] px-[30px] max-sm:p-[16px]"
      }
    >
      <Typography variant={"h2"} className="text-center mb-2">
        {passwordUpdated
          ? "Your password has been updated successfully!"
          : emailDialogShow
            ? "Reset Your Password"
            : "Forgot your password?"}
      </Typography>

      <Box className={"flex flex-col gap-2 items-center justify-center"}>
        {!passwordUpdated ? (
          <>
            {emailDialogShow ? (
              <Box className={"text-center"}>
                <Typography className="text-base text-gray-700 mb-1 text-center">
                  A verification code (OTP) has been sent to your email:
                </Typography>
                <Typography className="text-lg font-semibold text-rose-500 mb-2 text-center">
                  {formData.email}
                </Typography>
                <Typography className="text-sm text-gray-600 mb-6 text-center">
                  Please check your inbox and use the OTP to create a new
                  password, then log in again.
                </Typography>
                <Box className="flex flex-col gap-3 w-full">
                  {otpSent && otpResponse && (
                    <Box className="flex gap-2">
                      <Box className="flex-1">
                        <TextField
                          labelVal={"Enter Otp"}
                          inputProps={{
                            className:
                              "w-full rounded-[10px] h-[50px] px-[14px]",
                            value: formData.otp,
                            onChange: (
                              e: React.ChangeEvent<HTMLInputElement>,
                            ): void => {
                              const sanitizedOtp = e.target.value.replace(
                                /\s+/g,
                                "",
                              );
                              if (sanitizedOtp.length > (otpResponse ?? 0))
                                return;
                              setFormData({
                                ...formData,
                                otp: sanitizedOtp,
                              });
                            },
                          }}
                        />
                      </Box>
                      <Button
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${canResend
                          ? "bg_linear text-white hover:bg-rose-600"
                          : "bg-gray-200 text-gray-500 cursor-not-allowed"
                          }`}
                        onClick={senOtp}
                        disabled={!canResend}
                      >
                        {canResend ? "Resend" : `Resend in ${resendTimer}s`}
                      </Button>
                    </Box>
                  )}

                  {formData.otp && !isValidOpt && (
                    <Typography
                      textSize="text-[14px]"
                      className="text-red-500 mb-1 text-left"
                    >
                      OTP must be {otpResponse} digits.
                    </Typography>
                  )}

                  <TextField
                    labelVal={"Enter New Password"}
                    inputProps={{
                      className: "w-full rounded-[10px] h-[50px] px-[14px]",
                      value: formData.password,
                      onChange: (
                        e: React.ChangeEvent<HTMLInputElement>,
                      ): void => {
                        setFormData({
                          ...formData,
                          password: e.target.value,
                        });
                      },
                    }}
                  />

                  <TextField
                    labelVal={"Enter Confirm Password"}
                    inputProps={{
                      className: "w-full rounded-[10px] h-[50px] px-[14px]",
                      value: formData.confirmPassword,
                      onChange: (
                        e: React.ChangeEvent<HTMLInputElement>,
                      ): void => {
                        setFormData({
                          ...formData,
                          confirmPassword: e.target.value,
                        });
                      },
                    }}
                  />

                  <Button
                    className="bg_linear p-[10px] rounded-lg w-full whitespace-nowrap text-white"
                    onClick={(): void => {
                      ResetPass();
                    }}
                    disabled={isUpdatingPassword}
                  >
                    {isUpdatingPassword ? "Updating Password..." : "Update Password"}
                  </Button>
                </Box>
              </Box>
            ) : (
              <Box>
                <Typography className={"text-[#1C3048] text-center mb-3"}>
                  Simply enter the email address you used to create your
                  account, and we'll send you a one-time password (OTP) to reset
                  your password.
                </Typography>
                <Box className="w-full flex flex-col gap-4">
                  <TextField
                    labelVal={"Email"}
                    inputProps={{
                      autoComplete: "email",
                      className: "w-full rounded-[10px] h-[50px] px-[14px]",
                      value: formData.email,
                      onChange: (
                        e: React.ChangeEvent<HTMLInputElement>,
                      ): void => {
                        setFormData({
                          ...formData,
                          email: e.target.value,
                        });
                      },
                    }}
                  />
                  <Button
                    className="bg_linear p-[10px] rounded-lg w-full whitespace-nowrap text-white"
                    onClick={(): void => {
                      senOtp();
                    }}
                    disabled={isSendingOtp}
                  >
                    {isSendingOtp ? "Sending OTP..." : "Send Otp"}
                  </Button>
                </Box>
              </Box>
            )}
          </>
        ) : (
          passwordUpdated && (
            <Box className="flex flex-col items-center justify-center text-center">
              <Typography
                textSize="text-[18px]"
                className="text-green-600 font-semibold"
              >
                Your password has been updated successfully!
              </Typography>
              <Typography className="opacity-70">
                You can now log in with your new password.
              </Typography>
            </Box>
          )
        )}


        <Box className="flex justify-center mt-3">
          <Box className="bg-[#f3f3f3] hover:bg-[#e7e7e7] px-6 py-2 rounded-full text-sm text-gray-600 transition">
            Don’t have an account?{" "}
            <span
              className="text_linear font-medium cursor-pointer hover:underline"
              onClick={(): void => {
                props.setForgot && props.setForgot(false);
                props.setState &&
                  props.setState({
                    forgot: false,
                    openLogin: true,
                    openModal: true,
                    openSignUp: false,
                  });
              }}
            >
              Create one free →
            </span>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
