"use client"
import React from 'react';

interface Props extends React.HTMLAttributes<HTMLTableSectionElement> {
}

export const TBody = React.forwardRef<HTMLTableSectionElement, Props>(
    ({...props}, ref) => {
        return <tbody ref={ref} {...props}/>;
    }
);

TBody.displayName = 'TBody';
