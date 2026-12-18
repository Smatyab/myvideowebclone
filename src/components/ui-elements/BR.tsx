"use client"
import React from 'react';

interface Props extends React.HTMLAttributes<HTMLBRElement> {
}

export const BR = React.forwardRef<HTMLBRElement, Props>(
    ({...props}, ref) => {
        return <br ref={ref} {...props}/>;
    }
);

BR.displayName = 'BR';
