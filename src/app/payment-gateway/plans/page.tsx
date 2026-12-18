import { getAxiosHeader, getUserId } from "@/services/domain-checker-server";
import Plans from "@/components/reactNativeApp/plans/Plans";
import api from "@/services/api";
import { notFound } from "next/navigation";
import { INewPlanResponse } from "@/interface/iPricePlan";

async function getData() {
    try {
        return await api.getNewPlan({}, await getAxiosHeader());
    } catch (e) {
        return undefined;
    }
}

export default async function page() {
    const userId = await getUserId();

    let data: INewPlanResponse | undefined = await getData();

    if (!data) return notFound();
    if (!data.success) return notFound();

    return (
        <Plans isLoggedIn={!!userId} data={data} />
    );
}
