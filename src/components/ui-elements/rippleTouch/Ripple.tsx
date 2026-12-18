"use client"
import React,{ MouseEvent,useLayoutEffect,useState } from "react";

interface RippleProps {
    duration?: number;
    color?: string;
}

interface Ripple {
    x: number;
    y: number;
    size: number;
}

const useDebouncedRippleCleanUp = (
    rippleCount: number,
    duration: number,
    cleanUpFunction: () => void
): void => {
    useLayoutEffect(() => {
        let bounce: NodeJS.Timeout | null = null;
        if (rippleCount > 0) {
            bounce = setTimeout((): void => {
                cleanUpFunction();
                if (bounce) clearTimeout(bounce);
            }, duration);
        }

        return (): void => {
            if (bounce) clearTimeout(bounce);
        };
    }, [rippleCount, duration, cleanUpFunction]);
};

const Ripple: React.FC<RippleProps> = (props: RippleProps) => {
    const { duration = 850, color = "#818181" } = props;
    const [rippleArray, setRippleArray] = useState<Ripple[]>([]);

    useDebouncedRippleCleanUp(rippleArray.length, duration, (): void => {
        setRippleArray([]);
    });

    const addRipple = (event: MouseEvent<HTMLDivElement>): void => {
        const rippleContainer: DOMRect = event.currentTarget.getBoundingClientRect();
        const size: number = rippleContainer.width > rippleContainer.height
            ? rippleContainer.width
            : rippleContainer.height;
        const x: number = event.clientX - rippleContainer.x - size / 2;
        const y: number = event.clientY - rippleContainer.y - size / 2;
        const newRipple: Ripple = {
            x,
            y,
            size,
        };

        setRippleArray((prevState: Ripple[]) => [...prevState, newRipple]);
    };

    // return (
    //     <Box
    //         className={'absolute inset-0 overflow-hidden'}
    //         style={{
    //             border: "inherit",
    //             borderRadius: "inherit"
    //         }}
    //         onMouseDown={addRipple}>
    //
    //         {rippleArray.length > 0 &&
    //             rippleArray.map((ripple: Ripple, index: number) => (
    //                 <Span
    //                     key={"span" + index}
    //                     style={{
    //                         transform: 'scale(0)',
    //                         borderRadius: '100%',
    //                         position: 'absolute',
    //                         opacity: 0.75,
    //                         animationName:'ripple',
    //                         animationDuration: `${duration}ms`,
    //                         backgroundColor: color,
    //                         top: ripple.y,
    //                         left: ripple.x,
    //                         width: ripple.size,
    //                         height: ripple.size,
    //                         maxWidth: "inherit",
    //                         maxHeight: "inherit"
    //                     }}
    //                 />
    //             ))}
    //     </Box>
    // );

    return <></>;
};

export default Ripple;
