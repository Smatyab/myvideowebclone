import { IUserBase } from "@/interface/iUser";
import api from "@/payment/stripe/utils/stripe-api";

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function verifyWebHook(
    props: {
        transaction_id: string,
        method: string,
        module_id?: number
        onSuccess: (data: { msg: string, userData: IUserBase }) => void,
        onFailure: (data: { msg: string, data?: any }) => void
    },
    attempts = 1
): Promise<void> {
    const maxAttempts = 3;

    try {
        const webhookPayload = {
            transaction_id: props.transaction_id,
            method: props.method,
            ...(typeof props.module_id === "number" && !isNaN(props.module_id) ? { module_id: props.module_id } : {}),
        };
        const data = await api.webhook(webhookPayload);

        if (data.success) {
            // hideLoader();
            props.onSuccess({
                msg: data.msg,
                userData: data.userData,
            });
            return;
        }

        if (attempts >= maxAttempts) {
            props.onFailure({ msg: data.msg });
            return;
        }
    } catch {
        if (attempts >= maxAttempts) {
            props.onFailure({ msg: "Payment failed" });
            return;
        }
    }

    await sleep(2000);
    await verifyWebHook(props, attempts + 1);
}
