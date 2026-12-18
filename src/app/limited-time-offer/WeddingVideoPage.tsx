"use client"
import CustomHead from '@/components/seo-meta/CustomHead';
import { Box, Typography } from '@/components/ui-elements';
import { useRef } from 'react';
import { IOfferApiResponse } from '@/interface/pricePlan';
import WeddingVideoLandingSection from '@/components/weddingDesign/WeddingVideoLandingSection';
import InfiniteMarquee from '@/components/weddingDesign/InfiniteMarquee';
import ProcessSection from '@/components/weddingDesign/ProcessSection';
import BundleDetailsSection from '@/components/weddingDesign/BundleDetailsSection';
import TemplateGallerySection from '@/components/weddingDesign/TemplateGallerySection';
import CustomerReviewsSection from '@/components/weddingDesign/CustomerReviewsSection';
import LanguagesSection from '@/components/weddingDesign/LanguagesSection';
import FaqSection from '@/components/weddingDesign/FaqSection';
import PromoCountdownSection from '@/components/weddingDesign/PromoCountdownSection';
import FooterCtaSection from '@/components/weddingDesign/FooterCtaSection';
import PurchaseStickyAndModal from '@/components/weddingDesign/PurchaseStickyAndModal';
import { Provider } from 'react-redux';
import store from '@/redux/store';
import { getAssetUrl, getPublicDomain } from '@/utils/utils';

interface Props {
    data: IOfferApiResponse;
    version: number;
    slug: string;
}

export default function WeddingVideoPage({
    data,
    version,
    slug
}: Props) {
    const landingRef = useRef(null);

    return (
        <>
            <Provider store={store}>
                <CustomHead
                    title={"Limited Time Offer - Customize Premium Invitation Videos | MyVideoInvites"}
                    description='Get your premium wedding invitation video for just ₹299! Limited time offer. Customize your video with ease and make your special day unforgettable.'
                    image={{ link: `${getAssetUrl()}/w-assets/images/og-images/editableGujaratiWeddingInvitationVideoTemplate.webp`, width: 1610, height: 977 }}
                    url={`${getPublicDomain()}/limited-time-offer`}
                    canonical={`${getPublicDomain()}/limited-time-offer`}
                />
                <Box className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#4A0404] via-[#67001A] to-[#4A0404] py-2.5 px-4 shadow-md text-center border-b border-[#D4AF37]/50">
                    <Typography className="text-xs sm:text-sm md:text-base font-extrabold text-white tracking-wide">
                        🎉  यह ऑफर केवल पहले 49 ग्राहकों के लिए है!
                    </Typography>
                </Box>

                <Box
                    className='min-h-screen w-full relative p-0 sm:px-4 sm:pb-8 sm:pt-4 xl:px-6 xl:pb-10 xl:pt-4 bg-white'
                    style={{
                        fontFamily: "'Poppins', sans-serif",
                        backgroundColor: "#ffffff"
                    }}
                >
                    <Box ref={landingRef}>
                        <WeddingVideoLandingSection data={data} version={version} slug={slug} />
                    </Box>
                    <InfiniteMarquee />
                    <ProcessSection />
                    <TemplateGallerySection />
                    <BundleDetailsSection data={data} />
                    <CustomerReviewsSection />
                    <LanguagesSection />
                    <FaqSection />
                    <PromoCountdownSection data={data} />
                    <FooterCtaSection data={data} />
                    <PurchaseStickyAndModal data={data} />
                </Box>
            </Provider>
        </>
    );
}