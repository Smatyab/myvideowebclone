import { IPurchaseBase, IPurchaseHistory } from "@/interface/iUser";
import React, { useEffect, useState } from "react";
import api from "@/services/api";
import LoadingAndErrorLayout from "@/components/loading/LoadingAndErrorLayout";
import toast from "react-hot-toast";
import { Box } from "@/components/ui-elements";
import TemplateHistoryComp from "@/components/profile/components/TemplateHistoryComp";

let purchasesPage1InFlight: Promise<IPurchaseBase> | null = null;

function fetchPurchasesPage1(): Promise<IPurchaseBase> {
    if (!purchasesPage1InFlight) {
        purchasesPage1InFlight = api.getPurchases({ page: 1 }).finally(() => {
            purchasesPage1InFlight = null;
        });
    }
    return purchasesPage1InFlight;
}

interface Props {
    purHistory: IPurchaseHistory[] | undefined;
    isLoading: boolean;
    hasError: boolean;
    isLastPage: boolean;
}

export default function TemplateHistory() {
    const [state, setState] = useState<Props>({
        purHistory: undefined,
        isLoading: true,
        hasError: false,
        isLastPage: false,
    });

    useEffect(() => {
        let cancelled = false;
        setState((prev) => ({ ...prev, isLoading: true, hasError: false }));
        fetchPurchasesPage1()
            .then((data: IPurchaseBase): void => {
                if (cancelled) return;
                setState({
                    purHistory: data.datas,
                    isLoading: false,
                    hasError: !data.success,
                    isLastPage: data.isLastPage,
                });
            })
            .catch((): void => {
                if (cancelled) return;
                setState((prev) => ({
                    ...prev,
                    isLoading: false,
                    hasError: true,
                }));
            });
        return () => {
            cancelled = true;
        };
    }, []);

    function getPurHistory(): void {
        setState((prev) => ({ ...prev, isLoading: true, hasError: false }));
        api
            .getPurchases({ page: 1 })
            .then((data: IPurchaseBase): void => {
                setState({
                    purHistory: data.datas,
                    isLoading: false,
                    hasError: !data.success,
                    isLastPage: data.isLastPage,
                });
            })
            .catch((): void => {
                setState((prev) => ({
                    ...prev,
                    isLoading: false,
                    hasError: true,
                }));
            });
    }

    return (
        <Box className="p-5 max-sm:p-4">
            <LoadingAndErrorLayout
                isLoading={state.isLoading}
                hasError={state.hasError}
                hasData={state.purHistory !== undefined}
                onClick={getPurHistory}
            >
                {state.purHistory !== undefined && (
                    <Page
                        purHistory={state.purHistory}
                        isLastPage={state.isLastPage}
                    />
                )}
            </LoadingAndErrorLayout>
        </Box>
    );
}

function Page({
    purHistory,
    isLastPage: initialLastPage,
}: {
    purHistory: IPurchaseHistory[];
    isLastPage: boolean;
}) {
    const [list, setList] = useState<IPurchaseHistory[]>(purHistory);
    const [pageNo, setPageNo] = useState(1);
    const [isLastPage, setIsLastPage] = useState(initialLastPage);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [loadMoreError, setLoadMoreError] = useState(false);

    useEffect(() => {
        setList(purHistory);
        setPageNo(1);
        setIsLastPage(initialLastPage);
        setLoadMoreError(false);
    }, [purHistory, initialLastPage]);

    function loadMore(nextPage: number): void {
        setIsLoadingMore(true);
        setLoadMoreError(false);
        api
            .getPurchases({ page: nextPage })
            .then((res: IPurchaseBase): void => {
                if (res.success) {
                    setList((prev) => [...prev, ...res.datas]);
                    setPageNo(nextPage);
                    setIsLastPage(res.isLastPage);
                } else {
                    setLoadMoreError(true);
                    toast.error(res.msg);
                }
            })
            .catch((): void => {
                setLoadMoreError(true);
                toast.error("Something went wrong");
            })
            .finally((): void => {
                setIsLoadingMore(false);
            });
    }

    return (
        <TemplateHistoryComp
            items={list}
            loadMore={{
                isLoading: isLoadingMore,
                isLastPage,
                pageNo,
                hasError: loadMoreError,
                onLoadMore: loadMore,
                onRetryLoadMore: () => loadMore(pageNo + 1),
            }}
        />
    );
}
