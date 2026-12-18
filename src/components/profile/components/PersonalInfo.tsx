"use client"
import { IUserBase } from "@/interface/iUser";
import { Box, Button, Input, Typography } from "@/components/ui-elements";
import { getFontSizeCss } from "@/styles/font-size";
import ProfileImage from "@/components/profile/ProfileImage";
import React, { useRef, useState, useEffect } from "react";
import api from "@/services/api";
import toast from "react-hot-toast";
import { setPurHistory, setUserInfo } from "@/redux/reducer/actionDataReducer";
import { useDispatch } from "react-redux";
import imageCompression from "browser-image-compression";
import DeleteAccount from "@/components/profile/components/DeleteAccount";
import ChangePassword from "@/components/profile/components/ChangePassword";
import {
  isValidPhoneNumber, parsePhoneNumber, Country
} from "react-phone-number-input";
import PhoneInputField from "@/components/ui-elements/PhoneInputField";
import { setCookieValWithoutEnc } from "@/utils/auth-datas";
import { Mail, Pencil, Phone, Trash2, User, Lock, Loader2, X } from "lucide-react";

const normalizeContactNo = (value?: string | null): string => {
  if (!value) return "";
  const normalized = value.toString().trim();
  if (normalized.toLowerCase() === "null") return "";
  return normalized;
};

