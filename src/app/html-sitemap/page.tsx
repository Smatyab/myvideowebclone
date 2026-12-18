import HtmlSitemap from "./html-sitemap";
import { notFound } from "next/navigation";
import api from "@/services/api";
import { getAxiosHeader } from "@/services/domain-checker-server";
import { SiteMap } from "@/interface/iSitemap";

async function getData() {
  try {
    return await api.sitemap(await getAxiosHeader());
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return undefined;
  }
}

export default async function page() {
  const data: SiteMap | undefined = await getData();
  if (!data) {
    return notFound();
  }
  if (!data.success) {
    return notFound();
  }
  return <HtmlSitemap data={data} />;
}
