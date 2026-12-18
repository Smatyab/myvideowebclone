"use client"
import React from 'react';

interface Props extends React.TableHTMLAttributes<HTMLTableElement> {
}

export const Table = React.forwardRef<HTMLTableElement, Props>(
    ({...props}, ref) => {
        return <table ref={ref} {...props}/>;
    }
);

Table.displayName = 'Table';
