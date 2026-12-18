import { DefaultCC } from "@/assets/svg/payment-icon/DefaultCC";
import { Visa } from "@/assets/svg/stripe-utills/Visa";
import { MastercardIcon } from "@/assets/svg/stripe-utills/Mastercard";
import { Amex } from "@/assets/svg/stripe-utills/Amex";
import { Discover } from "@/assets/svg/stripe-utills/Discover";
import { JCB } from "@/assets/svg/stripe-utills/JCB";
import { UnionPay } from "@/assets/svg/stripe-utills/UnionPay";


export function getCardIconSvg(brand: string) {
    const cards: any = {
        visa: Visa,
        mastercard: MastercardIcon,
        amex: Amex,
        discover: Discover,
        jcb: JCB,
        unionpay: UnionPay,
    };
    return cards[brand] || DefaultCC;
}

export function capitalizeFirstLetter(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

export const formatExpiryDate = (expMonth: number, expYear: number): string => {
    const formattedMonth = expMonth < 10 ? `0${expMonth}` : `${expMonth}`;
    const formattedYear = expYear.toString().slice(-2);
    return `${formattedMonth}/${formattedYear}`;
};
