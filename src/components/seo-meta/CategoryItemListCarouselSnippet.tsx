"use client";

import React, { useMemo } from "react";
import type {
  ITemplateData,
} from "@/interface/iCategory";
import {
  absoluteFromPublicDomain,
  videoTemplatesToSchemaListing,
} from "@/utils/collectionSchemaListing";

function comparablePageUrl(u: string): string {
  try {
    const parsed = new URL(u);
    const path = parsed.pathname.replace(/\/+$/, "") || "/";
    return `${parsed.origin}${path}`.toLowerCase();
  } catch {
    return u.replace(/\/+$/, "").toLowerCase();
  }
}

export default function CategoryItemListCarouselSnippet({
  name,
  description,
  templates,
  collectionPageUrl,
}: {
  name: string;
  description: string;
  templates: ITemplateData[] | undefined;
  collectionPageUrl?: string;
}): React.JSX.Element | null {
  const jsonLd = useMemo((): Record<string, unknown> | null => {
    if (!templates?.length) return null;

    const listing = videoTemplatesToSchemaListing(templates);
    const pageIdRaw = (collectionPageUrl ?? "").trim();
    const pageId = pageIdRaw ? absoluteFromPublicDomain(pageIdRaw) : "";

    const itemListElement = listing.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: item.url,
    }));

    const root: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: name.trim() || "Templates",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: itemListElement.length,
      itemListElement,
    };

    if (pageId) {
      root.mainEntityOfPage = {
        "@type": "CollectionPage",
        "@id": pageId,
      };
    }

    const desc = description.trim();
    if (desc) root.description = desc;

    return root;
  }, [name, description, templates, collectionPageUrl]);

  if (!jsonLd) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}