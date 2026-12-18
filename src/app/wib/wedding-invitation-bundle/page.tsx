import { IOfferApiResponse } from '@/interface/pricePlan';
import { getAxiosHeader } from '@/services/domain-checker';
import api from '@/services/api';
import { notFound } from 'next/navigation';
import WeddingPage from './wedding';

const pageSlug = "wib/wedding-invitation-bundle";

async function getOfferData(): Promise<IOfferApiResponse | undefined> {
    try {
        const res = await api.offerPackage({ slug: pageSlug }, await getAxiosHeader());
        return res;
    } catch (e) {
        return undefined;
    }
}

export default async function page(): Promise<React.JSX.Element> {
    const data: IOfferApiResponse | undefined = await getOfferData();

    if (!data) return notFound();
    if (!data.success) return notFound();

    return (
        <WeddingPage data={data} version={4} slug={pageSlug} />
    );
}
