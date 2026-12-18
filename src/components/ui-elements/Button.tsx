"use client"
import React from 'react';
import Ripple from "@/components/ui-elements/rippleTouch/Ripple";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    enableRipple?: boolean;
    rippleColor?: string;
    rippleDuration?: number;
}

export const Button = React.forwardRef<HTMLButtonElement, Props>(
    ({ enableRipple = true, rippleColor, rippleDuration, ...props }, ref) => {
        return (
            <button ref={ref} {...props}>
                {props.children}
                {enableRipple && <Ripple color={rippleColor} duration={rippleDuration} />}
            </button>
        );
    }
);

Button.displayName = 'Button';

