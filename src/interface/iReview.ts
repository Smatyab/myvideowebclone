import {IBaseApiResponse} from "@/interface/base";

export interface IAllReviewsBase {
    isLastPage: boolean
    analytics: IReviewBase
    userReview: IReview | null
    datas: IReview[]
    success: boolean
}

export interface IUserReviewBase extends IBaseApiResponse {
    data: IReview
}

export interface IReviewBase {
    total_approved_user_reviews: number
    overall_rating: number
    rating_percentages: IRatingPer
}

export interface IReview {
    id: string | number
    feedback: string
    rate: number
    user: IUserReview
    date: string
}

export interface IUserReview {
    id: string
    name: string
    email: string | null
    profile_photo?: string
}

export interface IRatingPer {
    '1_star': number
    '2_star': number
    '3_star': number
    '4_star': number
    '5_star'?: number
}

export interface IReviews {
    analytics: {
        total_approved_user_reviews: number;
        overall_rating: number;
        rating_percentages: {
            "1_star": number;
            "2_star": number;
            "3_star": number;
            "4_star": number;
            "5_star": number;
        };
    };
    userReview: IReview | null;
    datas: IReview[];
    isLastPage: boolean;
}
