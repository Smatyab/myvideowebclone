"use client"
import React from 'react';

interface Props extends React.HTMLAttributes<HTMLDivElement> {
    textSize?: string;
}

export const Box = React.forwardRef<HTMLDivElement, Props>(
    ({textSize, className, ...props}, ref) => {

        let classCss: string = `${textSize ? textSize + ' ' : ''}`;
        if (className) {
            classCss += className;
        }

        return <div ref={ref} {...(classCss && {className: classCss})} {...props}/>;
    }
);

Box.displayName = 'Box';
