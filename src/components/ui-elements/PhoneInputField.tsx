"use client";
import React from "react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { Phone } from "lucide-react";

interface PhoneInputFieldProps {
    value: string;
    onChange: (phone: string) => void;
    defaultCountry?: any;
    placeholder?: string;
    hasError?: boolean;
    disabled?: boolean;
    className?: string;
}

export default function PhoneInputField({
    value,
    onChange,
    defaultCountry = "IN",
    placeholder = "Enter your mobile number",
    hasError = false,
    disabled = false,
    className = "",
}: PhoneInputFieldProps) {
    const handlePhoneChange = (val: string | undefined) => {
        onChange(val ?? "");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        const val = value || "";
        const isValid = isValidPhoneNumber(val);

        if (!isValid) return;

        const allowedKeys = [
            "Backspace",
            "Delete",
            "ArrowLeft",
            "ArrowRight",
            "Tab",
        ];

        if (e.ctrlKey || e.metaKey) return;

        if (!allowedKeys.includes(e.key)) {
            e.preventDefault();
        }
    };

    const inputClass =
        "w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 outline-none transition-all text-base bg-white";

    const country = defaultCountry ? defaultCountry.toUpperCase() : "IN";

    return (
        <div className={`country-phonenumber rounded-2xl relative ${className}`}>
            <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 z-10" />
            <PhoneInput
                placeholder={placeholder}
                value={value}
                onChange={handlePhoneChange}
                onKeyDown={handleKeyDown}
                defaultCountry={country}
                countryCallingCodeEditable={false}
                flagComponent={() => <></>}
                disabled={disabled}
                className={`${inputClass} pl-10! ${hasError
                    ? "border-red-500 focus-within:border-red-500 focus-within:ring-red-100"
                    : "focus-within:border-rose-500 focus-within:ring-rose-100"
                    } py-3 phone-input flag-removed`}
            />
            <style>{`
                .flag-removed .PhoneInputCountry {
                    display: none !important;
                }
            `}</style>
        </div>
    );
}
