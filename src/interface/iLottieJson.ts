export interface LottieAsset {
  id: string;
  w?: number;
  h?: number;
  u?: string;
  p?: string;
  e?: number;
}

export interface LottieFont {
  fName: string;
  fFamily: string;
  fStyle: string;
  ascent?: number;
  origin?: number;
  fPath?: string;
  fClass?: string;
}

export interface LottieLayer {
  ddd?: number;
  ind?: number;
  ty: number; // 5 = Text, 2 = Image
  nm?: string;
  refId?: string; // Links to asset id for images
  t?: {
    d: {
      k: Array<{
        s: {
          t: string; // The actual text
          f?: string;
          s?: number;
          j?: number;
          tr?: number;
          lh?: number;
          ls?: number;
          fc?: number[];
        };
        t?: number;
      }>;
    };
  };
  [key: string]: any;
}

export interface LottieJSON {
  v: string;
  fr: number;
  ip: number;
  op: number;
  w: number;
  h: number;
  nm: string;
  ddd: number;
  assets: LottieAsset[];
  layers: LottieLayer[];
  fonts?: {
    list: LottieFont[];
  };
  [key: string]: any;
}

export interface ZipEntry {
  path: string;
  isDir: boolean;
}

export interface EditableLayer {
  id: string;
  name: string;
  type: "text" | "image";
  value: string;
  originalValue: string;
  refId?: string;
  templateKey?: string;
  lottieFontName?: string;
  templateFontFile?: string;
  imageCoverShape?: "ellipse" | "rect";
  layerSize?: { w: number; h: number };
}

export interface LottiePlaybackStats {
  fps: number;
  targetFps: number;
  currentFrame: number;
  totalFrames: number;
  isPlaying: boolean;
}
