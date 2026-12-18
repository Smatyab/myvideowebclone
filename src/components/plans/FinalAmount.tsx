"use client";
import { Box, Span, Typography } from "@/components/ui-elements"
import { IPromoCode } from '@/interface/iOrder'
import { ISubplan } from '@/interface/iPricePlan'
import { addDays, format } from 'date-fns';

interface Props {
    promoData?: IPromoCode,
    currency: string
    planDetail: ISubplan
    numberOfUsers: number;
    itemTotal: number;
    additionalUserCharge: number;
    payableAmount: number;
    basePrice: number;
}

export default function FinalAmount(props: Props) {

    function getEndDate(validity: number): string {
        const currentDate: Date = new Date();
        let totalValidity = validity;

        if (props.promoData && props.promoData.additional_days > 0) {
            totalValidity += props.promoData.additional_days;
        }

        const futureDate: Date = addDays(currentDate, totalValidity);
        return format(futureDate, "MMMM dd, yyyy");
    }

    return (
        <Box className={`flex flex-col gap-2.5 bg-[#fdf2f8]/40 border border-pink-100/50 px-4 my-3 p-4 rounded-2xl shadow-xs font-semibold`}>
            <Typography textSize="text-sm font-extrabold text-slate-800 mb-1 uppercase tracking-wider">
                Order summary
            </Typography>

            <Box className="flex justify-between items-center text-sm">
                <Typography className="text-slate-500 font-medium">Plan Duration</Typography>
                <Typography className="text-slate-800 font-bold">{props.planDetail.details.total_day} Days</Typography>
            </Box>

            {props.promoData && props.promoData.additional_days > 1 &&
                <Box className="flex justify-between items-center text-sm text-green-600">
                    <Typography className="font-semibold">
                        Additional Days Added
                    </Typography>
                    <Typography className="font-bold">
                        + {props.promoData?.additional_days} Days
                    </Typography>
                </Box>
            }

            <Box className="flex justify-between items-center text-sm">
                <Typography className="text-slate-500 font-medium">Item Total</Typography>
                <Typography className='flex flex-col text-end font-bold text-slate-800'>
                    {props.planDetail.details.base_price &&
                        <Span className='line-through decoration-slate-400 text-slate-400 text-xs font-medium'>
                            {props.planDetail.details.curSymbol}{props.planDetail.details.base_price}
                        </Span>
                    }
                    <Span>{props.planDetail.details.curSymbol}{props.planDetail.details.final_price}</Span>
                </Typography>
            </Box>

            {props.numberOfUsers > 1 &&
                <Box className="flex justify-between items-center text-sm text-red-600">
                    <Typography className="font-semibold">Additional User Charge</Typography>
                    <Typography className="font-bold">
                        + {props.planDetail.details.curSymbol}{props.additionalUserCharge}
                    </Typography>
                </Box>
            }

            {props.promoData &&
                <Box className="flex justify-between items-center text-sm text-green-600">
                    <Typography className="font-semibold">
                        Promo Code Discount
                    </Typography>
                    <Typography className="font-bold">
                        - {props.promoData.curSymbol}{props.promoData.saving}
                    </Typography>
                </Box>
            }

            <Box className="h-[1px] bg-pink-100/50 my-1" />

            <Box className="flex justify-between items-center font-bold">
                <Typography textSize="text-base" className="font-black text-slate-800">To Pay</Typography>
                <Typography textSize="text-lg" className="font-black text-[#be185d]">
                    {props.promoData ? `${props.promoData.curSymbol}${props.promoData.amount}`
                        : `${props.planDetail.details.curSymbol}${props.payableAmount}`}
                </Typography>
            </Box>

            <Box className="flex justify-between items-center text-xs text-slate-400 font-medium mt-1">
                <Typography>Ends on</Typography>
                <Typography className="font-semibold text-slate-500">
                    {getEndDate(props.planDetail.details.total_day)}
                </Typography>
            </Box>
        </Box>
    )
}
