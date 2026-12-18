import Cookies from "js-cookie";
import { decryptData, encryptData } from "@/services/aes-crypto";

type CookieAttributes = {
    expires?: number | Date;
    path?: string;
    domain?: string;
    secure?: boolean;
    sameSite?: "strict" | "lax" | "none";
};

// export function getSession(): string {
//     return decryptData(Cookies.get('_nsdf'));
// }
export function getSession(): string {
    return decryptData(Cookies.get('nsdf'));
}
// export function getUid(): string {
//     return decryptData(Cookies.get('uid'));
// } 

export function getCC(): string {
    return decryptData(Cookies.get('cc'), "USD");
}

export function isPremium(): boolean {
    const premium: string = decryptData(Cookies.get('_pmf'));
    if (premium) {
        return premium === '1';
    }
    return false;
}

// export function setSession(val: string): void {
//     const expirationDate = new Date();
//     expirationDate.setDate(expirationDate.getDate() + 30);

//     const cookieOptions = {
//         expires: expirationDate,
//     };

//     if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
//         Object.assign(cookieOptions, {
//             domain: ".myvideoinvites.com",
//         });
//     }

//     Cookies.set(
//         "_nsdf",
//         encryptData(val),
//         cookieOptions
//     );
// }
// export function setSession(val: string): void {
//     const expirationDate = new Date();
//     expirationDate.setDate(expirationDate.getDate() + 30);

//     const cookieOptions = {
//         expires: expirationDate,
//     };

//     if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
//         Object.assign(cookieOptions, {
//             domain: ".myvideoinvites.com",
//         });
//     }

//     Cookies.set(
//         "",
//         encryptData(val),
//         cookieOptions
//     );
// }

export function setPremium(val: string): void {
    const cookieOptions: CookieAttributes = {};

    if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
        cookieOptions.domain = ".myvideoinvites.com";
    }

    Cookies.set(
        "_pmf",
        encryptData(val),
        cookieOptions
    );
}

export function setDomainAuth(): void {

    const cookieOptions: CookieAttributes = {};

    if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
        cookieOptions.domain = ".myvideoinvites.com";
    }
    // loadFingerprint();
    // Cookies.set(
    //     "_aky",
    //     encryptData("qwfsegxdhbxfjhncf"),
    //     cookieOptions
    // );
}

// export function removeSession(): void {
//     const cookieOptions: CookieAttributes = {};
//     if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
//         cookieOptions.domain = ".myvideoinvites.com";
//     }

//     Cookies.remove('_nsdf', cookieOptions);
//     Cookies.remove('_pmf', cookieOptions);
//     Cookies.remove('_uid', cookieOptions); // use for save draft 
// }

export function removeSession(): void {
    Cookies.remove('nsdf');
    Cookies.remove('dvi');
    Cookies.remove('_pmf');
    const cookieOptions: Cookies.CookieAttributes = {
        secure: true
    };

    if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
        cookieOptions.domain = ".myvideoinvites.com";
    }

    Cookies.remove('nsdf', cookieOptions);
    Cookies.remove('dvi', cookieOptions);
    Cookies.remove('_pmf', cookieOptions);
    Cookies.remove('_uid', cookieOptions);
}

export function setCC(val: string): void {
    Cookies.set('cc', encryptData(val));
}

export function setCookieVal(key: string, val: string, expDate?: boolean): void {
    if (key.startsWith('_dif')) {
        return;
    }

    if (expDate) {
        const expirationDate = new Date();
        expirationDate.setDate(expirationDate.getDate() + 30);

        const cookieOptions = {
            expires: expirationDate,
            secure: true
        };
        Cookies.set(key, encryptData(val), cookieOptions);
    } else {
        Cookies.set(key, encryptData(val));
    }

}

export function removeCookie(key: string): void {
    // Cookies.remove(key);
}

export function getCookieVal(key: string, defaultVal?: string | undefined): string | undefined {
    return decryptData(Cookies.get(key), defaultVal) || defaultVal;
}

export function getCookieValWithoutDec(key: string, defaultVal?: string | undefined): string | undefined {
    return Cookies.get(key) || defaultVal;
}



export function setCookieValWithoutEnc(key: string, value: string, expDate?: boolean): void {
    // Cookies.set(key, value);
    const cookieOptions: Cookies.CookieAttributes = {
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    };

    if (expDate) {
        const expirationDate = new Date();
        expirationDate.setDate(expirationDate.getDate() + 30);
        cookieOptions.expires = expirationDate;
    }

    if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
        cookieOptions.domain = ".myvideoinvites.com";
    }

    Cookies.set(key, value, cookieOptions);

}


export function setFbp(value: string): void {
    let ca = Cookies.get("_caid");
    if (!ca || ca === "undefined") {

        const expirationDate = new Date();
        expirationDate.setDate(expirationDate.getDate() + 90);

        const cookieOptions = {
            expires: expirationDate,
        };

        if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
            Object.assign(cookieOptions, {
                domain: ".myvideoinvites.com",
            });
        }

        Cookies.set("_caid", value, cookieOptions);
    }
}

export function setFbclid(value: string): void {
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 7);

    const cookieOptions = {
        expires: expirationDate,
    };

    if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
        Object.assign(cookieOptions, {
            domain: ".myvideoinvites.com",
        });
    }

    Cookies.set(
        "_fbclid",
        value,
        cookieOptions
    );
}

export function setGclid(value: string): void {
    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + 7);

    const cookieOptions = {
        expires: expirationDate,
    };

    if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
        Object.assign(cookieOptions, {
            domain: ".myvideoinvites.com",
        });
    }

    Cookies.set(
        "_gclid",
        value,
        cookieOptions
    );
}

// export function setToken(val: string): void {
//     const cookieOptions: CookieAttributes = {};

//     if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
//         cookieOptions.domain = ".myvideoinvites.com";
//     }

//     Cookies.set(
//         "_nsdf",
//         encryptData(val),
//         cookieOptions
//     );
// }

export function setToken(val: string): void {
    const cookieOptions: CookieAttributes = {
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        expires: 30 // 30 days
    };

    if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
        cookieOptions.domain = ".myvideoinvites.com";
    }

    Cookies.set(
        "nsdf",
        encryptData(val),
        cookieOptions
    );
}

export const getCookies = (key: string, defaultVal: string = ""): string => getCookieVal(key, defaultVal) || defaultVal || "";
export const setCookies = (key: string, val: string, expDate?: boolean): void => setCookieVal(key, val, expDate);
export const getSessionVal = (key: string, defaultVal: string = ""): string => getCookieVal(key, defaultVal) || defaultVal || "";

// export function setUid(val: string): void {
//     const expirationDate = new Date();
//     expirationDate.setDate(expirationDate.getDate() + 30);

//     const cookieOptions: CookieAttributes = {
//         expires: expirationDate,
//     };

//     if (process.env.NEXT_PUBLIC_NODE_ENV === "production") {
//         cookieOptions.domain = ".myvideoinvites.com";
//     }

//     Cookies.set(
//         "uid",
//         encryptData(val),
//         cookieOptions
//     );
// }
