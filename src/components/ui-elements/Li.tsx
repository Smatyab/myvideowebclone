"use client"
import React from 'react';

interface Props extends React.HTMLAttributes<HTMLLIElement> {
}

export const Li = React.forwardRef<HTMLLIElement, Props>(
    ({...props}, ref) => {
        return <li ref={ref} {...props}/>;
    }
);

Li.displayName = 'Li';
