"use client"
import React from 'react';

interface Props extends React.LabelHTMLAttributes<HTMLLabelElement> {
}

export const Label = React.forwardRef<HTMLLabelElement, Props>(
    ({htmlFor, style, children, ...props}, ref) => {
        return (
            <label
                ref={ref}
                htmlFor={htmlFor}
                {...props}
                style={{fontWeight: 500, fontSize: '14px', marginBottom: '8px', color: '#A5AAB5', ...style}}>
                {children}
            </label>
        );
    }
);

Label.displayName = 'Label';

