import { SvgProps } from "@/interface/iSvgProps";

export const PlayStoreIcon = ({ svgProps }: { svgProps?: SvgProps }) => {
    let width = 32;
    let height = 32;
    let className: string | undefined = undefined;
    let style: React.CSSProperties | undefined = undefined;

    if (svgProps) {
        if (svgProps.width) width = svgProps.width;
        if (svgProps.height) height = svgProps.height;
        if (svgProps.className) className = svgProps.className;
        if (svgProps.style) style = svgProps.style;
    }

    return (
        <svg
            width={width}
            height={height}
            className={className}
            style={style}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Left / back — cyan-blue */}
            <path
                d="M1.22 0C.89.08.7.46.7.96v22.08c0 .5.19.88.52.96l.15.02L13.93 12v-.15L1.37-.02 1.22 0z"
                fill="#5BC9F4"
            />
            {/* Right tip — yellow */}
            <path
                d="M18.03 16.2l-4.1-4.05v-.3l4.1-4.05.09.05 4.85 2.76c1.39.79 1.39 2.07 0 2.86l-4.85 2.76-.09.07z"
                fill="#FFD400"
            />
            {/* Bottom — red */}
            <path
                d="M18.12 16.13L13.93 12 1.22 24c.46.49 1.21.55 2.06.07l14.84-7.94z"
                fill="#FF3333"
            />
            {/* Top — green */}
            <path
                d="M18.12 7.87L3.28.93C2.43.45 1.68.51 1.22 1L13.93 12l4.19-4.13z"
                fill="#48FF48"
            />
        </svg>
    );
};