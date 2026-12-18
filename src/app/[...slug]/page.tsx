import { ISearchParams } from "@/interface/base";
import { ICategoryPageData } from "@/interface/iCategory";
import { IProductPage } from "@/interface/iIVideoTemplate";
import api from "@/services/api";
import {
getAxiosHeader,
getUserAgent,
getUserId,
isDirectAccess,
} from "@/services/domain-checker-server";
import { getFilterArray } from "@/utils/searchParamsUtils";
import { isMobileDevice } from "@/utils/utils";
import { notFound } from "next/navigation";
import React from "react";
import PageHandler from "./PageHandler";



interface Props {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<ISearchParams>;
}

async function getData(slug: string, searchParams: ISearchParams) {
  try {
    return await api.getPage(
      { slug: slug, filter: getFilterArray(searchParams, true) },
      await getAxiosHeader(),
    );
  } catch (e) {
    return undefined;
  }
}

export default async function page(props: Props): Promise<React.JSX.Element> {
  const resolvedParams = await props.params;
  const resolvedSearchParams = await props.searchParams;
  const slugArray = resolvedParams.slug;
  const slugString = slugArray.join("/");

  const userId: string | undefined = await getUserId();
  let directAccess: boolean = await isDirectAccess();
  let data: ICategoryPageData | IProductPage | undefined = undefined;

  if (directAccess) {
    data = await getData(slugString, resolvedSearchParams);
    if (!data) return notFound();
    if (!data.success) return notFound();
  }

  const userAgent = await getUserAgent();
  const isTouchDevice: boolean = isMobileDevice(userAgent);

  return (
    <PageHandler
      data={data as ICategoryPageData | IProductPage | undefined}
      id={slugString}
      searchParams={resolvedSearchParams}
      isLoggedIn={!!userId}
      userId={userId}
      isTouchDevice={isTouchDevice}
    />
  );
}
