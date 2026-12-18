"use client"
import React from 'react';

interface Props extends React.TdHTMLAttributes<HTMLTableDataCellElement> {
}

export const Td = React.forwardRef<HTMLTableDataCellElement, Props>(
    ({...props}, ref) => {
        return <td ref={ref} {...props}/>;
    }
);

Td.displayName = 'Td';
