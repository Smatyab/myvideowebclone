"use client";
import { IAllReviewsBase } from "@/interface/iReview";
import { ITemplateData } from "@/interface/commonType";
import WebApplicationSnippet from "@/components/seo-meta/WebApplicationSnippet";
import WebPageSnippet from "@/components/seo-meta/WebPageSnippet";

import type { ITemplateData as IVideoCategoryTemplate } from "@/interface/iCategory";

interface ReviewSnippetProps {
    review?: IAllReviewsBase | undefined;
    description: string;
    title: string;
    url: string;
    offers?: (ITemplateData | IVideoCategoryTemplate)[];
    templates?: (ITemplateData | IVideoCategoryTemplate)[];
    categoryTemplates?: (ITemplateData | IVideoCategoryTemplate)[];
}

export default function ProductsSnippet({
    review,
    description,
    title,
    url,
    offers,
    templates,
    categoryTemplates,
}: ReviewSnippetProps) {
    const items = categoryTemplates || templates || offers;

    return (
        <>
            <WebPageSnippet
                name={title}
                description={description}
                url={url}
            />
            <WebApplicationSnippet
                name={title}
                description={description}
                url={url}
                ratingValue={review?.analytics?.overall_rating}
                reviewCount={review?.analytics?.total_approved_user_reviews}
                reviews={review?.datas}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "CollectionPage",
                        name: title,
                        description: description,
                        url: url,
                        ...(items && items.length > 0 ? {
                            mainEntity: {
                                "@type": "ItemList",
                                itemListElement:
                                    items.map((item: any, index: number) => {
                                        const name = item.template_name || item.video_name || item.name || title;
                                        const desc = item.meta_description || item.description || description;
                                        const image = item.thumbArray || item.video_thumb || item.template_thumb || item.image;
                                        const pageUrl = item.page_link || item.template_link || item.url || url;
                                        const inrPrice = item.payment?.inrVal ?? item.inrVal;
                                        const usdPrice = item.payment?.usdVal ?? item.usdVal;

                                        return {
                                            "@type": "ListItem",
                                            "position": index + 1,
                                            "item": {
                                                "@type": "Product",
                                                name: name,
                                                description: desc,
                                                ...(image ? { image } : {}),
                                                url: pageUrl,
                                                offers: [
                                                    ...(Number.isFinite(inrPrice)
                                                        ? [{
                                                            "@type": "Offer",
                                                            price: inrPrice,
                                                            priceCurrency: "INR",
                                                            availability: "https://schema.org/InStock",
                                                            eligibleRegion: {
                                                                "@type": "Country",
                                                                name: "IN",
                                                            },
                                                        }]
                                                        : []),
                                                    ...(Number.isFinite(usdPrice) && usdPrice > 0
                                                        ? [{
                                                            "@type": "Offer",
                                                            price: usdPrice,
                                                            priceCurrency: "USD",
                                                            availability: "https://schema.org/InStock",
                                                            eligibleRegion: {
                                                                "@type": "GeoShape",
                                                                name: "Global",
                                                                box: "-90 -180 90 180",
                                                            },
                                                        }]
                                                        : []),
                                                ],
                                                aggregateRating: {
                                                    "@type": "AggregateRating",
                                                    ratingValue: Number(review?.analytics?.overall_rating) || 3,
                                                    reviewCount: Number(review?.analytics?.total_approved_user_reviews) || 3,
                                                },
                                                ...(!review?.datas?.length ? {} : {
                                                    review: review.datas.map((userReview) => ({
                                                        "@type": "Review",
                                                        author: {
                                                            "@type": "Person",
                                                            name: userReview.user?.name,
                                                        },
                                                        datePublished: userReview.date,
                                                        reviewBody: userReview.feedback,
                                                        reviewRating: {
                                                            "@type": "Rating",
                                                            bestRating: "5",
                                                            ratingValue: userReview.rate,
                                                            worstRating: "1",
                                                        },
                                                    })),
                                                }),
                                            },
                                        };
                                    }),
                            },
                        } : {}),
                    }),
                }}
            />
        </>
    );
}

