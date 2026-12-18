"use client"
import React from 'react';

interface Props extends React.HTMLAttributes<HTMLSpanElement> {
}

export const Span = React.forwardRef<HTMLSpanElement, Props>(
    ({...props}, ref) => {
        return (
            <span ref={ref} {...props}>
                {props.children}
            </span>
        );
    }
);

Span.displayName = 'Span';
