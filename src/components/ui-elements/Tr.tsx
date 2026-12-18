"use client"
import React from 'react';

interface Props extends React.HTMLAttributes<HTMLTableRowElement> {
}

export const Tr = React.forwardRef<HTMLTableRowElement, Props>(
    ({...props}, ref) => {
        return <tr ref={ref} {...props}/>;
    }
);

Tr.displayName = 'Tr';
