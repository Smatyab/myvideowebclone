
export interface IBreadcrumbSnippetItem {
    value: string;
    link: string;
}

interface ReviewSnippetProps {
    data: IBreadcrumbSnippetItem[];
    total?: number;
}

export default function BreadCrumbSnippet({data, total}: ReviewSnippetProps) {
    if (!data || !data.length) return null;

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    ...(total !== undefined && {numberOfItems: total}),
                    itemListElement:
                        data.map((item: IBreadcrumbSnippetItem, index: number) => (
                            {
                                "@type": "ListItem",
                                "position": index + 1,
                                "name": item.value,
                                ...(item.link && {item: `https://www.myvideoinvites.com${item.link}`}),
                            }
                        ))
                }),
            }}
        />
    );
}
