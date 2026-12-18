"use client"
import React from 'react';
import Ripple from "@/components/ui-elements/rippleTouch/Ripple";
import Link from "next/link";

interface Props extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    rippleColor?: string;
    rippleDuration?: number;
    enableRipple?: boolean;
    enableLegacy?: boolean;
    scroll?: boolean;
}

export const ALink = React.forwardRef<HTMLAnchorElement, Props>(
    ({
        href,
        enableLegacy = true, // Set to false to hit the Link component
        scroll,
        enableRipple = true,
        rippleColor,
        rippleDuration,
        onClick,
        children,
        ...props
    }, ref) => {
        // ... (Destructure children for clarity)

        if (enableLegacy) {
            // Path 1: Just a standard <a> tag (for pure non-Next.js internal/external links)
            return (
                <a href={href} ref={ref} onClick={onClick} {...props}>
                    {children}
                    {enableRipple && <Ripple color={rippleColor} duration={rippleDuration} />}
                </a>
            );
        } else {
            // Path 2: Modern Next.js Link (Next.js 13+)
            // The Link component itself renders the <a> tag
            return (
                <Link
                    href={href || ''}
                    prefetch={false}
                    onClick={onClick}
                    scroll={scroll}
                    // IMPORTANT: The ref must be passed to the Link component
                    // and props like className, style, etc., are passed as well.
                    // The Link component handles passing the ref to the underlying <a> element.
                    ref={ref as any} // Use 'as any' if TypeScript complains about ref type
                    {...props}
                >
                    {children}
                    {enableRipple && <Ripple color={rippleColor} duration={rippleDuration} />}
                </Link>
            );
        }
    }
);
