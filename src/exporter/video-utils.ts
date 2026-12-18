import { TransformationMatrix } from "mp4-muxer";

export interface VideoResolution {
    width: number;
    height: number;
    res: string;
    label: string;
    fps: FpsOption[];
}

export interface FpsOption {
    value: number;
    label: string;
    encoderConfig: VideoEncoderConfig;
    audioConfig?: {
        codec: 'aac' | 'opus',
        numberOfChannels: number,
        sampleRate: number
    };
    videoOptions: {
        codec: 'avc',
        width: number,
        height: number,
        rotation?: 0 | 90 | 180 | 270 | TransformationMatrix,
        frameRate?: number
    };
}

interface ILabel {
    val: number
    label: string
}

export const $defaultDraftWidth = 720;
export const $defaultDraftSize = { val: $defaultDraftWidth, label: 'HD' };

export async function getSupportedVideoRes(oW: number, oH: number, hasAudio: boolean, sizeRange?: ILabel[], getHighestCodec?: boolean): Promise<VideoResolution[]> {
    return [
        // {
        //     width: 480,
        //     height: 366,
        //     res: "480 x 366 px",
        //     label: "SD",
        //     fps: [
        //         {
        //             value: 60,
        //             label: "60 FPS (Smooth)",
        //             encoderConfig: {
        //                 codec: "avc1.64001e",
        //                 width: 480,
        //                 height: 366,
        //                 framerate: 60,
        //                 bitrate: 2000000,
        //                 latencyMode: "quality",
        //                 avc: {
        //                     format: "avc"
        //                 }
        //             } as any,
        //             audioConfig: {
        //                 codec: "aac",
        //                 sampleRate: 48000,
        //                 numberOfChannels: 2
        //             },
        //             videoOptions: {
        //                 codec: "avc",
        //                 width: 480,
        //                 height: 366,
        //                 frameRate: 60
        //             }
        //         }
        //     ]
        // },
        {
            width: 720,
            height: 550,
            res: "720 x 550 px",
            label: "HD",
            fps: [
                // {
                //     value: 60,
                //     label: "60 FPS (Smooth)",
                //     encoderConfig: {
                //         codec: "avc1.64001e",
                //         width: 720,
                //         height: 550,
                //         framerate: 60,
                //         bitrate: 2000000,
                //         latencyMode: "quality",
                //         avc: {
                //             format: "avc"
                //         }
                //     } as any,
                //     audioConfig: {
                //         codec: "aac",
                //         sampleRate: 48000,
                //         numberOfChannels: 2
                //     },
                //     videoOptions: {
                //         codec: "avc",
                //         width: 720,
                //         height: 550,
                //         frameRate: 60
                //     }
                // }
            ]
        }
    ]
}
