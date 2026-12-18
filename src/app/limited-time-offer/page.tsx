import WeddingVideoPage from '@/app/limited-time-offer/WeddingVideoPage';
import { IOfferApiResponse } from '@/interface/pricePlan';
import { getAxiosHeader } from '@/services/domain-checker';
import api from '@/services/api';
import { notFound } from 'next/navigation';

const pageSlug = "limited-time-offer";

async function getData(): Promise<IOfferApiResponse | undefined> {
    try {
        const res = await api.offerPackage({ slug: pageSlug }, await getAxiosHeader());
        return res;
    } catch (e) {
        return undefined;
    }
}

export default async function page() {
    let data: IOfferApiResponse | undefined = await getData();

    if (!data) return notFound();
    if (!data.success) return notFound();

    return <WeddingVideoPage data={data} version={5} slug={pageSlug} />;
}