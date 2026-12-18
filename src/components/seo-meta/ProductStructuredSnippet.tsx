"use client";
import React, { useMemo } from "react";
import type { IReview, IReviews } from "@/interface/iReview";

interface Props {
  name: string;
  description: string;
  /** Canonical product page URL (used on each Offer). */
  productUrl: string;
  /** One or more image URLs (thumbnail / gallery). */
  image: string | string[];
  inrPrice: number;
  usdPrice: number;
  reviews?: IReviews | null;
  brandName?: string;
}

export default function ProductStructuredSnippet({
  name,
  description,
  productUrl,
  image,
  inrPrice,
  usdPrice,
  reviews,
  brandName = "Myvideoinvites",
}: Props) {
  const jsonLd = useMemo(() => {
    const images = (Array.isArray(image) ? image : [image]).filter(
      (u): u is string => typeof u === "string" && u.trim().length > 0,
    );
    const imageField =
      images.length === 0
        ? undefined
        : images.length === 1
          ? images[0]
          : images;

    const schema: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "Product",
      name,
      description,
      ...(imageField ? { image: imageField } : {}),
      offers: [
        {
          "@type": "Offer",
          price: inrPrice,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: productUrl,
          eligibleRegion: {
            "@type": "Country",
            name: "IN",
          },
        },
        {
          "@type": "Offer",
          price: usdPrice,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: productUrl,
          eligibleRegion: {
            "@type": "GeoShape",
            name: "Global",
            box: "-90 -180 90 180",
          },
        },
      ],
      brand: {
        "@type": "Brand",
        name: brandName,
      },
    };

    const reviewCount = reviews?.analytics?.total_approved_user_reviews ?? 0;
    const ratingValue = reviews?.analytics?.overall_rating;

    if (reviewCount > 0 && ratingValue != null && Number(ratingValue) > 0) {
      schema.aggregateRating = {
        "@type": "AggregateRating",
        ratingValue: Number(ratingValue),
        reviewCount: Number(reviewCount),
      };
    }

    if (reviews?.datas?.length) {
      schema.review = reviews.datas.map((userReview: IReview) => ({
        "@type": "Review",
        author: { "@type": "Person", name: userReview.user.name },
        datePublished: userReview.date,
        reviewBody: userReview.feedback,
        reviewRating: {
          "@type": "Rating",
          bestRating: 5,
          ratingValue: userReview.rate,
          worstRating: 1,
        },
      }));
    }

    return JSON.stringify(schema);
  }, [
    name,
    description,
    productUrl,
    image,
    inrPrice,
    usdPrice,
    reviews,
    brandName,
  ]);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}
