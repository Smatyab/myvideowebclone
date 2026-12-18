import api from "@/services/api";
import { getAxiosHeader } from "@/services/domain-checker-server";

function getFallbackXmlResponse(errorMessage: string) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>MyVideoInvites</title>
    <link>https://www.myvideoinvites.com</link>
    <description>Catalog fallback - ${errorMessage}</description>
  </channel>
</rss>`;

  return new Response(xml, {
    status: 500,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}

export async function GET() {
  try {
    const headers = await getAxiosHeader();

    const response = await api.getCatalogOfGoogle(headers);

    if (typeof response === "string") {
      const trimmed = response.trim();
      if (trimmed.startsWith("<?xml") || trimmed.startsWith("<rss")) {
        return new Response(trimmed, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=18000",
          },
        });
      }
    }

    if (response && typeof response === "object") {
      const xmlString = response.data || response.datas;
      if (typeof xmlString === "string") {
        const trimmed = xmlString.trim();
        return new Response(trimmed, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=18000",
          },
        });
      }
    }

    return getFallbackXmlResponse("API response format error.");

  } catch (error) {
    return getFallbackXmlResponse("API connection failed.");
  }
}
