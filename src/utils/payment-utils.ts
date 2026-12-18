import { IPurchaseHistory, IUser, IUserBase } from "@/interface/iUser";
import { FacebookEvent, facebookEvent } from "@/components/seo-meta/AddFbEvent";

export function getPurchaseDetail(_: { id: string; type: number | string }): IPurchaseHistory {
    return {
        amount: "",
        color: "",
        height: 0,
        image: "",
        name: "",
        purchase_date: "",
        status: "",
        transaction_id: "",
        width: 0,
        id: _.id, type: _.type
    }
}

export function isPurchased(
    purchaseItemProps: IPurchaseHistory[],
    { id, type }: { id: string; type: number | string }
): boolean {
    return purchaseItemProps.some((purchaseItem: IPurchaseHistory) => purchaseItem.id === id && purchaseItem.type === type);
}

export const getEventUser = (user: IUser) => {
    return {
        name: user.name,
        number: user.number,
        email: user.email,
        photo_uri: user.photo_uri
    }
}

export function addToCartEvent(currentData: string | {
    id: string,
    type: number | string
}[], amount: number, currency: string, name: string, userBase?: IUserBase): void {

    const productData = {
        product_name: name,
        plan: typeof currentData == "string" ? currentData : currentData[0]?.id,
        value: amount,
        currency: currency,
    }

    facebookEvent(FacebookEvent.InitiateCheckout, { ...productData });

    if (typeof window !== 'undefined') {
        // @ts-ignore
        window.dataLayer = window.dataLayer || [];
        // @ts-ignore
        window.dataLayer.push({
            event: 'add_to_cart',
            value: amount,
            currency: currency
        });
    }
}


export function initiateCheckout(currentData: string | {
    id: string,
    type: number | string
}[], amount: number, currency: string, name: string, userBase?: IUserBase): void {

    const productData = {
        product_name: name,
        plan: typeof currentData == "string" ? currentData : currentData[0]?.id,
        value: amount,
        currency: currency,
    }

    facebookEvent(FacebookEvent.InitiateCheckout, { ...productData });

    if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            event: 'begin_checkout',
            value: amount,
            currency: currency
        });
    }
}

export function successFacebookEvent(currentData: string | {
    id: string,
    type: number | string
}[], amount: number, currency: string, name: string, userBase?: IUserBase): void {

    const productData = {
        product_name: name,
        plan: typeof currentData == "string" ? currentData : currentData[0]?.id,
        value: amount,
        currency: currency,
    }

    facebookEvent(FacebookEvent.PURCHASE, { ...productData });

    if (typeof window !== 'undefined') {
        // @ts-ignore
        window.dataLayer = window.dataLayer || [];
        // @ts-ignore
        window.dataLayer.push({
            event: 'purchase_done',
            transaction_id: 'TX-' + new Date().getTime(),
            value: amount,
            currency: currency
        });
    }
}

export function failedFacebookEvent(currentData: string | {
    id: string,
    type: number | string
}[], amount: number, currency: string, name: string, userBase?: IUserBase): void {

    const productData = {
        product_name: name,
        plan: typeof currentData == "string" ? currentData : currentData[0]?.id,
        value: amount,
        currency: currency,
    }
    facebookEvent(
        typeof currentData == "string"
            ? FacebookEvent.SUBSCRIBE_FAILED
            : FacebookEvent.PURCHASE_FAILED,
        {
            ...productData
        }
    );
}
