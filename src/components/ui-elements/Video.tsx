"use client"
import React from 'react';

interface Props extends React.VideoHTMLAttributes<HTMLVideoElement> {
}

export const Video = React.forwardRef<HTMLVideoElement, Props>(
    ({ children, ...props }, ref) => {
        return (
            <video
                ref={ref}
                {...props}
                draggable={props.draggable || false}
                crossOrigin={props.crossOrigin || 'anonymous'}
            >
                <track
                    kind="captions"
                    src="data:text/vtt,WEBVTT"
                    srcLang="en"
                    label="English"
                    default
                />
                {children}
            </video>
        );
    }
);

Video.displayName = 'Video';
