"use client"
import React from 'react';
import { getFontSizeCss } from "../../styles/font-size";

interface Props extends React.HTMLAttributes<HTMLParagraphElement | HTMLHeadingElement> {
    variant?: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    textSize?: string;
}

export const Typography = React.forwardRef<HTMLParagraphElement | HTMLHeadingElement, Props>(
    ({ variant: Component = 'p', className, textSize, ...props }, ref) => {
        const sizeClass = textSize || getFontSizeCss(Component + '_size');
        const finalClassName = className ? `${sizeClass} ${className}` : sizeClass;
        
        return (
            <Component ref={ref}
                className={finalClassName}{...props}>
                {props.children}
            </Component>
        );
    }
);

Typography.displayName = 'Typography';
