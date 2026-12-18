"use client"
import React, { useEffect, useRef, useState } from "react";
import {
    Box,
    Button,
    Input,
    NonDraggableImage,
    Typography,
} from "@/components/ui-elements";
import { ChevronDown, X } from "lucide-react";
import { boxStyle, inputStyle } from "@/payment/stripe/utils/stripe-utils";
import { IPromoCode } from "@/interface/iOrder";
import paymentApi from "@/services/payment-api";
import toast from "react-hot-toast";
import { PromoCodeIcon } from "@/assets/svg/coupon-icon/PromoCodeIcon";

interface CouponBoxProps {
    promoData?: IPromoCode | undefined;
    setPromoData: React.Dispatch<React.SetStateAction<IPromoCode | undefined>>
    price: number
    promoCode: string
    setPromoCode: React.Dispatch<React.SetStateAction<string>>
    showSuccess: boolean
    setShowSuccess: React.Dispatch<React.SetStateAction<boolean>>
    type: number
}

export const CouponBox: React.FC<CouponBoxProps> = ({
    promoData,
    setPromoData,
    price,
    setPromoCode,
    promoCode,
    showSuccess,
    setShowSuccess,
    type
}) => {

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [height, setHeight] = useState<number>(0);
    const contentRef = useRef<HTMLDivElement | null>(null);
    const [showPopup, setShowPopup] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        if (contentRef.current) {
            setHeight(isOpen ? contentRef.current.scrollHeight : 0);
        }
    }, [isOpen]);

    useEffect(() => {
        if (showSuccess) {
            setShowPopup(true);
            setTimeout(() => {
                setShowPopup(false);
            }, 2500);
        }
    }, [showSuccess]);

    const applyPromoCode = (amountBeforeCoupon: number) => {
        if (!promoCode.trim()) {
            toast.error("Please enter a valid coupon code.");
            return;
        }
        setIsLoading(true);
        paymentApi.promoCode({
            amount: amountBeforeCoupon,
            code: promoCode,
            type: type
        })
            .then((data) => {
                if (data.success) {
                    toast.success(data.msg);
                    setPromoData(data);
                    setTimeout(() => setShowSuccess(true), 300);
                } else {
                    toast.error(data.msg);
                }
            })
            .catch((error) => {
                toast.error(error);
            })
            .finally(() => {
                setIsLoading(false);
            });
    };
    const handleCloseCouponBox = () => {
        setShowSuccess(false);
        setPromoCode("");
        setPromoData(undefined);
    };
    return (
        <>
            {/* <Box 
            // className="mb-3"
            > */}
            {!showSuccess ? (
                <Box>
                    <Box className="max-lg:px-0">
                        <Box
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                cursor: "pointer",
                            }}
                            onClick={() => setIsOpen(!isOpen)}>
                            <Box className="flex gap-1 items-center">
                                <Typography className="text_linear font-semibold">
                                    Have a coupon code?
                                </Typography>
                                <ChevronDown
                                    size={18}
                                    className={`text-[#6930ca] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                                />
                            </Box>
                        </Box>
                    </Box>
                    <Box
                        style={{
                            maxHeight: height,
                            transition: "max-height 0.3s ease-in-out",
                            overflow: "hidden",
                        }}>
                        <Box
                            ref={contentRef}
                            className="flex justify-between w-full gap-3">
                            <Box className="w-full relative rounded-lg" style={{ ...boxStyle }}>
                                <Input
                                    style={{
                                        ...inputStyle,
                                        width: "100%",
                                        height: "100%",
                                        paddingLeft: "10px",
                                    }}
                                    value={promoCode}
                                    onChange={(e) => setPromoCode(e.target.value)}
                                    placeholder="Enter coupon code here"
                                    disabled={isLoading}
                                    onKeyDown={(event) => {
                                        if (event.key == "Enter" && !isLoading) {
                                            applyPromoCode(price);
                                        }
                                    }}
                                />
                                {promoCode && !isLoading && (
                                    <Button
                                        onClick={() => setPromoCode("")}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2"
                                    >
                                        <X size={16} color="#000000" />
                                    </Button>
                                )}
                            </Box>

                            <Button
                                onClick={() => applyPromoCode(price)}
                                // className="bg_linear p-2 rounded-lg text-white px-4"
                                className="bg hover:bg p-2 rounded-lg text-white px-4"
                                style={{ opacity: (promoCode.trim() && !isLoading) ? 1 : 0.7 }}
                                disabled={!promoCode.trim() || isLoading}
                            >
                                {isLoading ? "Applying..." : "Apply"}
                            </Button>
                        </Box>
                    </Box>
                </Box>
            ) : (
                <Box className="success-message flex justify-between items-center px-3 py-3.75 max-sm:py-2 bg-green-100 rounded-lg">
                    <Typography className="text-green-800 font-bold">
                        Your coupon has been applied successfully!
                    </Typography>
                    <Button onClick={handleCloseCouponBox} className="close-btn">
                        <X size={16} color="#721c24" />
                    </Button>
                </Box>
            )}
            {/* </Box> */}

            {showPopup && (
                <Box className="absolute top-0 left-0 w-full h-full flex justify-center items-center bg-black/30 z-50">
                    <Box
                        className="bg-white min-w-fit rounded-lg border-[#b4bbce] p-6 pt-16 px-20 text-center shadow-lg relative">
                        <Box className="absolute -top-12 w-[55%] flex justify-center items-center">
                            <PromoCodeIcon />
                        </Box>
                        <NonDraggableImage
                            src="/images/coupon.gif"
                            alt="coupon gif"
                            className="object-contain w-full align-center justify-center absolute top-[-70px] left-0"
                        />
                        <Box className="flex flex-col gap-3">
                            <Typography
                                textSize="text-[18px]"
                                className="text-black font-bold mt-3">
                                {promoCode} Applied..!!
                            </Typography>
                            <Typography variant="h3" className="font-semibold">
                                {/* ₹{promoData}/- */}
                                {promoData?.curSymbol}{promoData?.saving}
                            </Typography>
                            <Typography textSize="text-[12px]" className="text-[#9CA6C3]">
                                saved! That feels amazing, right?
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            )}
        </>
    );
};
