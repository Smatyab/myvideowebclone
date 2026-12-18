"use client";
import Footer from "@/components/footer/Footer";
import CustomHead from "@/components/seo-meta/CustomHead";
import { getPublicDomain } from "@/utils/utils";
import Plans from "@/components/plans/Plans";
import { INewPlanResponse } from "@/interface/iPricePlan";

export default function PlansPage({ isLoggedIn, data }: { isLoggedIn: boolean, data: INewPlanResponse }) {

    return (
        <>
            <CustomHead
                title="MyVideoInvites Pricing & Plans | Premium Video Invitation Maker"
                description="Explore MyVideoInvites pricing plans to create stunning video invitations for weddings, birthdays, baby showers, anniversaries, engagements, and more. Get access to premium templates, unlimited editing, HD video downloads, and exclusive features."
                canonical={`${getPublicDomain()}/pricing`}
                url={`${getPublicDomain()}/pricing`}
            />

            <Plans isLoggedIn={isLoggedIn} data={data} />

            <Footer />
        </>
    );
}
