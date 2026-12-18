"use client"
import NotFoundPage from "@/app/not-found";
import ErrorLayout from "@/components/loading/ErrorLayout";
import LoadingLayout from "@/components/loading/LoadingLayout";
import React from "react";

interface Props {
    isLoading: boolean
    hasError: boolean
    hasData: boolean
    onClick: () => void
    children: React.ReactNode
    error404?: boolean
}

export default function LoadingAndErrorLayout(props: Props): React.JSX.Element {

    return (
        <>
            {props.isLoading ? (
                <LoadingLayout />
            ) : props.error404 ? (
                <NotFoundPage />
            ) : props.hasError || !props.hasData ? (
                <ErrorLayout onClick={props.onClick} />
            ) : (
                props.children
            )}
        </>
    )
}
