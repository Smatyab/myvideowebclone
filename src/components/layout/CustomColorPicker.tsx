"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Span } from "../ui-elements";

type CustomColorPickerProps = {
  onApply: (color: string) => void;
  value?: string;
  className?: string;
  onClose?: () => void;
};

export default function CustomColorPicker({
  onApply,
  value = "#af33f2",
  className = "",
  onClose,
}: CustomColorPickerProps) {
  const [hue, setHue] = useState(280);
  const [saturation, setSaturation] = useState(0.7);
  const [brightness, setBrightness] = useState(0.95);
  const [color, setColor] = useState(value.toLowerCase());

  // Convert HSV to HEX
  const hsvToHex = (h: number, s: number, v: number) => {
    const f = (n: number, k = (n + h / 60) % 6) =>
      v - v * s * Math.max(Math.min(k, 4 - k, 1), 0);
    const r = Math.round(f(5) * 255);
    const g = Math.round(f(3) * 255);
    const b = Math.round(f(1) * 255);
    return (
      "#" + [r, g, b].map((value) => value.toString(16).padStart(2, "0")).join("")
    );
  };

  const clamp = (num: number, min = 0, max = 1) => Math.min(max, Math.max(min, num));

  useEffect(() => {
    setColor((value || "#af33f2").toLowerCase());
  }, [value]);

  const currentColor = useMemo(
    () => hsvToHex(hue, saturation, brightness),
    [hue, saturation, brightness]
  );

  useEffect(() => {
    setColor(currentColor);
  }, [currentColor]);

  const updateFromPointer = (
    clientX: number,
    clientY: number,
    element: HTMLDivElement
  ) => {
    const rect = element.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const s = clamp(x / rect.width);
    const v = clamp(1 - y / rect.height);
    setSaturation(s);
    setBrightness(v);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromPointer(e.clientX, e.clientY, e.currentTarget);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    e.preventDefault();
    updateFromPointer(e.clientX, e.clientY, e.currentTarget);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <Box
      className={`w-full rounded-xl border border-rose-100 bg-white p-3 shadow-lg ${className}`}
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <Box
        className="relative h-35 w-full cursor-crosshair touch-none select-none rounded-lg"
        style={{
          background: `linear-gradient(to top, black, transparent),
                       linear-gradient(to right, white, hsl(${hue},100%,50%))`,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <Span
          className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
          style={{
            left: `${saturation * 100}%`,
            top: `${(1 - brightness) * 100}%`,
            backgroundColor: color,
          }}
        />
      </Box>

      <input
        type="range"
        min={0}
        max={360}
        value={hue}
        onChange={(e) => setHue(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full
        [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none
        [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white
        [&::-webkit-slider-thumb]:bg-purple-600 [&::-webkit-slider-thumb]:shadow"
        style={{
          background:
            "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)",
        }}
      />

      <Box className="mt-3 flex items-center gap-2">
        <input
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="min-w-0 flex-1 rounded bg-gray-800 px-2 py-1.5 text-sm text-white"
        />
        <Span
          aria-label="Selected color preview"
          className="h-8 w-8 shrink-0 rounded border border-gray-300"
          style={{ backgroundColor: color }}
        />
      </Box>

      <Box className="mt-3 flex gap-2">
        <Button
          type="button"
          enableRipple={false}
          onClick={() => onApply(color)}
          className="flex-1 rounded-lg bg-linear-to-r from-pink-400 via-rose-500 to-pink-600 py-2 text-sm font-semibold text-white"
        >
          Apply
        </Button>
        {onClose && (
          <Button
            type="button"
            enableRipple={false}
            onClick={onClose}
            className="shrink-0 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600"
          >
            Close
          </Button>
        )}
      </Box>
    </Box>
  );
}
