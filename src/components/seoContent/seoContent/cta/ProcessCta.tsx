"use client"
import {ICtaBase} from "@/interface/iCategory";
import Process1Cta from "@/components/seoContent/seoContent/cta/Process1Cta";
import Process2Cta from "@/components/seoContent/seoContent/cta/Process2Cta";

export default function ProcessCta({data}: { data: ICtaBase }) {
    return (
        <>
            {data.stepposition == "0" ? (
                <Process1Cta data={data}/>
            ) : (
                <Process2Cta data={data}/>
            )}
        </>
    );
}
