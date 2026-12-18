import { NextApiRequest } from "next";
export { getAxiosHeader } from "@/services/domain-checker-server";

const currentDomainForInternal: string =
    process.env.NODE_UPDATER === "1"
        ? "updater.myvideoinvites.com"
        : "betaeditor.myvideoinvites.com";

const domainList: string[] = [
    "myvideoinvites.in",
    "www.craftyartapp.in",
    "www.myvideoinvites.com",
    "beta.myvideoinvites.com",
    "designer.myvideoinvites.com",
    "editor.myvideoinvites.com",
    currentDomainForInternal,
];

const allowedDomain = (): string[] => {
    if (process.env.NODE_ENV === "development") {
        return ["localhost:3000", "192.168.0.100:3000", ...domainList];
    }
    return domainList;
};

export function isFakeDomain(req: NextApiRequest): boolean {
    if (req.method !== "POST") {
        return true;
    }

    const referer: string = req.headers.referer || "";
    const domainMatch: RegExpMatchArray | null = referer.match(
        /^https?:\/\/([^\/?#]+)(?:[\/?#]|$)/i
    );
    const domain: string = domainMatch ? domainMatch[1] : "";

    return !allowedDomain().includes(domain);
}

export function isSameDomain(req: NextApiRequest): boolean {
    if (req.method !== "POST") {
        return true;
    }
    const referer: string = req.headers.referer || "";
    const domainMatch: RegExpMatchArray | null = referer.match(
        /^https?:\/\/([^\/?#]+)(?:[\/?#]|$)/i
    );
    const domain: string = domainMatch ? domainMatch[1] : "";
    return allowedDomain().includes(domain);
}

export function isUpdaterEditor(req: NextApiRequest): boolean {
    if (req.method !== "POST") {
        return true;
    }
    const referer: string = req.headers.referer || "";
    const domainMatch: RegExpMatchArray | null = referer.match(
        /^https?:\/\/([^\/?#]+)(?:[\/?#]|$)/i
    );
    const domain: string = domainMatch ? domainMatch[1] : "";
    if (process.env.NODE_ENV === "development") {
        return true;
    }
    return domain === "updater.myvideoinvites.com";
}

export function getDomainName(req: NextApiRequest): string {
    const referer: string = req.headers.referer || "";
    const domainMatch: RegExpMatchArray | null = referer.match(
        /^https?:\/\/([^\/?#]+)(?:[\/?#]|$)/i
    );
    return domainMatch ? domainMatch[1] : "";
}
