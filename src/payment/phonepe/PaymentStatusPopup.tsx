import { X } from "lucide-react";
import PhonePeCommonPopup from "@/payment/phonepe/PhonePeCommonPopup";
import { Box, Button, NonDraggableImage, Typography } from "@/components/ui-elements";

interface PaymentStatusPopupProps {
    open: boolean;
    status: "SUCCESS" | "FAILED";
    onClose: () => void;
    onRetry?: () => void;
    message?: string;
    retryLabel?: string;
}

export default function PaymentStatusPopup({
    open,
    status,
    onClose,
    onRetry,
    message,
    retryLabel,
}: PaymentStatusPopupProps) {
    const isSuccess = status === "SUCCESS";
    return (
        <PhonePeCommonPopup open={open}>

            {isSuccess && (
                <Button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 bg-slate-300 rounded-full transition-all z-10">
                    <X size={16} color="#808080" />
                </Button>
            )}

            <Box className="px-6 py-8">
                <Box className={`relative ${isSuccess ? "h-48 bg-emerald-50 rounded-2xl" : ""} flex items-center justify-center mb-3`}>
                    <Box className={isSuccess ? "w-48" : "w-20"}>
                        <NonDraggableImage
                            src={
                                isSuccess
                                    ? "/images/payment-successfull.gif"
                                    : "/images/payment-failed.png"
                            }
                            alt={isSuccess ? "Payment Success" : "Payment Failed"}
                            className="object-contain w-full"
                        />
                    </Box>
                </Box>

                <Box className="text-center flex flex-col items-center gap-2">
                    <Typography textSize="max-sm:text-[18px] text-[20px]" className="font-semibold">
                        {isSuccess ? "Payment Successful!" : "Payment could not be made"}
                    </Typography>

                    <Typography className="text-gray-600">
                        {isSuccess
                            ? "Your transaction has been completed successfully. A receipt has been sent to your email."
                            : (message || "Looks like the payment couldn’t be completed. Please try again.")}
                    </Typography>

                    {!isSuccess ? (
                        <>
                            <Button
                                onClick={onRetry}
                                className="w-full bg-[#670fc4] text-white py-3 text-[18px] rounded-lg"
                            >
                                {retryLabel || "Retry Payment"}
                            </Button>

                            <Button
                                onClick={onClose}
                                className="text-[#670fc4] font-semibold text-[18px] mt-2"
                            >
                                Close
                            </Button>
                        </>
                    ) : null}
                </Box>
            </Box>

        </PhonePeCommonPopup>
    )
}
