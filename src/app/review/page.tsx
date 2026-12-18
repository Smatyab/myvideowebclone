import ReviewPage from './ReviewPage'
import { getAxiosHeader, getUserId } from '@/services/domain-checker-server'
import api from "@/services/api";
import { notFound } from "next/navigation";

export default async function page() {
    try {
        const userId: string | undefined = await getUserId();
        const data = await api.getReviews({ page: 1 }, await getAxiosHeader());
        if (!data) return notFound();

        return (
            <ReviewPage
                uid={userId}
                reviews={data}
                analytics={data.analytics}
                userReview={data.userReview}
            />
        );
    } catch (e: any) {
        throw e;
    }
}
