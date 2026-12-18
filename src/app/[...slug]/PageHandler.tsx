"use client"
import dynamic from "next/dynamic";
import { ICategoryPageData } from "@/interface/iCategory";
import { IProductPage } from "@/interface/iIVideoTemplate";
import { useEffect, useState } from "react";
import api from "@/services/api";
import { getFilterArray } from "@/utils/searchParamsUtils";
import LoadingAndErrorLayout from "@/components/loading/LoadingAndErrorLayout";

const ProductPage = dynamic(() => import("@/components/productPage/ProductPage"));
const CategoryPage = dynamic(() => import("@/components/CategoryPage.tsx/CategoryPage"));
const VirtualCategoryPage = dynamic(() => import("@/components/CategoryPage.tsx/VirtualCategoryPage"));

export default function PageHandler({
  data,
  id,
  searchParams,
  isLoggedIn,
  userId,
  isTouchDevice,
}: {
  data: ICategoryPageData | IProductPage | undefined;
  id: string;
  searchParams: any;
  isLoggedIn: boolean;
  userId: string | undefined;
  isTouchDevice: boolean;
}) {
  if (data) {
    if (data.type === "product_page") {
      return (
        <ProductPage
          templatePage={data as IProductPage}
          id={id}
          isLoggedIn={isLoggedIn}
          userId={userId}
          isTouchDevice={isTouchDevice}
        />
      );
    }
    if (data.type === "category") {
      return (
        <CategoryPage
          catData={data as ICategoryPageData | undefined}
          id={id}
          searchParams={searchParams}
          isLoggedIn={isLoggedIn}
          userId={userId}
          isTouchDevice={isTouchDevice}
        />
      );
    }

    if (data.type === "virtual_page") {
      return (
        <VirtualCategoryPage
          catData={data as ICategoryPageData | undefined}
          id={id}
          searchParams={searchParams}
          isLoggedIn={isLoggedIn}
          userId={userId}
          isTouchDevice={isTouchDevice}
        />
      );
    }
  }
  const [state, setState] = useState({
    data: data,
    isLoading: !data,
    hasError: false,
    statusCode: 200,
  });

  useEffect((): void => {
    loadData();
  }, [searchParams]);

  function loadData(): void {
    setState({ ...state, isLoading: true, hasError: false })
    api.getPage({
      slug: id,
      filter: getFilterArray(searchParams, true)
    }).then((data): void => {
      setState({
        data: data,
        isLoading: false,
        statusCode: data.statusCode,
        hasError: !data.success,
      })
    }).catch((): void => {
      setState({ ...state, isLoading: false, statusCode: 404, hasError: true })
    })
  }

  return (
    <LoadingAndErrorLayout
      isLoading={state.isLoading}
      hasError={state.hasError}
      hasData={!!state.data}
      onClick={loadData}
      error404={state.statusCode != 200}>

      {state.data && (
        state.data.type === "product_page" ? (
          <ProductPage
            templatePage={state.data as IProductPage}
            id={id}
            isLoggedIn={isLoggedIn}
            userId={userId}
            isTouchDevice={isTouchDevice}
          />
        ) : state.data.type === "category" ? (
          <CategoryPage
            catData={state.data as ICategoryPageData | undefined}
            id={id}
            searchParams={searchParams}
            isLoggedIn={isLoggedIn}
            userId={userId}
            isTouchDevice={isTouchDevice}
          />
        ) : state.data.type === "virtual_page" ? (
          <VirtualCategoryPage
            catData={state.data as ICategoryPageData | undefined}
            id={id}
            searchParams={searchParams}
            isLoggedIn={isLoggedIn}
            userId={userId}
            isTouchDevice={isTouchDevice}
          />
        ) : <></>
      )}

    </LoadingAndErrorLayout>
  )

}
