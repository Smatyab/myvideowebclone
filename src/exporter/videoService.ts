import lottie from 'lottie-web';
import * as Mp4Muxer from 'mp4-muxer';
import { LottieJSON } from '../interface/iLottieJson';
import { FpsOption, VideoResolution } from './video-utils';

// Helper types for WebCodecs
declare class AudioEncoder {
    constructor(init: { output: (chunk: any, meta?: any) => void; error: (e: any) => void });
    configure(config: { codec: string; sampleRate: number; numberOfChannels: number; bitrate?: number }): void;
    encode(data: AudioData): void;
    flush(): Promise<void>;
    close(): void;
    static isConfigSupported(config: any): Promise<any>;
}

declare class AudioData {
    constructor(init: {
        format: string;
        sampleRate: number;
        numberOfFrames: number;
        numberOfChannels: number;
        timestamp: number;
        data: BufferSource;
    });
    close(): void;
    clone(): AudioData;
    duration: number;
    timestamp: number;
}

// Helper: Convert Blob URLs in assets to Base64 to ensure they are embeddable in SVG
const prepareAssetsForExport = async (animData: LottieJSON): Promise<LottieJSON> => {
    const clone = JSON.parse(JSON.stringify(animData)) as LottieJSON;
    if (!clone.assets) return clone;

    const promises = clone.assets.map(async (asset) => {
        if (asset.p && asset.p.startsWith('blob:')) {
            try {
                const response = await fetch(asset.p);
                const blob = await response.blob();
                const base64 = await new Promise<string>((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onloadend = () => resolve(reader.result as string);
                    reader.onerror = reject;
                    reader.readAsDataURL(blob);
                });
                asset.p = base64;
                asset.u = '';
                asset.e = 1;
            } catch (e) {
                // console.warn(`Failed to convert asset ${asset.id} to base64`, e);
            }
        }
    });
    await Promise.all(promises);
    return clone;
};

// Helper: Convert URLs to Base64 Data URIs
const fetchUrlAsBase64 = async (url: string): Promise<string | null> => {
    try {
        const response = await fetch(url);
        if (!response.ok) return null;
        const blob = await response.blob();
        return new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    } catch (e) {
        return null;
    }
};

