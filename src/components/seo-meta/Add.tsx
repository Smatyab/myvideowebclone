export default function AddOrganization() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Organization",
                        name: "Myvideoinvites",
                        alternateName: "Myvideoinvites",
                        url: `https://www.myvideoinvites.com/`,
                        logo: {
                            "@type": "ImageObject",
                            url: "https://www.myvideoinvites.com/logo/logo.svg",
                            width: "41",
                            height: "42"
                        },
                        description:
                            "Use our invitation video maker to create stunning digital invites in 2 minutes. Explore templates for weddings, birthdays & special occasions—fast & easy.",
                        sameAs: [
                            "https://www.instagram.com/myvideoinvites",
                            "https://www.youtube.com/@myvideoinvites_7",
                            "https://in.pinterest.com/myvideoinvites_7/",
                            "https://x.com/myvideoinvites_"
                        ],
                        address: {
                            "@type": "PostalAddress",
                            "streetAddress": "B - 1014, IT Park, Uttran, Surat, Gujarat - 394105",
                            "addressLocality": "Surat, Gujarat",
                            "addressCountry": "IN",
                            "addressRegion": "South Gujarat",
                            "postalCode": "394105",
                        },
                        contactPoint: [
                            {
                                "@type": "ContactPoint",
                                telephone: "+919909799575",
                                contactType: "customer service",
                                email: "support@myvideoinvites.com"
                            }
                        ],
                    }),
                }}
            />
        </>
    );
}