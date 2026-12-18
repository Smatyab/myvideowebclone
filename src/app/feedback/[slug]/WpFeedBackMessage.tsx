"use client"
import React, { useEffect, useState } from 'react';
import { ALink, Box, Button, Label, NonDraggableImage, Span, Textarea, Typography } from "@/components/ui-elements";
import api from '@/services/api';
import toast from 'react-hot-toast';
import { Lightbulb, Mail } from 'lucide-react';
import { FaStar, FaRegStar, FaArrowRight } from 'react-icons/fa';

const RATING_LABELS: Record<number, { label: string; emoji: string }> = {
    1: { label: "Very Bad", emoji: "😞" },
    2: { label: "Poor", emoji: "🙁" },
    3: { label: "Average", emoji: "😐" },
    4: { label: "Good", emoji: "🙂" },
    5: { label: "Excellent", emoji: "🤩" }
};

export default function WpFeedBackMessage({
    id,
    isSubmitted
}: {
    id: string;
    isSubmitted: boolean;
}) {
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState<number>(0);
    const [feedback, setFeedback] = useState("");
    const [suggestions, setSuggestions] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [feedbackError, setFeedbackError] = useState("");
    const [suggestionError, setSuggestionError] = useState("");

    const handleNext = () => {
        if (!rating || rating < 1 || rating > 5 || !Number.isInteger(rating)) {
            setError("*Rating must be an integer between 1 and 5");
            return;
        }
        setError("");
        setStep(2);
    };

    const StarIcon = ({ filled }: { filled: boolean }) => (
        filled ? (
            <FaStar
                size={34}
                className="text-[#F59E0B] transition-transform duration-200 transform hover:scale-125"
            />
        ) : (
            <FaRegStar
                size={34}
                className="text-slate-300 transition-transform duration-200 transform hover:scale-125 hover:text-[#F59E0B]"
            />
        )
    );

    const Confetti = () => {
        const [pieces, setPieces] = useState<{ id: number; left: string; color: string; delay: string }[]>([]);

        useEffect(() => {
            const colors = ['#E11D48', '#F43F5E', '#F472B6', '#FB7185', '#F59E0B'];
            const newPieces = Array.from({ length: 40 }).map((_, i) => ({
                id: i,
                left: `${Math.random() * 100}%`,
                color: colors[Math.floor(Math.random() * colors.length)],
                delay: `${Math.random() * 2}s`,
            }));
            setPieces(newPieces);
        }, []);

        return (
            <Box className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
                {pieces.map((p) => (
                    <Box
                        key={p.id}
                        className="confetti-piece"
                        style={{
                            left: p.left,
                            backgroundColor: p.color,
                            animationDelay: p.delay,
                        }}
                    />
                ))}
            </Box>
        );
    };

    const handleSubmit = async () => {
        let hasError = false;

        if (!rating || rating < 1 || rating > 5 || !Number.isInteger(rating)) {
            setError("*Rating must be an integer between 1 and 5");
            hasError = true;
        } else {
            setError("");
        }

        if (!feedback.trim()) {
            setFeedbackError("*Feedback is required");
            hasError = true;
        } else if (feedback.length > 1000) {
            setFeedbackError("*Feedback must not exceed 1000 characters");
            hasError = true;
        } else {
            setFeedbackError("");
        }

        if (suggestions && suggestions.length > 1000) {
            setSuggestionError("*Suggestions must not exceed 1000 characters");
            hasError = true;
        } else {
            setSuggestionError("");
        }

        if (hasError) return;

        setLoading(true);
        setError("");

        api.wpFeedBackSubmitForm({
            slug: id,
            rating,
            feedback_text: feedback,
            suggestions: suggestions
        }).then((res) => {
            if (res.success) {
                toast.success(res.msg);
                setStep(3);
            } else {
                toast.error("Something went wrong");
            }
        }).catch(() => {
            toast.error("Something went wrong");
        }).finally(() => {
            setLoading(false);
        });
    };

    const currentRating = hoverRating || rating;

    if (isSubmitted || step === 3) {
        return (
            <Box
                className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden"
                style={{
                    background: 'radial-gradient(ellipse at 50% 0%, #fff1f2 0%, #fdf2f8 35%, #fff7ed 70%, #ffffff 100%)',
                    minHeight: '100vh'
                }}
            >
                {/* Ambient glow orbs */}
                <Box className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-rose-200/35 rounded-full blur-[100px] pointer-events-none" />
                <Box className="absolute bottom-[-60px] right-[-60px] w-[320px] h-[320px] bg-pink-100/40 rounded-full blur-[80px] pointer-events-none" />

                <Confetti />
                <Box
                    className="w-full rounded-[28px] bg-white border border-rose-100/80 shadow-[0_20px_50px_-15px_rgba(225,29,72,0.12)] text-center animate-fade-in relative z-10 overflow-hidden"
                    style={{
                        maxWidth: '440px',
                    }}
                >
                    <Box className="h-1.5 w-full bg_linear" />
                    <Box className="p-8 sm:p-10">
                        <Box className="w-16 h-16 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center mx-auto mb-4 text-[#E11D48] shadow-xs">
                            <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                        </Box>
                        <Typography textSize='text-[26px] sm:text-[30px]' className="font-bold text-slate-900 mb-2">
                            Thank You! 💖
                        </Typography>
                        <Typography className="text-slate-600 leading-relaxed text-[15px]">
                            Your feedback helps us make MyVideoInvites even better for creative celebrations.
                        </Typography>
                    </Box>
                </Box>
                <Typography textSize='text-[12px]' className="uppercase tracking-[0.12em] text-slate-400 font-semibold mt-6 relative z-10">
                    Crafted with love ❤️ by MyVideoInvites
                </Typography>
            </Box>
        );
    }

    return (
        <Box
            className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden"
            style={{
                background: 'radial-gradient(ellipse at 50% 0%, #fff1f2 0%, #fdf2f8 35%, #fff7ed 70%, #ffffff 100%)',
                minHeight: '100vh'
            }}
        >
            {/* Ambient background decoration matching MyVideoInvites style */}
            <Box className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[550px] h-[350px] bg-rose-200/35 rounded-full blur-[110px] pointer-events-none" />
            <Box className="absolute bottom-[-80px] right-[-80px] w-[350px] h-[350px] bg-pink-100/40 rounded-full blur-[90px] pointer-events-none" />

            <Box
                className="w-full rounded-[28px] bg-white border border-rose-100/90 shadow-[0_20px_50px_-15px_rgba(225,29,72,0.12)] animate-fade-in relative z-10 overflow-hidden"
                style={{
                    maxWidth: '460px',
                }}
            >
                {/* Brand Accent Top Stripe */}
                <Box className="h-1.5 w-full bg_linear" />

                <Box className="p-6 sm:p-8">
                    {/* Step indicator pill */}
                    <Box className="flex items-center justify-between mb-5">
                        <Span className="text-[11px] font-bold tracking-wider text-rose-500 uppercase">
                            {step === 1 ? "Step 1 of 2: Rating" : "Step 2 of 2: Your Review"}
                        </Span>
                        <Box className="flex gap-1.5 items-center">
                            <Box className={`h-1.5 rounded-full transition-all duration-300 ${step >= 1 ? 'w-6 bg_linear' : 'w-2 bg-slate-200'}`} />
                            <Box className={`h-1.5 rounded-full transition-all duration-300 ${step >= 2 ? 'w-6 bg_linear' : 'w-2 bg-slate-200'}`} />
                        </Box>
                    </Box>

                    {/* Brand Header */}
                    <Box className="text-center mb-6">
                        <ALink href="/" className="inline-flex items-center justify-center cursor-pointer mb-3 hover:opacity-90 transition-opacity">
                            <NonDraggableImage
                                src="/logo/logoo.svg"
                                alt="MyVideoInvites"
                                className="h-10 w-auto"
                                height={333}
                                width={291}
                            />
                            <NonDraggableImage
                                src="/logo/name.svg"
                                alt="MyVideoInvites"
                                className="h-7 w-auto mt-1 -ml-1"
                                width={300}
                                height={80}
                            />
                        </ALink>
                        <Typography textSize='text-[22px] sm:text-[25px]' className="font-bold text-slate-900 leading-tight">
                            We'd love your feedback ❤️
                        </Typography>
                        <Typography className="text-slate-500 mt-1" textSize='text-[14px]'>
                            {step === 1
                                ? "Tell us about your experience with MyVideoInvites templates"
                                : "Tell us more about what you think"}
                        </Typography>
                    </Box>

                    {step === 1 ? (
                        <Box className="space-y-5">
                            {/* Star Rating Well */}
                            <Box className="p-5 rounded-2xl bg-rose-50/40 border border-rose-100/70 text-center space-y-3">
                                {error && (
                                    <Typography textSize="text-xs" className="text-rose-600 font-semibold">
                                        {error}
                                    </Typography>
                                )}
                                <Typography textSize="text-[12px]" className="font-bold text-slate-500 uppercase tracking-wider">
                                    Rate your experience
                                </Typography>

                                <Box className="flex justify-center items-center gap-2.5 sm:gap-3.5 py-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setRating(star)}
                                            onMouseEnter={() => setHoverRating(star)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            className="p-1 cursor-pointer transition-transform duration-200 hover:scale-125 active:scale-95 focus:outline-none"
                                            aria-label={`Rate ${star} star`}
                                        >
                                            <StarIcon filled={star <= currentRating} />
                                        </button>
                                    ))}
                                </Box>

                                <Box className="h-7 flex items-center justify-center">
                                    {currentRating > 0 ? (
                                        <Box className="inline-flex items-center gap-1.5 bg-white px-3.5 py-1 rounded-full shadow-2xs border border-rose-100/80">
                                            <Span className="text_linear font-bold text-sm">
                                                {RATING_LABELS[currentRating].label}
                                            </Span>
                                            <Span className="text-base leading-none select-none">
                                                {RATING_LABELS[currentRating].emoji}
                                            </Span>
                                        </Box>
                                    ) : (
                                        <Span className="text-xs text-slate-400">Tap a star to rate</Span>
                                    )}
                                </Box>
                            </Box>

                            <Button
                                onClick={handleNext}
                                className="w-full py-3.5 flex justify-center items-center gap-2 rounded-full text-[15px] font-bold text-white bg_linear shadow-[0_8px_20px_-4px_rgba(225,29,72,0.42)] hover:shadow-[0_12px_24px_-4px_rgba(225,29,72,0.5)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 cursor-pointer border-0"
                            >
                                Continue <FaArrowRight size={14} className="text-white" />
                            </Button>
                        </Box>
                    ) : (
                        <Box className="space-y-4">
                            <Box className="space-y-1.5">
                                <Box className="flex items-center justify-between">
                                    <Label className="font-semibold text-[13px]! text-slate-700 flex items-center gap-1.5 m-0!">
                                        <Mail size={15} className="text-[#E11D48]" />
                                        <span>Your feedback <Span className="text-rose-500">*</Span></span>
                                        {feedbackError && (
                                            <Span className="text-rose-600 text-xs font-normal">({feedbackError})</Span>
                                        )}
                                    </Label>
                                    <Span className={`text-xs font-medium ${feedback.length > 900 ? 'text-orange-500' : 'text-slate-400'}`}>
                                        {feedback.length}/1000
                                    </Span>
                                </Box>
                                <Textarea
                                    value={feedback}
                                    onChange={(e) => {
                                        if (e.target.value.length <= 1000) {
                                            setFeedback(e.target.value);
                                            if (feedbackError) setFeedbackError("");
                                        }
                                    }}
                                    maxLength={1000}
                                    placeholder="What did you like most about the video templates?"
                                    className="w-full h-24 sm:h-28 max-h-28 min-h-24 resize-none p-3.5 rounded-xl bg-slate-50/70 border border-slate-200 focus:bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-50 outline-none transition-all text-slate-800 placeholder:text-slate-400 text-sm shadow-2xs"
                                />
                            </Box>

                            <Box className="space-y-1.5">
                                <Box className="flex items-center justify-between">
                                    <Label className="font-semibold text-[13px]! text-slate-700 flex items-center gap-1.5 m-0!">
                                        <Lightbulb size={15} className="text-amber-500" />
                                        <span>Any suggestions? <Span className="text-xs text-slate-400 font-normal">(Optional)</Span></span>
                                        {suggestionError && (
                                            <Span className="text-rose-600 text-xs font-normal">({suggestionError})</Span>
                                        )}
                                    </Label>
                                    <Span className={`text-xs font-medium ${suggestions.length > 900 ? 'text-orange-500' : 'text-slate-400'}`}>
                                        {suggestions.length}/1000
                                    </Span>
                                </Box>
                                <Textarea
                                    value={suggestions}
                                    onChange={(e) => {
                                        if (e.target.value.length <= 1000) {
                                            setSuggestions(e.target.value);
                                            if (suggestionError) setSuggestionError("");
                                        }
                                    }}
                                    maxLength={1000}
                                    placeholder="What can we improve or add to our templates?"
                                    className="w-full h-20 sm:h-24 max-h-24 min-h-20 resize-none p-3.5 rounded-xl bg-slate-50/70 border border-slate-200 focus:bg-white focus:border-rose-400 focus:ring-4 focus:ring-rose-50 outline-none transition-all text-slate-800 placeholder:text-slate-400 text-sm shadow-2xs"
                                />
                            </Box>

                            <Box className="flex gap-2.5 pt-1">
                                <Button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    className="px-5 py-3 rounded-full text-[14px] font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-all cursor-pointer"
                                >
                                    Back
                                </Button>
                                <Button
                                    disabled={loading}
                                    onClick={handleSubmit}
                                    className={`flex-1 py-3.5 rounded-full text-[15px] font-bold text-white bg_linear shadow-[0_8px_20px_-4px_rgba(225,29,72,0.42)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border-0 active:scale-[0.98]
                                        ${loading
                                            ? 'opacity-70 cursor-not-allowed'
                                            : 'hover:shadow-[0_12px_24px_-4px_rgba(225,29,72,0.5)] hover:scale-[1.01]'
                                        }`}
                                >
                                    {loading ? (
                                        <Span className="flex items-center gap-2">
                                            <Span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                            Submitting...
                                        </Span>
                                    ) : (
                                        <>
                                            Submit Feedback
                                            <FaArrowRight size={14} className="text-white" />
                                        </>
                                    )}
                                </Button>
                            </Box>
                        </Box>
                    )}
                </Box>
            </Box>

            <Typography textSize='text-[12px]' className="uppercase tracking-[0.12em] text-slate-400 font-semibold mt-6 relative z-10">
                Crafted with love ❤️ by MyVideoInvites
            </Typography>
        </Box>
    );
}   