// Helper: Extract font faces from document styles & Lottie animation data and convert URLs to Base64 Data URIs
const getEmbeddablePageStyles = async (animData?: LottieJSON): Promise<string> => {
    const cssRules: string[] = [];
    const embeddedUrlsMap = new Map<string, string>(); // url -> base64

    const getBase64 = async (url: string): Promise<string | null> => {
        if (!url || url.startsWith('data:')) return url;
        if (embeddedUrlsMap.has(url)) return embeddedUrlsMap.get(url)!;
        const base64 = await fetchUrlAsBase64(url);
        if (base64) {
            embeddedUrlsMap.set(url, base64);
        }
        return base64;
    };

    // 1. Scan document.styleSheets for @font-face rules
    for (let i = 0; i < document.styleSheets.length; i++) {
        const sheet = document.styleSheets[i];
        try {
            if (sheet.href && !sheet.href.startsWith(window.location.origin)) {
                continue;
            }

            const rules = sheet.cssRules;
            if (!rules) continue;

            for (let j = 0; j < rules.length; j++) {
                const rule = rules[j];
                if (rule instanceof CSSFontFaceRule) {
                    const text = rule.cssText;
                    const urlMatch = /url\(['"]?(.*?)['"]?\)/.exec(text);

                    if (urlMatch && urlMatch[1]) {
                        const url = urlMatch[1];

                        if (!url.startsWith('data:')) {
                            const base64 = await getBase64(url);
                            if (base64) {
                                cssRules.push(text.replace(urlMatch[0], `url("${base64}")`));
                            } else {
                                cssRules.push(text);
                            }
                        } else {
                            cssRules.push(text);
                        }
                    } else {
                        cssRules.push(text);
                    }
                }
            }
        } catch (e) {
            // Skip cross-origin stylesheets that block rule access
        }
    }

    // 2. Scan animData.fonts.list for any fonts defined in Lottie JSON
    if (animData?.fonts?.list && Array.isArray(animData.fonts.list)) {
        for (const fontDef of animData.fonts.list) {
            const fontUrl = fontDef.fPath || (fontDef as any).fOrigin;
            const names = new Set<string>();
            if (fontDef.fName) names.add(fontDef.fName.trim());
            if (fontDef.fFamily) names.add(fontDef.fFamily.trim());

            if (fontUrl && typeof fontUrl === 'string') {
                const base64 = await getBase64(fontUrl);
                if (base64) {
                    for (const name of names) {
                        cssRules.push(`
                            @font-face {
                                font-family: '${name}';
                                src: url('${base64}') format('truetype');
                            }
                        `);
                    }
                }
            }
        }
    }

    // 3. Always embed standard public fonts (KrutiDev100 & KAP024) as Base64 fallbacks
    const publicFonts = [
        { name: 'KrutiDev100', url: '/fonts/body/KrutiDev100.TTF' },
        { name: 'KAP024', url: '/fonts/body/KAP024.TTF' }
    ];
    for (const font of publicFonts) {
        const base64 = await getBase64(font.url);
        if (base64) {
            cssRules.push(`
                @font-face {
                    font-family: '${font.name}';
                    src: url('${base64}') format('truetype');
                }
            `);
        }
    }

    return cssRules.join('\n');
};

export const exportLottieToVideo = async (
    animationData: LottieJSON,
    audioFile: File | null = null,
    videoRes?: VideoResolution | null,
    cancelRef?: { cancelled: boolean } | null,
    onProgress?: (progress: number) => void
): Promise<void> => {
    if (!('VideoEncoder' in window)) {
        throw new Error("WebCodecs (VideoEncoder) is not supported. Please use a secure connection (HTTPS or localhost) and a compatible browser.");
    }
    const processedData = await prepareAssetsForExport(animationData);
    await document.fonts.ready;

    // Pre-calculate embedded CSS for fonts
    const fontCSS = await getEmbeddablePageStyles(processedData);

    return new Promise(async (resolve, reject) => {
        let anim: any = null;
        let container: HTMLDivElement | null = null;
        let audioContext: AudioContext | null = null;
        let canvas: HTMLCanvasElement | null = null;

        try {
            // 1. Setup Dimensions & Props
            const rawW = processedData.w || 1080;
            const rawH = processedData.h || 1080;
            let w: number;
            let h: number;
            let fps: number;

            const fpsOption = videoRes?.fps?.[0];
            if (fpsOption) {
                w = fpsOption.videoOptions.width % 2 === 0 ? fpsOption.videoOptions.width : fpsOption.videoOptions.width + 1;
                h = fpsOption.videoOptions.height % 2 === 0 ? fpsOption.videoOptions.height : fpsOption.videoOptions.height + 1;
                fps = fpsOption.value;
            } else {
                const maxDim = Math.max(rawW, rawH);
                const targetMaxDimension = 1080;
                const scale = targetMaxDimension / maxDim;
                const scaledW = Math.round(rawW * scale);
                const scaledH = Math.round(rawH * scale);
                w = scaledW % 2 === 0 ? scaledW : scaledW + 1;
                h = scaledH % 2 === 0 ? scaledH : scaledH + 1;
                fps = processedData.fr || 30;
            }

            // 2. Prepare Audio
            let audioBuffer: AudioBuffer | null = null;
            if (audioFile) {
                try {
                    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
                    const arrayBuffer = await audioFile.arrayBuffer();
                    audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
                } catch (e) {
                    // console.warn("Audio decoding failed", e);
                }
            }
            // let audioBuffer: AudioBuffer | null = null;
            // if (audioUrl) {
            //     try {
            //         audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
            //         const res = await fetch(audioUrl);
            //         const arrayBuffer = await res.arrayBuffer();
            //         audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
            //     } catch (e) {
            //         console.warn("Audio decoding failed", e);
            //     }
            // }


            // Pre-inject embedded font CSS into document.head BEFORE lottie.loadAnimation so lottie-web measures exact font metrics
            let globalExportStyle = document.getElementById('exported-global-styles') as HTMLStyleElement | null;
            if (!globalExportStyle) {
                globalExportStyle = document.createElement('style');
                globalExportStyle.id = 'exported-global-styles';
                document.head.appendChild(globalExportStyle);
            }
            globalExportStyle.textContent = fontCSS;
            try {
                await document.fonts.ready;
            } catch (e) {}

            // 3. Setup SVG Container
            container = document.createElement('div');
            Object.assign(container.style, {
                width: `${w}px`,
                height: `${h}px`,
                position: 'fixed',
                top: '0',
                left: '0',
                visibility: 'hidden', // Hide from user view
                zIndex: '-9999',
                overflow: 'hidden'
            });
            document.body.appendChild(container);

            // 4. Load Lottie (SVG Renderer)
            anim = lottie.loadAnimation({
                container: container,
                renderer: 'svg',
                loop: false,
                autoplay: false,
                animationData: processedData,
                rendererSettings: {
                    preserveAspectRatio: 'xMidYMid meet',
                }
            });

            // Disable built-in audio handling in lottie-web for export
            (anim as any).audio = null;

            await new Promise<void>((res) => {
                if (anim.isLoaded) res();
                else anim.addEventListener('DOMLoaded', () => res());
            });

            // 5. Setup Muxer
            const muxer = new Mp4Muxer.Muxer({
                target: new Mp4Muxer.ArrayBufferTarget(),
                video: { codec: 'avc', width: w, height: h },
                audio: audioBuffer ? {
                    codec: 'aac',
                    numberOfChannels: audioBuffer.numberOfChannels,
                    sampleRate: audioBuffer.sampleRate
                } : undefined,
                fastStart: 'in-memory',
            });

            // 6. Audio Encoding (if exists)
            const totalFrames = anim.totalFrames;
            const startFrame = anim.firstFrame;
            const durationPerFrameMicroseconds = 1e6 / fps;
            const videoDurationSeconds = totalFrames / fps;

            if (audioBuffer) {
                const audioEncoder = new AudioEncoder({
                    output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
                    error: (e) => console.error("AudioEncoder error", e)
                });

                audioEncoder.configure({
                    codec: 'mp4a.40.2',
                    sampleRate: audioBuffer.sampleRate,
                    numberOfChannels: audioBuffer.numberOfChannels,
                    bitrate: 128_000,
                });

                const maxSamples = Math.floor(Math.min(audioBuffer.duration, videoDurationSeconds) * audioBuffer.sampleRate);
                const dataLength = maxSamples;
                const samplesPerChunk = audioBuffer.sampleRate;

                for (let offset = 0; offset < dataLength; offset += samplesPerChunk) {
                    const size = Math.min(samplesPerChunk, dataLength - offset);
                    const timestamp = (offset / audioBuffer.sampleRate) * 1e6;

                    // const planarBuffer = new Float32Array(size * audioBuffer.numberOfChannels);
                    // for (let ch = 0; ch < audioBuffer.numberOfChannels; ch++) {
                    //     const channelData = audioBuffer.getChannelData(ch);
                    //     for (let i = 0; i < size; i++) {
                    //         planarBuffer[ch * size + i] = channelData[offset + i];
                    //     }
                    // }

                    const interleaved = new Float32Array(size * audioBuffer.numberOfChannels);
                    for (let i = 0; i < size; i++) {
                        for (let ch = 0; ch < audioBuffer.numberOfChannels; ch++) {
                            interleaved[i * audioBuffer.numberOfChannels + ch] =
                                audioBuffer.getChannelData(ch)[offset + i];
                        }
                    }
                    const audioData = new AudioData({
                        //format: 'f32-planar',
                        format: 'f32',
                        sampleRate: audioBuffer.sampleRate,
                        numberOfFrames: size,
                        numberOfChannels: audioBuffer.numberOfChannels,
                        timestamp: timestamp,
                        data: interleaved
                    });

                    audioEncoder.encode(audioData);
                    audioData.close();
                }
                await audioEncoder.flush();
            }

            // 7. Setup Video Encoder
            const videoEncoder = new VideoEncoder({
                output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
                error: (e) => {
                    // console.error("VideoEncoder error:", e);
                    reject(e);
                }
            });

            const fpsOptionConfig = videoRes?.fps?.[0];
            if (fpsOptionConfig) {
                videoEncoder.configure({
                    ...fpsOptionConfig.encoderConfig,
                    width: w,
                    height: h,
                } as any);
            } else {
                let bitrate = 6_000_000;
                const targetMaxDimension = videoRes ? Math.max(videoRes.width, videoRes.height) : 1080;
                if (targetMaxDimension <= 854) bitrate = 2_000_000;
                else if (targetMaxDimension <= 1280) bitrate = 4_000_000;
                else if (targetMaxDimension <= 1920) bitrate = 6_000_000;
                else if (targetMaxDimension <= 2560) bitrate = 10_000_000;
                else bitrate = 16_000_000;

                videoEncoder.configure({
                    codec: 'avc1.4d002a',
                    width: w,
                    height: h,
                    bitrate: 6_000_000,
                    framerate: fps,
                });
            }

            // 8. Prepare Canvas for drawing SVG images
            canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d', { willReadFrequently: true, alpha: false });
            if (!ctx) throw new Error("Canvas context failed");

            // 9. Frame Loop
            for (let i = 0; i < totalFrames; i++) {
                if (cancelRef?.cancelled) {
                    if (container && document.body.contains(container)) document.body.removeChild(container);
                    if (anim) anim.destroy();
                    if (audioContext) audioContext.close();
                    resolve();
                    return;
                }
                if (onProgress) {
                    const p = Math.round(((i) / totalFrames) * 100);
                    onProgress(p);
                }
                const currentFrame = startFrame + i;

                // Render SVG at frame
                anim.goToAndStop(currentFrame, true);

                // Get SVG String
                const svgElement = container.querySelector('svg');
                if (svgElement) {
                    // Ensure dimensions
                    svgElement.setAttribute('width', String(w));
                    svgElement.setAttribute('height', String(h));

                    // Inject styles if not present
                    let styleEl = svgElement.querySelector('#exported-styles');
                    if (!styleEl) {
                        styleEl = document.createElement('style');
                        styleEl.id = 'exported-styles';
                        // Append to top of SVG to ensure it's available
                        svgElement.insertBefore(styleEl, svgElement.firstChild);
                    }
                    // Always update in case of dynamic changes (though fonts usually static)
                    if (styleEl.textContent !== fontCSS) {
                        styleEl.textContent = fontCSS;
                    }

                    // Serialize
                    const xml = new XMLSerializer().serializeToString(svgElement);
                    const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
                    const url = URL.createObjectURL(svgBlob);

                    // Load into Image
                    await new Promise<void>((resImg, rejImg) => {
                        const img = new Image();
                        img.onload = () => {
                            // Draw to canvas
                            if (ctx) {
                                ctx.fillStyle = '#000000';
                                ctx.fillRect(0, 0, w, h);
                                ctx.drawImage(img, 0, 0, w, h);
                            }
                            URL.revokeObjectURL(url);
                            resImg();
                        };
                        img.onerror = (e) => {
                            // console.error("Frame load error", e);
                            URL.revokeObjectURL(url);
                            resImg(); // Skip frame rather than crash
                        };
                        img.src = url;
                    });
                }

                // Encode Frame
                const frame = new VideoFrame(canvas, {
                    timestamp: i * durationPerFrameMicroseconds,
                    duration: durationPerFrameMicroseconds
                });

                const keyFrame = i % (Math.ceil(fps * 2)) === 0;
                videoEncoder.encode(frame, { keyFrame });
                frame.close();

                // Yield for UI updates
                await new Promise(r => setTimeout(r, 0));
            }

            if (onProgress) onProgress(100);

            // 10. Finish
            await videoEncoder.flush();
            muxer.finalize();

            const { buffer } = muxer.target;
            const blob = new Blob([buffer], { type: 'video/mp4' });

            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${processedData.nm || 'animation'}.mp4`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            const cleanGlobalStyle = () => {
                const el = document.getElementById('exported-global-styles');
                if (el && document.head.contains(el)) document.head.removeChild(el);
            };

            if (container && document.body.contains(container)) document.body.removeChild(container);
            if (anim) anim.destroy();
            if (audioContext) audioContext.close();
            cleanGlobalStyle();

            resolve();

        } catch (e) {
            const cleanGlobalStyle = () => {
                const el = document.getElementById('exported-global-styles');
                if (el && document.head.contains(el)) document.head.removeChild(el);
            };

            if (container && document.body.contains(container)) document.body.removeChild(container);
            if (anim) anim.destroy();
            if (audioContext) audioContext.close();
            cleanGlobalStyle();

            reject(e);
        }
    });
};
