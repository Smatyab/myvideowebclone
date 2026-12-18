"use client";

interface Props {
  name: string;
  description: string;
  url: string;
  keywords?: string;
}

export default function WebPageSnippet({
  name,
  description,
  url,
  keywords,
}: Props) {
  const schema: any = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url,
    inLanguage: "en-US",
  };

  if (keywords) {
    schema.keywords = keywords;
  }

  schema.inLanguage = "en-US";
  schema.publisher = {
    "@type": "Organization",
    name: "Myvideoinvites",
    url: "https://www.myvideoinvites.com",
    logo: {
      "@type": "ImageObject",
      url: "https://www.myvideoinvites.com/logo/logo.svg",
      width: "41",
      height: "42",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "B - 1014, IT Park, Uttran, Surat, Gujarat - 394105",
      addressLocality: "Surat, Gujarat",
      addressCountry: "IN",
      addressRegion: "South Gujarat",
      postalCode: "394105",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+919909799575",
        contactType: "customer service",
        email: "support@myvideoinvites.com",
      },
    ],
    sameAs: [
      "https://www.instagram.com/myvideoinvites/",
      "https://www.youtube.com/@myvideoinvites_7/",
      "https://in.pinterest.com/myvideoinvites_7/",
      "https://x.com/myvideoinvites_",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
