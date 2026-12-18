"use client";


export default function GlobalLoader() {
    return (
        <div
            id="loader-ly"
            className="fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-3 bg-black/40 backdrop-blur-[2px]"
            style={{ display: "none" }}
            role="status"
            aria-live="polite"
            aria-label="Loading"
        >
            <div className="h-11 w-11 rounded-full border-[3px] border-white/30 border-t-white animate-spin" />
            <span className="text-sm font-medium text-white drop-shadow-sm">Please wait…</span>
        </div>
    );
}
