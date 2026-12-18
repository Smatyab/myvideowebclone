"use client"
import React from 'react';

interface Props extends React.ThHTMLAttributes<HTMLTableHeaderCellElement> {
}

export const Th = React.forwardRef<HTMLTableHeaderCellElement, Props>(
    ({...props}, ref) => {
        return <th ref={ref} {...props}/>;
    }
);

Th.displayName = 'Th';
