import { getAxiosHeader } from '@/services/domain-checker';
import api from '@/services/api';
import InvalidLink from '@/app/feedback/[slug]/InvalidLink';
import WpFeedBackMessage from '@/app/feedback/[slug]/WpFeedBackMessage';

interface Props {
    params: Promise<{ slug: string }>;
}

async function getData(slug: string) {
    try {
        return await api.wpFeedBack({ slug }, await getAxiosHeader());
    } catch (e) {
        return undefined;
    }
}

export default async function page(props: Props) {

    const resolvedParams = await props.params;
    const slug = resolvedParams.slug;

    const data = await getData(slug);

    if (!data) {
        return <InvalidLink />;
    }
    if (!data.success) {
        return <InvalidLink />;
    }

    return <WpFeedBackMessage id={slug} isSubmitted={data.is_submitted} />;
}