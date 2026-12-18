declare global {
    interface Window {
        ReactNativeWebView?: {
            postMessage: (message: string) => void;
        };
        dataLayer: Record<string, any>[];
    }
}
declare module '*.css';

export { };