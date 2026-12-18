import { IBaseApiResponse } from "./base";

export interface ISitemapNode {
  title: string;
  link: string;
  type?: string;
  childs?: ISitemapNode[];
}

export interface SiteMap extends IBaseApiResponse {
  datas: {
    categories: ISitemapNode[];
  };
}

export interface IPage {
  title: string;
  link: string;
}

/** @deprecated Prefer ISitemapNode for sitemap tree */
export interface ICategory extends IPage {
  childs?: ISitemapNode[];
}
