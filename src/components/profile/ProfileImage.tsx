"use client";

import { useEffect, useState } from "react";
import { NonDraggableImage, Typography } from "@/components/ui-elements";

function isLikelyImageUrl(s: string): boolean {
  const t = s.trim();
  if (!t) return false;
  if (t === "Select" || t.toLowerCase() === "null" || t.toLowerCase() === "undefined")
    return false;
  return /^https?:\/\//i.test(t) || t.startsWith("/") || t.startsWith("data:");
}

export default function ProfileImage({
  src,
  name,
  className,
}: {
  src?: string;
  name: string;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);
  useEffect(() => {
    setImgError(false);
  }, [src]);
  const safeName = name?.trim() || "?";
  const initial = safeName.charAt(0).toUpperCase();
  const usePhoto = Boolean(src && isLikelyImageUrl(src) && !imgError);

  if (!usePhoto) {
    return (
      <Typography
        textSize="text-[23px] bg_linear"
        style={{
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textTransform: "capitalize",
        }}
        className={className || ""}
      >
        {initial}
      </Typography>
    );
  }

  return (
    <NonDraggableImage
      src={src!.trim()}
      alt=""
      useNextImage={true}
      style={{
        objectFit: "cover",
      }}
      className={className || ""}
      onError={() => setImgError(true)}
    />
  );
}
