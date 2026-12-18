import type { NextApiRequest } from "next";
import { cookies, headers } from "next/headers";

// export async function getAxiosHeader(req?: NextApiRequest) {
//     let cookieString: string | undefined;
//     let finalCookies: string = "";
//     let clientIp: string = "0.0.0.0";
//     let userAgent: string = "Unknown";
//     if (req) {
//         cookieString = req.headers.cookie || "";
//         clientIp =
//             req.headers["x-forwarded-for"]?.toString().split(",")[0] ||
//             req.socket.remoteAddress ||
//             clientIp;
//         userAgent = req.headers["user-agent"] || userAgent;
//         finalCookies = cookieString;
//     } else {
//         const cookieStore = await cookies();
//         const headersList = await headers();

//         clientIp = headersList.get("x-forwarded-for")?.split(",")[0] || "";
//         userAgent = headersList.get("user-agent") || "";

//         const array = cookieStore.getAll();

//         for (let index = 0; index < array.length; index++) {
//             const element = array[index];
//             finalCookies += `${element.name}=${element.value};`;
//         }

//         finalCookies = finalCookies.slice(0, -1);
//     }

//     const finalClientIp =
//         process.env.NODE_ENV === "development" ? "49.43.32.28" : clientIp;

//     return {
//         withCredentials: true,
//         headers: {
//             "Content-Type": "application/json",
//             Cookie: finalCookies,
//             "X-Forwarded-For": finalClientIp,
//             "User-Agent": userAgent,
//             "Client-Ip": finalClientIp,
//         },
//     };
// }
export async function getAxiosHeader(req?: NextApiRequest) {
    let cookieString: string;
    let finalCookies: string = '';
    let clientIp: string = '0.0.0.0';
    let userAgent: string = 'Unknown';
    let pageUrl: string | string[] = '';
    if (req) {
        cookieString = req.headers.cookie || '';
        clientIp =
            req.headers['cf-connecting-ip']?.toString() ||
            req.headers['x-forwarded-for']?.toString().split(',')[0].trim() ||
            req.socket.remoteAddress ||
            clientIp;
        userAgent = req.headers['user-agent'] || userAgent;
        pageUrl = req.headers['x-real-page'] || '';
    } else {

        const cookieStore = await cookies();
        const headersList = await headers();

        clientIp =
            headersList.get('cf-connecting-ip') ||
            headersList.get('x-forwarded-for')?.split(',')[0].trim() ||
            headersList.get('x-real-ip') ||
            clientIp;
        userAgent = headersList.get('user-agent') || '';

        const array = cookieStore.getAll();

        for (let index = 0; index < array.length; index++) {
            const element = array[index];

            finalCookies += `${element.name}=${element.value};`;
        }

        finalCookies = finalCookies.slice(0, -1);

        pageUrl = headersList.get('x-real-page') || '';
    }

    const finalClientIp =
        process.env.NODE_ENV === "development"
            ? "49.43.33.195"
            : clientIp;

    return {
        withCredentials: true,
        headers: {
            'Content-Type': 'application/json',
            'Cookie': finalCookies,
            'X-Forwarded-For': finalClientIp,
            'User-Agent': userAgent,
            'Client-Ip': finalClientIp,
            'Page-Url': pageUrl
        },
    }
}

export async function getUserAgent() {
    const headersList = await headers();
    return headersList.get("user-agent") || "";
}

export async function getUserId(): Promise<string | undefined> {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get("nsdf");
    if (!userCookie?.value) {
        return undefined;
    }
    return userCookie.value;
}

export async function isDirectAccess(): Promise<boolean> {
    const headersList = await headers();
    const referer = headersList.get("referer") || "";
    const host = headersList.get("host") || "";
    return !referer || !referer.includes(host);
}
