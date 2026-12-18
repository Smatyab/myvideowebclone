"use client";
import { useState } from "react";
import { NonDraggableImage, Typography } from "@/components/ui-elements";
import { FaUser } from "react-icons/fa";

export default function ProfileImage({
  src,
  name,
  className = "",
  imageClassName = "",
}: {
  src?: string;
  name?: string;
  className?: string;
  imageClassName?: string;
}) {
  const [imgError, setImgError] = useState(false);

  const showFallback = !src || imgError;

  return (
    <div
      className={`w-20 h-20 rounded-full overflow-hidden border-2 border-rose-200 shadow-md flex items-center justify-center bg-gray-200 relative ${className}`}
    >
      {!showFallback ? (
        <NonDraggableImage
          src={src!}
          alt="Profile"
          useNextImage={true}
          className={imageClassName}
          style={{
            objectFit: "cover",
            transform: "scale(1.1)",
          }}
          onError={() => setImgError(true)}
        />
      ) : name ? (
        <Typography
          textSize="text-lg"
          className="w-full h-full flex items-center justify-center text-white bg-rose-400 text-center"
        >
          {name.charAt(0).toUpperCase()}
        </Typography>
      ) : (
        <FaUser className="text-xl text-gray-500" />
      )}
    </div>
  );
}