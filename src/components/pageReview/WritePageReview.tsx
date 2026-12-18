"use client";
import React, { useEffect, useRef, useState } from "react";
import { Box, Button, Span, Typography } from "@/components/ui-elements";
import { Textarea } from "@/components/ui-elements/Textarea";
import { MoreVertical, Star } from "lucide-react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import {
    IAllReviewsBase,
    IReview,
    IReviewBase,
    IUserReviewBase,
} from "@/interface/iReview";
import { setOpenLogin } from "@/redux/reducer/actionDataReducer";
import ProfileImage from "@/components/profile/components/ProfileImage";
import api from "@/services/api";
import CustomerSayingPageReview from "@/components/pageReview/CustomerSayingPageReview";

interface RatingBarProps {
    star: string;
    percentage: number | null;
}

const RatingBar: React.FC<RatingBarProps> = ({ star, percentage }) => (
    <Box className="flex items-center gap-3 mt-3">
        <Typography className="text-sm text-[#6b7280] w-14">
            {star} star
        </Typography>
        <Box className="flex-1 h-2 bg-[#e5e7eb] rounded-full overflow-hidden">
            <Box
                style={{
                    width: `${percentage ?? 0}%`,
                    background:
                        "linear-gradient(90deg, #F472B6, #F43F5E, #E11D48)",
                }}
                className="h-full rounded-full transition-all duration-300"
            />
        </Box>
        <Typography className="text-sm text-[#6b7280] w-10 text-right">
            {percentage ?? 0}%
        </Typography>
    </Box>
);

const RatingSummary = ({ analyticData }: { analyticData: IReviewBase }) => (
    <Box>
        <Box className="flex items-baseline gap-1 mb-2">
            <Typography className="text-4xl font-bold bg-linear-to-r from-pink-400 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                {analyticData.overall_rating}
            </Typography>
            <Typography className="text-lg text-[#6b7280]">/ 5</Typography>
        </Box>
        <Typography className="text-sm text-[#6b7280] mb-6">
            Based on{" "}
            <strong className="text-[#111827]">
                {analyticData.total_approved_user_reviews}
            </strong>{" "}
            customer ratings
        </Typography>
        {["5", "4", "3", "2", "1"].map((star: string) => (
            <RatingBar
                key={star}
                star={star}
                percentage={
                    analyticData.rating_percentages[
                    `${star}_star` as keyof (typeof analyticData)["rating_percentages"]
                    ] ?? 0
                }
            />
        ))}
    </Box>
);

interface Props {
    isLoggedIn: number | boolean;
    id?: string;
    data?: IAllReviewsBase;
    type: number;
}

