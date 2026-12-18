"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui-elements";
import { IoHeart, IoHeartOutline } from "react-icons/io5";
import { useSelector } from "react-redux";
import { RootState } from "@/redux";
import { useAuth } from "@/components/authentication/AuthContext";
import api from "@/services/api";
import toast from "react-hot-toast";

const GUEST_FAV_KEY = "guest_temp_favourites";

interface TemplateFavProps {
  isStarred?: boolean;
  templateId: string;
  isLoggedIn?: boolean;
  className?: string;
  iconSize?: number;
  onToggle?: (isLiked: boolean, templateId: string) => void;
}

export default function TemplateFav({
  isStarred = false,
  templateId,
  isLoggedIn,
  className = "",
  iconSize = 19,
  onToggle,
}: TemplateFavProps): React.JSX.Element {
  const { user } = useAuth();
  const reduxUser = useSelector((state: RootState) => state.actions.userInfo);
  const isUserLoggedIn = isLoggedIn ?? Boolean(user?.uid || reduxUser?.user?.uid);

  const [isLiked, setIsLiked] = useState<boolean>(() => {
    if (isUserLoggedIn) return Boolean(isStarred);
    try {
      const saved: string[] = JSON.parse(localStorage.getItem(GUEST_FAV_KEY) || "[]");
      return Boolean(isStarred || saved.includes(templateId));
    } catch {
      return Boolean(isStarred);
    }
  });

  useEffect(() => {
    if (isUserLoggedIn) {
      setIsLiked(Boolean(isStarred));
    } else {
      try {
        const saved: string[] = JSON.parse(localStorage.getItem(GUEST_FAV_KEY) || "[]");
        setIsLiked(Boolean(isStarred || saved.includes(templateId)));
      } catch {
        setIsLiked(Boolean(isStarred));
      }
    }
  }, [isStarred, isUserLoggedIn, templateId]);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!templateId) return;

    if (!isUserLoggedIn) {
      try {
        const saved: string[] = JSON.parse(localStorage.getItem(GUEST_FAV_KEY) || "[]");
        const next = saved.includes(templateId)
          ? saved.filter((id) => id !== templateId)
          : [...saved, templateId];
        localStorage.setItem(GUEST_FAV_KEY, JSON.stringify(next));
        const liked = !saved.includes(templateId);
        setIsLiked(liked);
        toast.success(liked ? "Added to favourites" : "Removed from favourites", {
          id: `fav-${templateId}`,
        });
        onToggle?.(liked, templateId);
      } catch {}
      return;
    }

    const nextState = !isLiked;
    setIsLiked(nextState);

    api
      .toggleFavourite({ id: [templateId] })
      .then((res) => {
        if (res.success) {
          toast.success(
            nextState ? "Added to favourites" : "Removed from favourites",
            { id: `fav-${templateId}` }
          );
          onToggle?.(nextState, templateId);
        } else {
          setIsLiked(!nextState);
          toast.error(res.msg || "Failed to update favourite");
        }
      })
      .catch(() => {
        setIsLiked(!nextState);
        toast.error("Failed to update favourite");
      });
  };

  return (
    <Button
      type="button"
      onClick={handleClick}
      aria-label={isLiked ? "Remove from favourites" : "Add to favourites"}
      title={isLiked ? "Remove from favourites" : "Add to favourites"}
      className={`flex items-center justify-center cursor-pointer transition-all duration-200 active:scale-90 group/fav ${className}`}
    >
      {isLiked ? (
        <IoHeart
          size={iconSize}
          className="text-[#FF2A54] fill-[#FF2A54] scale-105 transition-transform duration-200 group-hover/fav:scale-115 drop-shadow-[0_2px_8px_rgba(255,42,84,0.4)]"
        />
      ) : (
        <IoHeartOutline
          size={iconSize}
          className="text-slate-900 transition-transform duration-200 group-hover/fav:scale-110"
        />
      )}
    </Button>
  );
}
