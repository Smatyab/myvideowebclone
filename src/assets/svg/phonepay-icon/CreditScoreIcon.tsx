import { SvgProps } from "@/interface/iSvgProps";

export const CreditScoreIcon = ({ svgProps }: { svgProps?: SvgProps }) => {
    let width = 24;
    let height = 24;
    let color = "currentColor";
    let style: React.CSSProperties | undefined = undefined;
    let className: string | undefined = undefined;

    if (svgProps) {
        if (svgProps.width) {
            width = svgProps.width;
        }
        if (svgProps.height) {
            height = svgProps.height;
        }
        if (svgProps.color) {
            color = svgProps.color;
        }
        if (svgProps.style) {
            style = svgProps.style;
        }
        if (svgProps.className) {
            className = svgProps.className;
        }
    }

    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={width} height={height} className={className}
            style={style} fill={color}>
            <path
                d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h5v-2H4v-6h18V6c0-1.11-.89-2-2-2m0 4H4V6h16zm-5.07 11.17-2.83-2.83-1.41 1.41L14.93 22 22 14.93l-1.41-1.41z"></path>
        </svg>
    );
};