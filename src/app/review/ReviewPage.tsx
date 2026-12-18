import { getAssetUrl, getPublicDomain } from '@/utils/utils';
import CustomHead from '@/components/seo-meta/CustomHead';
import { Box, Span, Typography } from '@/components/ui-elements';
import WriteReview from '@/components/review/WriteReview';
import ReviewSocialProof from '@/components/review/ReviewSocialProof';
import Footer from '@/components/footer/Footer';
import { IAllReviewsBase, IReview, IReviewBase } from "@/interface/iReview";
import { Star, Heart, MessageCircle } from "lucide-react";


const assetsUrl: string = getAssetUrl();

interface Props {
    uid: string | undefined,
    reviews: IAllReviewsBase,
    analytics: IReviewBase,
    userReview: IReview | null,
    success?: boolean
}

export default function ReviewPage({ uid, reviews, analytics, userReview, success }: Props) {
    return (
        <>
            <CustomHead
                image={{ link: `${getPublicDomain()}/images/review.png`, width: 473, height: 330 }}
                title={"Customer Reviews & Testimonials | Myvideoinvites"}
                description={"Read real customer reviews and testimonials for Myvideoinvites. Discover why users love our personalized video invitations for weddings, birthdays, baby showers, and special celebrations."}
                canonical={`${getPublicDomain()}/review`}
            />
            <Box>
                <Box className="relative overflow-hidden py-8 sm:py-12 md:py-20 bg-[#FDF6F6]">
                    <Box className="absolute top-10 right-[10%] w-64 h-64 bg-[hsl(var(--rose-medium))] blob-shape opacity-40 z-0" />
                    <Box className="absolute bottom-10 left-[5%] w-48 h-48 bg-[hsl(var(--rose-light))] blob-shape-2 opacity-40 float-animation-delayed" />
                    <Box className="container mx-auto px-6 relative z-4">
                        <Box className="max-w-3xl mx-auto text-center">
                            <Box className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDECEC] text-[#8F2D2D] text-sm font-medium mb-6">
                                <Heart className="w-4 h-4 fill-[#C94A4A] text-[#C94A4A]" />
                                <Typography className="text-sm text-[#8F2D2D]">
                                    Trusted by 10k+ happy creators
                                </Typography>
                            </Box>
                            <Typography
                                variant="h1"
                                textSize="text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
                                className="font-[Playfair_Display] leading-tight"
                            >
                                Hear From Our <br />
                                <Span className="font-[Playfair_Display] text_linear">
                                    Happy Customers
                                </Span>
                            </Typography>
                            <Typography
                                textSize="text-base sm:text-lg md:text-xl"
                                className="text-[#7B6F6F] max-w-lg mx-auto mb-8 font-light"
                            >
                                Real stories from real people who transformed their celebrations
                                with stunning, personalized invitations.
                            </Typography>

                            <Box className="flex items-center justify-center gap-8">
                                <Box className="text-center">
                                    <Box className="flex gap-1 justify-center mb-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className="w-5 h-5 fill-[#F4B400] text-[#F4B400]"
                                            />
                                        ))}
                                    </Box>
                                    <Typography
                                        textSize="text-xs sm:text-sm md:text-base"
                                        className="text-[#7B6F6F]"
                                    >
                                        5.0 Rating
                                    </Typography>

                                </Box>
                                <Box className="w-px h-10 bg-[#EADADA]" />
                                <Box className="text-center">
                                    <Typography
                                        textSize="text-xl sm:text-2xl md:text-3xl"
                                        className="font-bold text-[#2B1E1E]"
                                    >
                                        17+
                                    </Typography>
                                    <Typography
                                        textSize="text-xs sm:text-sm md:text-base"
                                        className="text-[#7B6F6F]"
                                    >
                                        Reviews
                                    </Typography>
                                </Box>
                                <Box className="w-px h-10 bg-[#EADADA]" />
                                <Box className="text-center">
                                    <MessageCircle className="w-6 h-6 text-[#E57373] mx-auto mb-1" />
                                    <Typography
                                        textSize="text-xs sm:text-sm md:text-base"
                                        className="text-[#7B6F6F]"
                                    >
                                        100% Positive
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>

                <ReviewSocialProof />

                <WriteReview
                    uid={uid}
                    reviews={reviews?.datas || []}
                    analytics={reviews?.analytics || analytics}
                    userReview={reviews?.userReview ?? userReview}
                />

            </Box>
            <Footer />
        </>
    );
}
