
export function isMobileDevice(userAgent: string | undefined = undefined): boolean {
    if (typeof window !== "undefined") {
        const userAgent = typeof window.navigator === "undefined" ? "" : navigator.userAgent;
        const isMobileUserAgent = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(userAgent);
        const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
        return isMobileUserAgent || isTouchDevice;
    } else if (userAgent) {
        return /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(userAgent);
    }
    return false;
}

export const isReactNative = () => {
    return !!(typeof window !== "undefined" && window.ReactNativeWebView &&
        typeof window.ReactNativeWebView.postMessage === "function");
}

export const sendToNative = (payload: {}) => {
    if (isReactNative()) {
        window.ReactNativeWebView?.postMessage(
            JSON.stringify(payload)
        );
        return true;
    }
    return false;
};

export function separateTemplateColumns<T>(array: T[], columns: number): T[][] {
    const columnsArray: T[][] = Array.from({ length: columns }, () => []);
    array.forEach((image: T, index: number): void => {
        const columnIndex: number = index % columns;
        columnsArray[columnIndex].push(image);
    });
    return columnsArray;
}

export function base64ToUrlSafe(base64: string) {
    return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function base64UrlToBase64(base64Url: string) {
    return base64Url.replace(/-/g, "+").replace(/_/g, "/");
}

export function addBase64Padding(base64: string) {
    while (base64.length % 4 !== 0) {
        base64 += "=";
    }
    return base64;
}

export function isProductionBuild(): boolean {
    return process.env.NEXT_PUBLIC_NODE_ENV == "production";
}

export function isDevMode(): boolean {
    return process.env.NEXT_PUBLIC_NODE_ENV == "development";
}

export const getApiUrl = (): string => {
    return process.env.NEXT_PUBLIC_API_URL || "";
}

export const getAssetUrl = (): string => {
    return process.env.NEXT_PUBLIC_ASSETS_URL || "";
}

export const getPublicDomain = (): string => {
    return process.env.NEXT_PUBLIC_DOMAIN_BASE || "";
}

export const getEditorLink = (): string => {
    return process.env.NEXT_PUBLIC_EDITOR || "";
}

export const getAppUrl = (): string => {
    return process.env.NEXT_PUBLIC_APP_URL || "";
}

/** Support line (E.164) for `tel:` links — same number as Contact Us. */
export const CONTACT_SUPPORT_TEL = "tel:+919274578205";

export const handleClickWhatsapp = (): string => {
    const phoneNumber = "9274578205";
    const message = "Hello, I want to create an invitation video.";

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
};

export const handleCustomOrderWhatsapp = (): string => {
    const phoneNumber = "9274578205";
    const message = "Hello, I want to place a custom order.";

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
};

export const handleSupportWhatsapp = (): string => {
    const phoneNumber = "8160948207";
    const message = "Hello, I need support.";

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
};

export const handleEmailClick = (): string => {
    // return `https://mail.google.com/mail/?view=cm&fs=1&to=infiappsolution@gmail.com`;
    return `https://mail.google.com/mail/?view=cm&fs=1&to=support@myvideoinvites.com`;
};

export const checkIsMobileOrTablet = (): boolean => isMobileDevice();

export const isIOSDevice = (): boolean => {
    if (typeof window === "undefined") return false;
    return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
};

export const getPublicAssetPath = (path: string): string => {
    if (!path) return "";
    return path.startsWith("/") ? path : `/${path}`;
};