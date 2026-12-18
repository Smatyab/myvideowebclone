"use client";
import { useState, useEffect } from "react";

const TIMER_STORAGE_KEY = "mvi_promo_timer_end_v1";
const DEFAULT_DURATION_SECONDS = (5 * 3600) + (51 * 60) + 45; // 5h 51m 45s

export function useSharedCountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 5,
    minutes: 51,
    seconds: 45,
  });

  useEffect(() => {
    let endTime: number;

    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(TIMER_STORAGE_KEY);
      const parsed = stored ? parseInt(stored, 10) : NaN;

      if (!isNaN(parsed) && parsed > Date.now()) {
        endTime = parsed;
      } else {
        endTime = Date.now() + DEFAULT_DURATION_SECONDS * 1000;
        localStorage.setItem(TIMER_STORAGE_KEY, String(endTime));
      }
    } else {
      endTime = Date.now() + DEFAULT_DURATION_SECONDS * 1000;
    }

    const updateTimer = () => {
      const now = Date.now();
      let diff = Math.floor((endTime - now) / 1000);

      if (diff <= 0) {
        endTime = Date.now() + DEFAULT_DURATION_SECONDS * 1000;
        if (typeof window !== "undefined") {
          localStorage.setItem(TIMER_STORAGE_KEY, String(endTime));
        }
        diff = DEFAULT_DURATION_SECONDS;
      }

      const hours = Math.floor(diff / 3600);
      const minutes = Math.floor((diff % 3600) / 60);
      const seconds = diff % 60;

      setTimeLeft({ hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  return timeLeft;
}
