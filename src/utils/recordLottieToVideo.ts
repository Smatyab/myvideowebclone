"use client";

import { LottieJSON } from "@/interface/iLottieJson";

export async function recordLottieToVideo(animationData: LottieJSON): Promise<Blob> {
    const lottie = await import("lottie-web");

    const fr = Math.max(1, animationData.fr || 30);
    const ip = animationData.ip ?? 0;
    const op = animationData.op ?? 90;
    const totalFrames = Math.max(1, op - ip);
    const durationSec = totalFrames / fr;
    const w = animationData.w || 1080;
    const h = animationData.h || 1920;

    const container = document.createElement("div");
    container.style.cssText = `
      position:fixed;
      left:0;
      top:0;
      width:${w}px;
      height:${h}px;
      opacity:0.01;
      pointer-events:none;
      z-index:9999;
      overflow:hidden;
    `;
    document.body.appendChild(container);

    const deepSanitize = (obj: any) => {
        if (!obj || typeof obj !== 'object') return;
        if (Array.isArray(obj)) {
            obj.forEach(deepSanitize);
        } else {
            if (obj.layers) {
                obj.layers = obj.layers.filter((l: any) => l.ty !== 15);
            }
            Object.values(obj).forEach(deepSanitize);
        }
    };

    return new Promise((resolve, reject) => {
        const sanitizedData = JSON.parse(JSON.stringify(animationData));
        deepSanitize(sanitizedData);

        const animation = lottie.default.loadAnimation({
            container,
            renderer: "canvas",
            loop: false,
            autoplay: false,
            animationData: sanitizedData,
        });

        const canvas = container.querySelector("canvas");
        if (!canvas) {
            animation.destroy();
            document.body.removeChild(container);
            reject(new Error("Canvas not found"));
            return;
        }

        const stream = canvas.captureStream(fr);
        const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
            ? "video/webm;codecs=vp9"
            : "video/webm";

        const recorder = new MediaRecorder(stream, {
            mimeType,
            videoBitsPerSecond: 8_000_000,
        });

        const chunks: Blob[] = [];
        recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
        recorder.onerror = () => cleanup(new Error("MediaRecorder error"));

        const cleanup = (err?: Error) => {
            animation.destroy();
            document.body.removeChild(container);
            if (err) reject(err);
            else resolve(new Blob(chunks, { type: mimeType }));
        };

        // Wait for animation DOM + fonts + images to be ready
        animation.addEventListener("DOMLoaded", () => {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    recorder.start();
                    animation.goToAndPlay(ip, true);

                    // Stop recording AFTER full animation duration + buffer
                    setTimeout(() => {
                        if (recorder.state === "recording") {
                            recorder.stop();
                        }
                    }, (durationSec + 0.5) * 1000);
                });
            });
        });
    });
}
