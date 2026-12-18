"use client"
import React from 'react';

interface Props extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    value: string;
    onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
    placeholder?: string;
    rows?: number;
    cols?: number;
    maxLength?: number;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, Props>(
    ({
         value,
         onChange,
         placeholder = 'Enter text...',
         rows = 4,
         cols = 50,
         style, ...props
     }, ref) => {
        return (
            <textarea
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                rows={rows}
                cols={cols}
                ref={ref}
                style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '8px',
                    border: '1px solid #ccc',
                    fontSize: '14px',
                    fontFamily: 'Arial, sans-serif',
                    resize: 'vertical',
                    ...style,
                }}
                {...props}
            />
        );
    }
);

Textarea.displayName = 'Textarea';
