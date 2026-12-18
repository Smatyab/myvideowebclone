import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import api from "@/services/api";
import { getAxiosHeader, getUserId } from "@/services/domain-checker-server";

async function getData(pathname: string) {
    try {
        return await api.checkNoIndex({ id: pathname }, await getAxiosHeader());
    } catch (e) {
        return undefined;
    }
}

const noIndexPages: string[] = [
    "/s",
    "/login",
    "/signup",
    "/draft",
    "/your-account",
    "/copyright-information",
    "/refund-cancellation",
];

export function checkInvalidPath(pathname: string) {
    return pathname.startsWith('/.well-known') ||
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api') ||
        pathname.startsWith('/static') ||
        pathname.startsWith('/images') ||
        pathname.startsWith('/fonts') ||
        pathname.startsWith('/icons') ||
        pathname.startsWith('/logo') ||
        pathname === '/robots.txt' ||
        pathname === '/ads.txt' ||
        pathname === '/data.html' ||
        pathname === '/logo.svg' ||
        pathname === '/vercel.svg' ||
        pathname === '/next.svg';
}

export function addInOneYearCatches(pathname: string) {
    return pathname.startsWith("/_next/static") ||
        pathname.startsWith("/images") ||
        pathname.startsWith("/fonts") ||
        pathname.startsWith("/icons") ||
        pathname.startsWith("/favicon") ||
        pathname.startsWith("/thumbnail") ||
        pathname.startsWith("/logo") ||
        pathname === "/pdf.worker.min.mjs" ||
        pathname === "/logo.svg" ||
        pathname === "/favicon.png" ||
        pathname === "/favicon.ico" ||
        pathname === "/vercel.svg" ||
        pathname === "/next.svg";
}

export async function proxy(req: NextRequest) {
    const pathname: string = req.nextUrl.pathname;
    const searchParams = req.nextUrl.searchParams;

    const res = NextResponse.next();

    const hostname = req.nextUrl.hostname;

    // if (hostname === "beta.myvideoinvites.com") {
    // res.headers.set("X-Robots-Tag", "noindex");
    // }

    // res.headers.set("X-Robots-Tag", "noindex")

    if (addInOneYearCatches(pathname)) {
        res.headers.set("Cache-Control", "public, max-age=31536000, immutable");
        return res;
    }

    if (checkInvalidPath(pathname)) {
        return res;
    }

    res.headers.set("pathname", pathname);

    const isLoggedIn = !!(await getUserId());
    const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/signup');

    if (isLoggedIn || isAuthPage) res.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    else res.headers.set('Cache-Control', 'public, max-age=7200, stale-while-revalidate=60');

    if (!pathname.startsWith("/_next/")) {
        const hasOtherParams = Array.from(searchParams.keys());
        if (hasOtherParams.length > 0 || pathname.startsWith("/s/") || pathname.startsWith("/portfolio/")) {
            res.headers.set("X-Robots-Tag", "noindex");
        } else {
            if (noIndexPages.includes(pathname)) {
                res.headers.set("X-Robots-Tag", "noindex");
            } else {
                let data = await getData(pathname);
                if (data && data.success) {
                    if (data.redirectUrl) {
                        return NextResponse.redirect(data.redirectUrl, 301);
                    }
                    if (data.noIndex) {
                        res.headers.set("X-Robots-Tag", "noindex");
                    }
                }
            }
        }

        const appFbclidCookie = req.cookies.get("app_fbclid")?.value;
        const app_fbclid = appFbclidCookie && appFbclidCookie != 'null' && appFbclidCookie != 'undefined' ? appFbclidCookie : undefined;
        const url_fbclid = searchParams.has("fbclid") && searchParams.get("fbclid");
        const fbclidToSet = app_fbclid || url_fbclid;
        if (typeof fbclidToSet === 'string' && fbclidToSet) {
            res.cookies.set("_fbclid", fbclidToSet, {
                domain: ".myvideoinvites.com",
                path: '/',
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
            });
        }


        const appGclidCookie = req.cookies.get("app_gclid")?.value;
        const app_gclid = appGclidCookie && appGclidCookie != 'null' && appGclidCookie != 'undefined' ? appGclidCookie : undefined;
        const url_gclid = searchParams.has("gclid") && searchParams.get("gclid");
        const gclidToSet = app_gclid || url_gclid;
        if (typeof gclidToSet === 'string' && gclidToSet) {
            res.cookies.set("_gclid", gclidToSet, {
                domain: ".myvideoinvites.com",
                path: '/',
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
            });
        }

        const wbraid = searchParams.has("wbraid") && searchParams.get("wbraid");
        if (typeof wbraid === 'string' && wbraid) {
            res.cookies.set("_wbraid", wbraid, {
                domain: ".myvideoinvites.com",
                path: '/',
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
            });
        }

        const gbraid = searchParams.has("gbraid") && searchParams.get("gbraid");
        if (typeof gbraid === 'string' && gbraid) {
            res.cookies.set("_gbraid", gbraid, {
                domain: ".myvideoinvites.com",
                path: '/',
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
            });
        }

        let ca = req.cookies.get("_caid");
        if (!ca || !ca.value || ca.value === "undefined") {
            const timestamp = Math.floor(Date.now() / 1000);
            const randomId = Math.floor(Math.random() * 10000000000);
            const fbp = `cid.1.${timestamp}.${randomId}`;

            res.cookies.set("_caid", fbp, {
                domain: ".myvideoinvites.com",
                path: '/',
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
            });
        }
    }

    return res;
}