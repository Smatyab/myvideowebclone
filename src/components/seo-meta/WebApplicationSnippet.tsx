"use client"
import { IReview } from "@/interface/iReview";

interface Props {
    name: string;
    description: string;
    url: string;
    category?: string;
    free?: boolean;
    ratingValue?: number;
    reviewCount?: number;
    reviews?: IReview[]
}

export default function WebApplicationSnippet({
    name,
    description,
    url,
    category = "DesignApplication",
    free = true,
    ratingValue,
    reviewCount,
    reviews
}: Props) {

    const schema: any = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name,
        description,
        url,
        applicationCategory: category,
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript. Works in modern browsers.",
        isAccessibleForFree: free,
        installUrl: url,
        author: {
            "@type": "Organization",
            name: "Myvideoinvites",
            url: "https://www.myvideoinvites.com",
        },
        // offers: [
        //     {
        //         "@type": "AggregateOffer",
        //         priceCurrency: "INR",
        //         highPrice: "9999",
        //         lowPrice: "99",
        //         eligibleRegion: {
        //             "@type": "Country",
        //             name: "IN"
        //         }
        //     },
        //     {
        //         "@type": "AggregateOffer",
        //         priceCurrency: "USD",
        //         highPrice: "199",
        //         lowPrice: "1",
        //         eligibleRegion: {
        //             "@type": "GeoShape",
        //             name: "Global",
        //             box: "-90 -180 90 180"
        //         }
        //     },
        // ],
    };

    if (ratingValue && reviewCount) {
        schema.aggregateRating = {
            "@type": "AggregateRating",
            ratingValue,
            reviewCount,
        };
    }

    if (reviews && reviews.length > 0) {
        schema.review = reviews.map((userReview) => ({
            "@type": "Review",
            author: {
                "@type": "Person",
                name: userReview.user.name
            },
            datePublished: userReview.date,
            reviewBody: userReview.feedback,
            reviewRating: {
                "@type": "Rating",
                bestRating: "5",
                ratingValue: userReview.rate,
                worstRating: "1",
            },
        }));
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />
        </>

    );
}







