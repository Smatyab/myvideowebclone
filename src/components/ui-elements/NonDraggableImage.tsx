"use client"
import React from 'react';
import Image from 'next/image';

interface Props extends React.ImgHTMLAttributes<HTMLImageElement> {
    useNextImage?: boolean;
}

export const NonDraggableImage = React.forwardRef<HTMLImageElement, Props>(
    ({ alt, loading = "lazy", crossOrigin, draggable, useNextImage, ...props }, ref) => {
        if (useNextImage) {
            const hasWidthHeight = props.width !== undefined && props.height !== undefined;
            const style = props.style || {};

            const imageElement = (
                <Image
                    src={(props.src as any) || ""}
                    alt={alt ?? ""}
                    draggable={draggable ?? false}
                    loading={loading !== "lazy" ? "eager" : "lazy"}
                    onError={props.onError as any}
                    {...(hasWidthHeight ? {
                        width: Number(props.width),
                        height: Number(props.height),
                        className: props.className
                    } : {
                        fill: true,
                        sizes: "(max-width: 768px) 80px, 120px"
                    })}
                    style={{
                        objectFit: style.objectFit as any || "cover",
                        ...style
                    }}
                />
            );

            if (hasWidthHeight) {
                return imageElement;
            }

            return (
                <div className={`relative overflow-hidden ${props.className || ""}`}>
                    {imageElement}
                </div>
            );
        }

        return (
            <img
                ref={ref}
                src={props.src || undefined}
                {...props}
                draggable={draggable ?? false}
                loading={loading}
                crossOrigin={crossOrigin}
                alt={alt ?? ""}
            />
        );
    }
);

NonDraggableImage.displayName = 'NonDraggableImage';
