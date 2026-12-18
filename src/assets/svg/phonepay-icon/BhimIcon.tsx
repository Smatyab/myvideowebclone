import { SvgProps } from "@/interface/iSvgProps";

export const BhimIcon = ({ svgProps }: { svgProps?: SvgProps }) => (
    <svg
        width={svgProps?.width || 20}
        height={svgProps?.height || 20}
        viewBox="0 0 24 24"
        fill="#00833e"
        className={svgProps?.className}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M6 4h4l4 8-4 8H6l4-8-4-8zm8 0h4l4 8-4 8h-4l4-8-4-8z" />
    </svg>
);
