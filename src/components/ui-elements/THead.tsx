"use client"
import React from 'react';

interface Props extends React.HTMLAttributes<HTMLTableSectionElement> {
}

export const THead = React.forwardRef<HTMLTableSectionElement, Props>(
    ({...props}, ref) => {
        return <thead ref={ref} {...props}/>;
    }
);

THead.displayName = 'THead';
