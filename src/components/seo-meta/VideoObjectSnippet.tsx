"use client";
import { useMemo } from "react";

function toIso8601Date(value: number | undefined): string | undefined {
  if (value == null || !Number.isFinite(value) || value <= 0) return undefined;
  const ms = value > 1e12 ? value : value * 1000;
  const d = new Date(ms);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toISOString();
}

function parseApiDateTime(value: string | undefined): string | undefined {
  const s = value?.trim();
  if (!s) return undefined;
  const m = s.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2}):(\d{2})$/,
  );
  if (!m) return undefined;
  const day = Number(m[1]);
  const month = Number(m[2]);
  const year = Number(m[3]);
  const hour = Number(m[4]);
  const minute = Number(m[5]);
  const second = Number(m[6]);
  const d = new Date(year, month - 1, day, hour, minute, second);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toISOString();
}

interface Props {
  name: string;
  description?: string;
  pageUrl: string;
  thumbnailUrl: string;
  contentUrl: string;
  uploadTimestamp?: number;
  uploadDateStr?: string;
  datePublishedStr?: string;
  viewCount?: number;
  keywords?: string;
}

export default function VideoObjectSnippet({
  name,
  description,
  pageUrl,
  thumbnailUrl,
  contentUrl,
  uploadTimestamp,
  uploadDateStr,
  datePublishedStr,
  viewCount,
  keywords,
}: Props) {
  const jsonLd = useMemo(() => {
    const url = contentUrl.trim();
    if (!url) return null;

    const uploadDate =
      toIso8601Date(uploadTimestamp) ??
      parseApiDateTime(uploadDateStr) ??
      parseApiDateTime(datePublishedStr);
    const base: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      "@id": pageUrl,
      name,
      description: description ?? name,
      thumbnailUrl: thumbnailUrl.trim() || undefined,
      contentUrl: url,
      publisher: {
        "@type": "Organization",
        name: "Myvideoinvites",
        url: "https://www.myvideoinvites.com",
      },
    };

    if (uploadDate) {
      base.uploadDate = uploadDate;
      base.datePublished = uploadDate;
    }

    if (keywords?.trim()) {
      base.keywords = keywords.trim();
    }

    if (viewCount != null && viewCount > 0) {
      base.interactionStatistic = [
        {
          "@type": "InteractionCounter",
          interactionType: {
            "@type": "https://schema.org/WatchAction",
          },
          userInteractionCount: viewCount,
        },
      ];
    }

    return JSON.stringify(base);
  }, [
    name,
    description,
    pageUrl,
    thumbnailUrl,
    contentUrl,
    uploadTimestamp,
    uploadDateStr,
    datePublishedStr,
    viewCount,
    keywords,
  ]);

  if (!jsonLd) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}