export default function WritePageReview({ isLoggedIn, id, data, type }: Props) {

    const [reviewData, setReviewData] = useState<IAllReviewsBase | undefined>(data);
    const [feedback, setFeedBack] = useState<string>("");
    const [editingReview, setEditingReview] = useState<IReview | null>(null);
    const [ratingValue, setRatingValue] = useState<number>(-1);
    const [hover, setHover] = useState<number>(-1);
    const [userReview, setUserReview] = useState<IReview | null>(data?.userReview || null);
    const dispatch = useDispatch();
    const [menuOpen, setMenuOpen] = useState(false);
    const [openTextArea, setOpenTextArea] = useState(!data?.userReview);
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);

    const toggleMenu = (): void => {
        setMenuOpen(!menuOpen);
    };

    // const handleEdit = (): void => {
    //     if (editingReview) {
    //         const updatedReview: IReview = {
    //             ...editingReview,
    //             feedback: feedback,
    //             rate: ratingValue,
    //         };
    //         toast.success("Review updated successfully");
    //         setOpenTextArea(false);
    //         setUserReview(updatedReview);
    //         setFeedBack("");
    //         setEditingReview(null);
    //         setRatingValue(-1);
    //     }
    // };
    const handleEdit = (): void => {
        if (editingReview) {
            api.editPageReview({
                id: editingReview?.id,
                feedback: feedback,
                rate: ratingValue,
            }).then((res): void => {
                if (!res.success) {
                    toast.error(res.msg);
                } else {
                    toast.success(res.msg);
                    setOpenTextArea(false);
                    setUserReview(res.data);
                    setFeedBack("");
                    setEditingReview(null);
                    setRatingValue(-1);
                    // Refresh analytics with updated data
                    if (id) {
                        api.getP_Reviews({ id, type, page: 1 }).then((d) => setReviewData(d)).catch(() => { });
                    }
                }
            }).catch((): void => {
                toast.error("Something went wrong");
            });
        }
    };

    // Fetch initial reviews if not provided via props
    useEffect(() => {
        if (data) return;
        let mounted = true;
        if (id) {
            api.getP_Reviews({ id, type, page: 1 }).then((d) => {
                if (!mounted) return;
                setReviewData(d);
                setUserReview(d.userReview || null);
            }).catch(() => { }).finally(() => { });
        }
        return () => { mounted = false; };
    }, [data, id, type]);

    // const handleDelete = (id: string | number) => {
    //     toggleMenu();
    //     toast.success("Review deleted successfully");
    //     setOpenTextArea(true);
    //     setUserReview(null);
    //     setFeedBack("");
    //     setRatingValue(-1);
    //     setEditingReview(null);
    // };

    const handleDelete = (reviewId: string | number) => {
        toggleMenu();

        api.deleteP_Review({ id: reviewId })
            .then((res) => {
                if (!res.success) {
                    toast.error(res.msg);
                } else {
                    toast.success(res.msg);
                    setUserReview(null);
                    setOpenTextArea(true);
                    setFeedBack("");
                    setRatingValue(-1);
                    setEditingReview(null);
                    // Refresh analytics with updated data
                    if (id) {
                        api.getP_Reviews({ id, type, page: 1 }).then((d) => setReviewData(d)).catch(() => { });
                    }
                }
            })
            .catch((): void => {
                toast.error("Something went wrong");
            });
    };

    useEffect((): void => {
        if (editingReview) {
            setFeedBack(editingReview.feedback);
            setRatingValue(editingReview.rate);
            setHover(editingReview.rate);
        }
    }, [editingReview]);

    // const handleSubmit = async () => {
    //     if (!isLoggedIn) {
    //         dispatch(setOpenLogin(true));
    //         return;
    //     }
    //     if (ratingValue === -1 && feedback.length > 1) {
    //         toast.error("Please select a star rating");
    //         return;
    //     }
    //     if (ratingValue === -1) {
    //         toast.error("Please select a star rating");
    //         return;
    //     }
    //     if (feedback.length <= 1) {
    //         toast.error("Please write a review");
    //         return;
    //     }
    //     try {
    //         // Create new review with static data
    //         const newReview: IReview = {
    //             id: Date.now(),
    //             feedback: feedback,
    //             rate: ratingValue,
    //             user: {
    //                 id: 1,
    //                 name: "You",
    //                 profile_photo: "https://api.dicebear.com/7.x/avataaars/svg?seed=user",
    //             },
    //         };
    //         toast.success("Review submitted successfully");
    //         setUserReview(newReview);
    //         setOpenTextArea(false);
    //         setFeedBack("");
    //         setRatingValue(-1);
    //     } catch (error) {
    //         toast.error("Something went wrong");
    //     }
    // };
    const handleSubmit = async () => {
        if (!isLoggedIn) {
            dispatch(setOpenLogin(true));
            return;
        }
        if (ratingValue === -1 && feedback.length > 1) {
            toast.error("Please select a star rating");
            return;
        }
        if (ratingValue === -1) {
            toast.error("Please select a star rating");
            return;
        }
        if (feedback.length <= 1) {
            toast.error("Please write a review");
            return;
        }
        if (!id) {
            toast.error("Unable to submit: page id is missing");
            return;
        }
        try {
            const res: IUserReviewBase = await api.postPageReview({
                id,
                type,
                feedback,
                rate: ratingValue,
            });
            if (!res.success) {
                toast.error(res.msg);
            } else {
                toast.success(res.msg);
                setUserReview(res.data);
                setOpenTextArea(false);
                setFeedBack("");
                setRatingValue(-1);
                // Refresh analytics with updated data
                if (id) {
                    api.getP_Reviews({ id, type, page: 1 }).then((d) => setReviewData(d)).catch(() => { });
                }
            }
        } catch (error) {
            toast.error("Something went wrong");
        }
    };

    const defaultAnalytics: IReviewBase = {
        total_approved_user_reviews: 0,
        overall_rating: 0,
        rating_percentages: {
            "1_star": 0,
            "2_star": 0,
            "3_star": 0,
            "4_star": 0,
            "5_star": 0,
        },
    };
    const analyticData: IReviewBase =
        reviewData?.analytics ?? data?.analytics ?? defaultAnalytics;

    const renderStars = () => {
        const stars: React.ReactNode[] = [];
        const totalStars = 5;
        const handleMouseEnter = (i: number) => {
            setHover(i);
        };
        const handleMouseLeave = () => {
            setHover(0);
        };
        const handleClick = (i: number) => {
            setRatingValue(i);
        };
        const handleTouchStart = (i: number) => {
            setHover(i);
            setRatingValue(i);
        };
        const handleTouchMove = (e: React.TouchEvent<HTMLSpanElement>) => {
            const touch = e.touches[0];
            const starsArray = Array.from(document.querySelectorAll(".star-page-review"));
            starsArray.forEach((star, index) => {
                const rect = star.getBoundingClientRect();
                if (touch.clientX >= rect.left && touch.clientX <= rect.right) {
                    setHover(index + 1);
                }
            });
        };
        const handleTouchEnd = () => {
            setRatingValue(hover);
        };
        for (let i = 1; i <= totalStars; i++) {
            const color = i <= (hover || ratingValue) ? "#FFD700" : "gray";
            stars.push(
                <Span
                    key={i}
                    className="star-page-review"
                    onMouseEnter={() => handleMouseEnter(i)}
                    onMouseLeave={handleMouseLeave}
                    onClick={() => handleClick(i)}
                    onTouchStart={() => handleTouchStart(i)}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    style={{
                        cursor: "pointer",
                        display: "inline-block",
                        touchAction: "none",
                    }}
                >
                    <Star
                        size={30}
                        color={color}
                        fill={color}
                    />
                </Span>
            );
        }
        return stars;
    };

    const normalizedReviewsForCarousel: IAllReviewsBase | null =
        reviewData && id
            ? {
                ...reviewData,
                userReview: userReview
                    ? { ...userReview, id: String(userReview.id) }
                    : null,
                datas: reviewData.datas.map((item) => ({
                    ...item,
                    id: String(item.id),
                })),
                analytics: {
                    ...(reviewData.analytics ?? defaultAnalytics),
                    rating_percentages: {
                        "1_star":
                            reviewData.analytics?.rating_percentages?.["1_star"] ??
                            0,
                        "2_star":
                            reviewData.analytics?.rating_percentages?.["2_star"] ??
                            0,
                        "3_star":
                            reviewData.analytics?.rating_percentages?.["3_star"] ??
                            0,
                        "4_star":
                            reviewData.analytics?.rating_percentages?.["4_star"] ??
                            0,
                        "5_star":
                            reviewData.analytics?.rating_percentages?.["5_star"] ??
                            0,
                    },
                },
            }
            : null;

    return (
        <>
            <Box
                className="pb-2 md:pt-3 md:pb-5 px-4 md:px-6"
                style={{
                    background:
                        "linear-gradient(180deg, #ffffff 0%, hsl(350 100% 98%) 30%, hsl(340 80% 95%) 50%, hsl(350 100% 98%) 70%, #ffffff 100%)",
                }}
            >
                <Box className="max-w-6xl mx-auto">
                    <Box className="text-center mb-0">
                        <Typography
                            variant="p"
                            className="uppercase tracking-widest font-semibold text-[#f43f5e]"
                        >
                            Reviews & Ratings
                        </Typography>
                    </Box>

                    <Box className="text-center mb-1">
                        <Typography
                            className="text-[26px] md:text-[45px] lg:text-[40px] font-bold leading-tight"
                            textSize="h2"
                        >
                            <Span className="text-[#111827]">Customer </Span>
                            <Span className="bg-linear-to-r from-pink-400 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                                Reviews
                            </Span>
                        </Typography>
                    </Box>

                    <Box className="flex justify-center mb-6">
                        <Typography className="text-[#6b7280] text-center max-w-150">
                            See why thousands of customers love creating their
                            perfect invitations with us.
                        </Typography>
                    </Box>

                    <Box className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        <Box className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] p-6 md:p-8">
                            <RatingSummary analyticData={analyticData} />
                        </Box>

                        <Box className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] p-6 md:p-8 relative overflow-hidden">
                            <Box
                                className="absolute top-0 right-0 w-24 h-24 opacity-20 pointer-events-none"
                                style={{
                                    background:
                                        "linear-gradient(135deg, transparent 60%, #f472b6 50%)",
                                    borderBottomLeftRadius: "9999px",
                                }}
                            />

                            {openTextArea && (
                                <Box>
                                    <Typography className="text-[20px] font-bold text-[#111827] mb-1">
                                        Share Your Experience
                                    </Typography>
                                    <Typography className="text-sm text-[#6b7280] mb-4">
                                        How was your invitation design?
                                    </Typography>
                                    <Box className="flex pb-5">{renderStars()}</Box>
                                    <Textarea
                                        onChange={(e) => setFeedBack(e.target.value)}
                                        value={feedback}
                                        ref={textareaRef}
                                        name="feedback"
                                        id="message-page-review"
                                        placeholder="Tell us what you loved about your invitation..."
                                        className="w-full min-h-27.5 px-4 py-3 rounded-xl border border-[#e5e7eb] text-[#111827] placeholder-[#9ca3af] text-sm focus:outline-none focus:ring-2 focus:ring-[#f472b6] focus:border-transparent resize-y mb-6"
                                    />
                                    <Box className="flex justify-end">
                                        <Button
                                            type="button"
                                            onClick={
                                                editingReview ? handleEdit : handleSubmit
                                            }
                                            className="px-6 py-3 rounded-xl bg-linear-to-r from-pink-400 via-rose-500 to-pink-600 text-white font-semibold shadow-[0_4px_14px_rgba(244,63,94,0.35)] hover:opacity-95 transition"
                                        >
                                            {editingReview
                                                ? "Update Review"
                                                : "Submit Review"}
                                        </Button>
                                    </Box>
                                </Box>
                            )}

                            {!openTextArea && userReview && (
                                <Box className="flex flex-col">
                                    <Box className="flex items-start justify-between mb-4">
                                        <Box className="flex items-center gap-3">
                                            <Box className="w-16 h-16 rounded-full overflow-hidden">
                                                <ProfileImage
                                                    src={userReview.user.profile_photo}
                                                    name={userReview.user.name}
                                                    imageClassName="scale-110 object-[center_top]"
                                                    className="w-16! h-16!"
                                                />
                                            </Box>
                                            <Box>
                                                <Typography className="font-bold text-[#111827]">
                                                    {userReview.user.name}
                                                </Typography>
                                                <Box className="flex items-center gap-1 mt-1">
                                                    <Star
                                                        size={18}
                                                        className="text-rose-500 fill-rose-500"
                                                    />
                                                    <Typography className="text-sm text-[#6b7280]">
                                                        {userReview.rate}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </Box>

                                        <Box
                                            className="relative cursor-pointer p-1 rounded hover:bg-gray-100"
                                            onClick={() => toggleMenu()}
                                        >
                                            <MoreVertical size={20} className="text-[#1C3048]" />
                                            {menuOpen && (
                                                <Box className="absolute right-0 top-8 w-40 bg-white rounded-md shadow-lg z-10">
                                                    <Box className="flex flex-col">
                                                        <Typography
                                                            onClick={() => {
                                                                setEditingReview(
                                                                    userReview
                                                                );
                                                                toggleMenu();
                                                                setOpenTextArea(true);
                                                            }}
                                                            className="px-4 py-2 hover:bg-gray-100 font-semibold cursor-pointer text-sm"
                                                        >
                                                            Edit
                                                        </Typography>
                                                        <Typography
                                                            onClick={() =>
                                                                handleDelete(
                                                                    userReview.id
                                                                )
                                                            }
                                                            className="px-4 py-2 hover:bg-gray-100 font-semibold cursor-pointer text-sm"
                                                        >
                                                            Delete
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            )}
                                        </Box>
                                    </Box>

                                    <Typography className="text-[#374151] leading-relaxed">
                                        {userReview.feedback}
                                    </Typography>
                                </Box>
                            )}
                        </Box>
                    </Box>

                    <Box className="flex flex-col items-center justify-center pt-10">
                        <Box className="text-center mb-2 md:mb-2 px-4 md:px-6">
                            <Typography
                                variant="h2"
                                textSize="text-[26px] md:text-[45px] lg:text-[40px]"
                                className="font-bold text-[#111827] tracking-tight leading-tight"
                            >
                                What Customer Say About Us
                            </Typography>
                        </Box>
                        <Typography
                            textSize="text-[14px] md:text-[16px]"
                            className="max-w-150 text-[#6b7280] text-center leading-relaxed"
                        >
                            See why creators, planners, and families choose us for
                            their most important celebrations.
                        </Typography>
                    </Box>

                    {reviewData &&
                        reviewData.datas.length > 0 &&
                        id &&
                        normalizedReviewsForCarousel && (
                            <CustomerSayingPageReview
                                type={type}
                                id={id}
                                reviews={normalizedReviewsForCarousel}
                            />
                        )}
                </Box>
            </Box>
        </>
    );
}
