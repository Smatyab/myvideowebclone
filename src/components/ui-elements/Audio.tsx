"use client"
import React from 'react';

interface Props extends React.AudioHTMLAttributes<HTMLAudioElement> {
}

export const Audio = React.forwardRef<HTMLAudioElement, Props>(
    ({...props}, ref) => {
        return <audio ref={ref} {...props} draggable={props.draggable || false}
                          crossOrigin={props.crossOrigin || 'anonymous'}/>;
    }
);

Audio.displayName = 'Audio';
