import ProductPage from '@/components/productPage/ProductPage';
import { IProductPage, IVideoTemplate } from '@/interface/iIVideoTemplate';
import api from '@/services/api';
import { getAxiosHeader, getUserAgent, getUserId, isDirectAccess } from '@/services/domain-checker-server';
import { isMobileDevice } from '@/utils/utils';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{}>;
}

async function getData(slug: string) {
  try {
    return await api.getTemplate({ slug: slug }, await getAxiosHeader());
  } catch (e) {
    return undefined;
  }
}

export default async function page(props: Props) {

  const resolvedParams = await props.params;
  const slug = resolvedParams.slug;
  let directAccess: boolean = await isDirectAccess();

  let data: IProductPage | undefined = undefined;
  const uid = await getUserId();

  if (directAccess) {
    data = await getData(slug);
    if (!data) {
      return notFound();
    }
    if (!data.success) {
      return notFound();
    }
  }
  const userAgent = await getUserAgent();

  const isTouchDevice: boolean = isMobileDevice(userAgent);
  return (
    <ProductPage
      templatePage={data}
      id={data ? data.data.string_id : slug}
      isLoggedIn={!!uid}
      userId={uid}
      isTouchDevice={isTouchDevice}
      noIndex={true}
    />
  );
}