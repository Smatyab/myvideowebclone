"use client"
import React from 'react';

interface Props extends React.HTMLAttributes<HTMLDivElement> {

}

export const Divider = React.forwardRef<HTMLDivElement, Props>(
    ({...props}, ref) => {
        return <div ref={ref} {...props}/>;
    }
);

Divider.displayName = 'Divider';