export default function PersonalInfo({ userBase }: { userBase: IUserBase }) {
  const dispatch = useDispatch();
  const [name, setName] = useState<string>(userBase.user.name);
  const [userName, setUserName] = useState<string>(userBase.user.user_name);
  const [userBio, setUserBio] = useState<string>(userBase.user.bio ?? "");
  const [contactNo, setContactNo] = useState<string>(normalizeContactNo(userBase.user.contact_no));
  const [editingField, setEditingField] = useState<null | "name" | "username" | "bio" | "contact_no" | "email">(null);
  const [errors, setErrors] = useState<{ contact_no?: string }>({});
  const [CountryCode, setCountryCode] = useState<Country>('IN')
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [newEmail, setNewEmail] = useState<string>("");
  const [emailOtp, setEmailOtp] = useState<string>("");
  const [emailOtpSent, setEmailOtpSent] = useState<boolean>(false);
  const [emailCanResend, setEmailCanResend] = useState<boolean>(false);
  const [emailResendTimer, setEmailResendTimer] = useState<number>(30);
  const [emailOtpResponseLen, setEmailOtpResponseLen] = useState<number | null>(null);
  const [isSendingEmailOtp, setIsSendingEmailOtp] = useState<boolean>(false);
  const [isChangingEmail, setIsChangingEmail] = useState<boolean>(false);
  const emailTimerRef = useRef<number | null>(null);

  const clearEmailTimer = () => {
    if (emailTimerRef.current !== null) {
      window.clearInterval(emailTimerRef.current);
      emailTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearEmailTimer();
  }, []);

  const startEmailTimer = () => {
    clearEmailTimer();
    setEmailResendTimer(30);
    setEmailCanResend(false);

    emailTimerRef.current = window.setInterval(() => {
      setEmailResendTimer((prev) => {
        if (prev <= 1) {
          clearEmailTimer();
          setEmailCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const sendEmailOtp = () => {
    if (!newEmail) {
      toast.error("Please enter new email.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (newEmail.toLowerCase() === userBase.user.email.toLowerCase()) {
      toast.error("New email cannot be the same as old email.");
      return;
    }

    setIsSendingEmailOtp(true);
    api.sentOtp({ type: "change_email", email: newEmail })
      .then((res) => {
        if (res.success) {
          toast.success(res.msg || "OTP sent successfully.");
          setEmailOtpResponseLen(res.length || 6);
          setEmailOtpSent(true);
          startEmailTimer();
        } else {
          toast.error(res.msg || "Failed to send OTP.");
        }
      })
      .catch((err) => {
        console.error(err);
        toast.error("Something went wrong");
      })
      .finally(() => {
        setIsSendingEmailOtp(false);
      });
  };

  const handleChangeEmail = () => {
    if (!emailOtp) {
      toast.error("Please enter OTP.");
      return;
    }
    if (emailOtpResponseLen && emailOtp.length !== emailOtpResponseLen) {
      toast.error(`OTP must be ${emailOtpResponseLen} digits.`);
      return;
    }

    setIsChangingEmail(true);
    api.changeEmail({ new_email: newEmail, otp: emailOtp })
      .then((res) => {
        if (res.success) {
          toast.success(res.msg || "Email updated successfully.");

          if (res.session) {
            Object.entries(res.session).forEach(([key, value]) => {
              if (value) {
                setCookieValWithoutEnc(key, value as string, true);
              }
            });
          }

          api.getUser()
            .then((userData) => {
              if (userData.success) {
                dispatch(setUserInfo(userData));
              }
            })
            .catch((err) => {
              console.error("Failed to fetch updated user:", err);
            });

          setEditingField(null);
          setNewEmail("");
          setEmailOtp("");
          setEmailOtpSent(false);
          clearEmailTimer();
        } else {
          toast.error(res.msg || "Failed to change email.");
        }
      })
      .catch((err) => {
        console.error(err);
        toast.error("Something went wrong");
      })
      .finally(() => {
        setIsChangingEmail(false);
      });
  };

  const handleEditEmailClick = () => {
    setNewEmail("");
    setEmailOtp("");
    setEmailOtpSent(false);
    setEmailCanResend(false);
    setEmailOtpResponseLen(null);
    clearEmailTimer();
    setEditingField("email");
  };

  function validatePhone(value: string): string {
    if (!value || value.trim() === "") return "Contact number is required.";

    const phoneNumber = parsePhoneNumber(value);
    if (phoneNumber?.country) {
      setCountryCode(phoneNumber.country);
    }

    if (!isValidPhoneNumber(value)) return "Enter a valid contact number.";

    if (phoneNumber?.country === "IN") {
      const nationalNumber = phoneNumber.nationalNumber?.replace(/\D/g, "") || "";
      if (nationalNumber.length !== 10) {
        return "For India, please enter exactly 10 digits.";
      }
    }

    return "";
  }

  function updateProfile(file?: File, updateDp: string = "0", onlyPhoto: boolean = false): void {
    const payload = {
      name: onlyPhoto ? userBase.user.name : name,
      photo_uri: file,
      update_dp: updateDp,
      user_name: onlyPhoto ? userBase.user.user_name : userName,
      bio: onlyPhoto ? (userBase.user.bio ?? "") : (userBio || ""),
      contact_no: onlyPhoto ? normalizeContactNo(userBase.user.contact_no) : normalizeContactNo(contactNo),
    };

    api.updateUser(payload).then((data: IUserBase): void => {
      if (data.success) {
        dispatch(setUserInfo(data));
        dispatch(setPurHistory(data.purHistory));
        if (onlyPhoto) {
          setName(data.user.name);
          setUserName(data.user.user_name);
          setUserBio(data.user.bio ?? "");
          setContactNo(normalizeContactNo(data.user.contact_no));
          setEditingField(null);
        }
      } else {
        toast.error(data.msg);
      }
    }).catch((): void => {
      toast.error("Something went wrong");
    }).finally((): void => {
      setEditingField(null);
    })
  }

  function loadPhotos(): void {
    if (inputRef && inputRef.current) {
      inputRef.current?.click();
    }
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file: File = event.target.files[0];
      if (file) {
        const options = { maxSizeMB: 1, maxWidthOrHeight: 100, useWebWorker: true };
        imageCompression(file, options).then((newFile: File): void => {
          toast.success("Profile photo updated successfully");
          updateProfile(newFile, "1", true);
        }).catch((): void => {
          toast.error("Something went wrong");
        })
      }
    }
  };

  const handleEditClick = (field: "name" | "username" | "bio" | "contact_no") => {
    setName(userBase.user.name);
    setUserName(userBase.user.user_name);
    setUserBio(userBase.user.bio ?? "");
    setContactNo(normalizeContactNo(userBase.user.contact_no));
    setErrors({});
    setEditingField(field);
  };

  return (
    <Box className="bg-gradient-to-br from-rose-50 to-rose-100/40 rounded-[32px] p-4 sm:p-10 shadow-sm border border-rose-100 animate-in fade-in duration-300">

      <Input
        ref={inputRef}
        type="file"
        accept=".png, .jpg, .jpeg"
        className="hidden"
        onChange={handleFileChange}
      />

      <Typography textSize="text-2xl" className="font-bold text-slate-800">
        Personal Info
      </Typography>
      <Box className="bg-white rounded-3xl p-5  shadow-sm border border-rose-100 mb-5 mt-2 flex flex-col sm:flex-row  sm:items-center sm:justify-between gap-5">
        <Box className="flex items-center gap-4">
          <ProfileImage
            src={userBase.user.photo_uri}
            name={userBase.user.name}
            className="w-14 h-14 shrink-0 rounded-full overflow-hidden border border-gray-200 shadow-sm object-cover"
          />

          <Box>
            <Typography textSize="text-base sm:text-lg" className="font-semibold text-gray-800">
              Profile Photo
            </Typography>
            <Typography textSize="text-sm" className="text-gray-500">
              PNG, JPG up to 5MB
            </Typography>
          </Box>

        </Box>

        {/* RIGHT SIDE */}
        <Box className="flex flex-col sm:flex-row gap-3 sm:items-center w-full sm:w-auto">
          <Button
            onClick={loadPhotos}
            className="w-full sm:w-auto rounded-xl bg_linear px-5 py-2 text-white transition hover:opacity-90"
          >
            Update
          </Button>

          {userBase.user.photo_uri && (
            <Button
              onClick={() => updateProfile(undefined, "1", true)}
              className="text-sm text-gray-500 transition hover:text-red-500"
            >
              Remove
            </Button>
          )}
        </Box>
      </Box>

      <Box className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 mb-5">

        {/* ---------------- NAME ---------------- */}
        <Box className="group flex min-h-[90px] flex-col justify-center rounded-3xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">

          <Typography textSize="text-[11px]" className="flex items-center gap-2 tracking-widest text-rose-400 font-semibold mb-2">
            <User size={18} className="text-rose-400" />
            FULL NAME
          </Typography>

          {editingField === "name" ? (
            <Box className="flex items-center gap-2">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 bg-rose-50 border border-rose-200 rounded-lg px-3 py-1.5 text-sm"
                autoFocus
              />

              <Button
                onClick={() => {
                  if (name !== userBase.user.name) updateProfile();
                  setEditingField(null);
                }}
                className="w-8 h-8 rounded-full bg-rose-400 text-white flex items-center justify-center text-xs"
              >
                ✓
              </Button>

              <Button
                onClick={() => {
                  setName(userBase.user.name);
                  setEditingField(null);
                }}
                className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs"
              >
                <X size={16} />
              </Button>
            </Box>
          ) : (
            <Box className="flex justify-between items-center">
              <Typography textSize="text-base" className="font-semibold text-gray-800">
                {name}
              </Typography>

              <Button
                onClick={() => handleEditClick("name")}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-gray-600 lg:opacity-0 transition lg:group-hover:opacity-100 hover:bg-rose-100 hover:text-rose-700"
              >
                <Pencil size={16} />
              </Button>
            </Box>
          )}
        </Box>

        <Box className="group flex min-h-[90px] flex-col justify-center rounded-3xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md">
          <Typography textSize="text-[11px]" className="flex items-center gap-2 tracking-widest text-rose-400 font-semibold mb-2">
            <Phone size={16} className="text-rose-400" />
            PHONE NUMBER
          </Typography>

          {editingField === "contact_no" ? (
            <Box className="flex flex-col gap-2">
              <Box className="flex items-start gap-2">
                <Box className="flex-1">
                  <PhoneInputField
                    value={contactNo}
                    defaultCountry={CountryCode?.toLowerCase()}
                    onChange={(phone) => {
                      setContactNo(phone);
                      const phoneNumber = parsePhoneNumber(phone);
                      if (phoneNumber?.country) setCountryCode(phoneNumber.country);
                      setErrors({ contact_no: validatePhone(phone) });
                    }}
                    placeholder="Enter your mobile number"
                    hasError={!!errors.contact_no}
                  />
                </Box>

                <Button
                  disabled={!!errors.contact_no}
                  onClick={() => {
                    const phoneError = validatePhone(contactNo);
                    setErrors({ contact_no: phoneError });
                    if (!phoneError && contactNo !== userBase.user.contact_no) {
                      updateProfile();
                      return;
                    }
                    if (!phoneError) {
                      setEditingField(null);
                    }
                  }}
                  className="w-8 h-8 rounded-full bg-rose-400 text-white flex items-center justify-center disabled:opacity-40 text-xs"
                >
                  ✓
                </Button>

                <Button
                  onClick={() => {
                    setContactNo(userBase.user.contact_no);
                    setEditingField(null);
                  }}
                  className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs"
                >
                  <X size={16} />
                </Button>
              </Box>
              {errors.contact_no && (
                <Typography textSize="text-xs" className="text-red-500 pl-1">
                  {errors.contact_no}
                </Typography>
              )}
            </Box>
          ) : (
            <Box className="flex justify-between items-center">
              <Typography textSize="text-base" className="font-semibold text-gray-800">
                {contactNo || "Add your contact number"}
              </Typography>

              <Button
                onClick={() => handleEditClick("contact_no")}
                className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 
              lg:opacity-0 lg:group-hover:opacity-100 transition 
              flex items-center justify-center hover:bg-rose-100 hover:text-rose-700">
                <Pencil size={16} />
              </Button>
            </Box>
          )}
        </Box>
      </Box>

      {/* ---------------- EMAIL ---------------- */}
      <Box className="group flex min-h-[90px] flex-col justify-center rounded-3xl border border-rose-100 bg-white p-4 shadow-sm transition hover:shadow-md mb-8">
        <Typography
          textSize="text-xs"
          className="flex items-center gap-2 tracking-widest text-rose-400 font-semibold mb-3"
        >
          <Mail size={16} className="text-rose-400" />
          EMAIL ADDRESS
        </Typography>

        {editingField === "email" ? (
          <Box className="flex flex-col gap-4 w-full animate-in fade-in slide-in-from-top-2 duration-200">
            {/* Old Email */}
            <Box className="flex flex-col">
              <Typography textSize="text-sm" className="font-semibold text-slate-700 mb-1.5 text-left">
                Old Email
              </Typography>
              <Input
                value={userBase.user.email}
                disabled
                className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 font-medium cursor-not-allowed select-none"
              />
            </Box>

            {/* New Email */}
            <Box className="flex flex-col">
              <Typography textSize="text-sm" className="font-semibold text-slate-700 mb-1.5 text-left">
                New Email
              </Typography>
              <Input
                type="email"
                placeholder="Enter new email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                disabled={emailOtpSent}
                className={`w-full h-12 px-4 rounded-xl border ${emailOtpSent
                  ? "border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed select-none"
                  : "border-gray-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none text-gray-800 bg-white"
                  } transition-all text-[15px] font-medium`}
              />
            </Box>

            {/* Enter OTP (if sent) */}
            {emailOtpSent && (
              <Box className="flex flex-col">
                <Typography textSize="text-sm" className="font-semibold text-slate-700 mb-1.5 text-left">
                  Enter OTP
                </Typography>
                <Input
                  type="text"
                  placeholder="Enter OTP"
                  value={emailOtp}
                  onChange={(e) => setEmailOtp(e.target.value.replace(/\D/g, "").slice(0, emailOtpResponseLen || 6))}
                  className="w-full h-12 px-4 rounded-xl border border-gray-300 focus:border-rose-400 focus:ring-2 focus:ring-rose-100 outline-none transition-all text-[15px] text-gray-800 bg-white placeholder-gray-400 font-medium"
                />

                {/* Timer / Resend OTP */}
                <Box className="mt-1.5 text-left">
                  {emailCanResend ? (
                    <Button
                      onClick={sendEmailOtp}
                      className="text-xs text-blue-600 hover:text-blue-800 underline font-semibold bg-transparent border-none p-0 cursor-pointer outline-none"
                    >
                      Resend OTP
                    </Button>
                  ) : (
                    <Typography textSize="text-xs" className="text-gray-500">
                      Resend OTP in {emailResendTimer} sec
                    </Typography>
                  )}
                </Box>
              </Box>
            )}

            {/* Buttons */}
            <Box className="flex items-center gap-3 mt-2">
              {emailOtpSent ? (
                <Button
                  onClick={handleChangeEmail}
                  disabled={isChangingEmail || !emailOtp || (emailOtpResponseLen !== null && emailOtp.length !== emailOtpResponseLen)}
                  className="rounded-xl bg_linear px-6 py-2.5 text-white font-bold transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 border-none"
                >
                  {isChangingEmail ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Changing...
                    </>
                  ) : (
                    "Change Email"
                  )}
                </Button>
              ) : (
                <Button
                  onClick={sendEmailOtp}
                  disabled={isSendingEmailOtp || !newEmail}
                  className="rounded-xl bg_linear px-6 py-2.5 text-white font-bold transition hover:opacity-90 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 border-none"
                >
                  {isSendingEmailOtp ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending OTP...
                    </>
                  ) : (
                    "Send OTP"
                  )}
                </Button>
              )}

              <Button
                onClick={() => {
                  setEditingField(null);
                  setNewEmail("");
                  setEmailOtp("");
                  setEmailOtpSent(false);
                  clearEmailTimer();
                }}
                className="rounded-xl border border-gray-200 bg-white px-6 py-2.5 text-gray-600 font-semibold transition hover:bg-gray-50 cursor-pointer outline-none"
              >
                Cancel
              </Button>
            </Box>
          </Box>
        ) : (
          <Box className="flex justify-between items-center">
            <Typography
              textSize="text-lg"
              className="font-semibold text-slate-800"
            >
              {userBase.user.email}
            </Typography>

            <Button
              onClick={handleEditEmailClick}
              className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 
        lg:opacity-0 lg:group-hover:opacity-100 transition 
        flex items-center justify-center hover:bg-rose-100 hover:text-rose-700"
            >
              <Pencil size={16} />
            </Button>
          </Box>
        )}
      </Box>


      {/* ---------------- CHANGE PASSWORD ---------------- */}
      <Box className="group rounded-3xl border border-rose-100 bg-white p-5 shadow-sm transition hover:shadow-md mb-8">
        <Box className="flex items-start justify-between gap-4">

          <Box className="flex-1">
            <Typography
              textSize="text-xs"
              className="mb-2 flex items-center gap-2 font-semibold tracking-widest text-rose-400"
            >
              <Lock size={16} className="text-rose-400" />
              CHANGE PASSWORD
            </Typography>

            <Typography
              textSize="text-base"
              className="font-semibold text-slate-800"
            >
              Keep your account secure
            </Typography>

            <Typography
              textSize="text-sm"
              className="mt-1 text-slate-500"
            >
              Update your password to protect your account and keep it secure.
            </Typography>
          </Box>

          <ChangePassword
            userBase={userBase}
            className="group relative inline-flex items-center justify-center gap-2 h-11 min-w-[120px] px-5 rounded-2xl border border-rose-200/80 bg-gradient-to-br from-rose-50 via-white to-pink-50 text-rose-600 font-semibold text-sm shadow-sm shadow-rose-100/60 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-rose-300 hover:shadow-md hover:shadow-rose-200/50 hover:bg-rose-100 active:scale-[0.96]"
          />

        </Box>
      </Box>

      <Box className="bg-red-50 border border-red-200 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:bg-red-100 transition-all duration-200">
        <Box className="flex items-start sm:items-center gap-4 flex-1">

          <Box className="w-10 h-10 shrink-0 rounded-xl bg-red-100 flex items-center justify-center">
            <Trash2 size={18} className="text-red-500" />
          </Box>
          <Box className="flex-1">
            <Typography
              className="text-red-600 font-semibold"
              textSize={getFontSizeCss("small_h2")}
            >
              Delete Account
            </Typography>

            <Typography
              className="text-gray-500 mt-1 text-sm sm:text-base">
              Permanently remove your account and all associated data.
            </Typography>
          </Box>

        </Box>

        {/* RIGHT BUTTON */}
        <DeleteAccount
          userBase={userBase}
          className="w-full sm:w-auto
              px-4 py-2 rounded-xl 
              border border-red-300 
              text-red-600 
              hover:bg-red-200 
              transition"
        />
      </Box></Box >
  );
}
