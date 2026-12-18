import { IFaqItem } from "@/services/api";
import React from "react";

interface CustomHeadProps {
    faqs: IFaqItem[];
}

export default function HeadFaqs({ faqs }: CustomHeadProps) {
    const stripHtml = (html: string) => {
        return html.replace(/<[^>]*>/g, '').trim();
    };
    return (
        <section>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        mainEntity: faqs.map((item) => ({
                            "@type": "Question",
                            name: item.question,
                            acceptedAnswer: {
                                "@type": "Answer",
                                // text: item.answer,
                                text: stripHtml(item.answer),
                            },
                        })),
                    }),
                }}
            />
        </section>
    );
}

