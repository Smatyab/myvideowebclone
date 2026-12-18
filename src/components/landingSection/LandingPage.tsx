"use client";

import { Box } from "@/components/ui-elements/index";
import HeroSection from "@/components/landingSection/HeroSection";
import Categories from "@/components/landingSection/Categories";
import PopularTags from "@/components/landingSection/PopularTags";
import WhyUs from "@/components/landingSection/WhyUs";
import Footer from "@/components/footer/Footer";
import Steps from "@/components/landingSection/Steps";
import { ILandingPageData } from "@/interface/iLanding";
import CategorySlider from "@/components/landingSection/CategorySlider";
import ReviewSection from "@/components/landingSection/ReviewSection";
import FaqsBox from "@/components/landingSection/FaqsBox";
import RecentDesigns from "@/components/landingSection/RecentDesigns";



interface LandingPageProps {
  isLoggedIn: boolean;
  data?: ILandingPageData;
}

export default function LandingPage({ isLoggedIn, data }: LandingPageProps) {
  return (
    <Box>
      <HeroSection />
      {isLoggedIn && <RecentDesigns />}
      {data?.category_hierarchy && (
        <Categories category_hierarchy={data.category_hierarchy} />
      )}
      <CategorySlider data={data} isLoggedIn={isLoggedIn} />
      {data?.category_hierarchy && (
        <PopularTags category_hierarchy={data.category_hierarchy} />
      )}
      <Steps />
      <WhyUs />
      {data?.reviews && <ReviewSection data={data.reviews} />}
      {data?.faqs && <FaqsBox faqs={data.faqs} faqsTitle={data.faqs.title} />}
      <Footer />
    </Box>
  );
}
