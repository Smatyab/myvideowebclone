"use client"
import React from 'react';

interface Props extends React.LiHTMLAttributes<HTMLLIElement> {
}

export const MenuItem = React.forwardRef<HTMLLIElement, Props>(
    ({style, ...props}, ref) => {
        return <li ref={ref} {...props} style={{listStyleType: 'none', ...style}}/>;
    }
);

MenuItem.displayName = 'MenuItem';
