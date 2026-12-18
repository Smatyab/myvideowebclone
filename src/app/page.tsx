import LandingPage from "@/components/landingSection/LandingPage";
import CustomHead from "@/components/seo-meta/CustomHead";
import WebPageSnippet from "@/components/seo-meta/WebPageSnippet";
import { ILandingPageData } from "@/interface/iLanding";
import api from "@/services/api";
import { getAxiosHeader, getUserId } from "@/services/domain-checker-server";
import { getPublicDomain } from "@/utils/utils";
import WebApplicationSnippet from "@/components/seo-meta/WebApplicationSnippet";
import HeadFaqs from "@/components/seo-meta/HeadFaqs";
import { permanentRedirect } from "next/navigation";


async function getData(): Promise<ILandingPageData | undefined> {
  try {
    return await api.getcategories(
      { page: 1 },
      await getAxiosHeader()
    );
  } catch {
    return undefined;
  }
}

export default async function Home({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}): Promise<React.JSX.Element> {
  const resolvedSearchParams = await searchParams;
  const pageParam = resolvedSearchParams?.page;
  const pageValue = Array.isArray(pageParam) ? pageParam[0] : pageParam;

  if (typeof pageValue === "string" && /^\d+$/.test(pageValue)) {
    permanentRedirect("/");
  }

  const [userId, data] = await Promise.all([
    getUserId(),
    getData(),
  ]);

  return (
    <>
      <CustomHead
        image={{ link: `${getPublicDomain()}/images/og.png`, width: 473, height: 330 }}
        title={data?.seo?.meta_title || "Create Perfect Invitation Videos: Easy and Fast Video Make"}
        description={data?.seo?.meta_desc || "Use our invitation video maker to create stunning digital invites in 2 minutes. Explore templates for weddings, birthdays & special occasions—fast & easy."}
        canonical={`${getPublicDomain()}`}
        url={`${getPublicDomain()}`}
      />
      <WebPageSnippet
        name={data?.seo?.meta_title || "Create Perfect Invitation Videos: Easy and Fast Video Make"}
        description={data?.seo?.meta_desc || "Use our invitation video maker to create stunning digital invites in 2 minutes. Explore templates for weddings, birthdays & special occasions—fast & easy."}
        url={`${getPublicDomain()}`}
      />
      <WebApplicationSnippet
        name={data?.seo?.meta_title || "Create Perfect Invitation Videos: Easy and Fast Video Make"}
        description={data?.seo?.meta_desc || "Use our invitation video maker to create stunning digital invites in 2 minutes. Explore templates for weddings, birthdays & special occasions—fast & easy."}
        url={`${getPublicDomain()}`}
        ratingValue={data?.reviews?.analytics?.overall_rating}
        reviewCount={data?.reviews?.analytics?.total_approved_user_reviews}
        reviews={data?.reviews?.datas}
      />
      <HeadFaqs faqs={data?.faqs?.data || []} />

      <LandingPage isLoggedIn={!!userId} data={data} />
    </>
  );
}
