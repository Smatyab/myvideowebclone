"use client"
import React from 'react';

interface Props extends React.HTMLAttributes<HTMLUListElement> {
    component?: 'ul';
}

export const Ul = React.forwardRef<HTMLUListElement, Props>(
    ({component: Component = 'ul', ...props}, ref) => {
        return <Component ref={ref} {...props}/>;
    }
);

Ul.displayName = 'Ul';
