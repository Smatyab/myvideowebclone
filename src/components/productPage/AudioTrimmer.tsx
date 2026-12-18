"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { Box, Button, Typography } from "@/components/ui-elements";
import { Play, Pause, X, Check } from "lucide-react";
import toast from "react-hot-toast";

interface AudioTrimmerProps {
  audioFile: File | null;
  onConfirm: (trimmedFile: File) => void;
  onCancel: () => void;
  maxDurationLimit?: number;
}

const AudioTrimmer: React.FC<AudioTrimmerProps> = ({
  audioFile,
  onConfirm,
  onCancel,
  maxDurationLimit = 60,
}) => {
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(15);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const playStartTimeRef = useRef<number>(0);
  const startOffsetRef = useRef<number>(0);
  const animationFrameRef = useRef<number | null>(null);

  const [activeHandle, setActiveHandle] = useState<'start' | 'end' | 'body' | null>(null);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragStartTimes, setDragStartTimes] = useState({ start: 0, end: 15 });

  const primaryColor = "#db2777"; // Premium Pink
  const barGray = "#f1f5f9";

  useEffect(() => {
    if (audioFile) {
      void (async () => {
        setIsLoading(true);
        try {
          const arrayBuffer = await audioFile.arrayBuffer();
          const context = new (window.AudioContext || (window as any).webkitAudioContext)();
          audioContextRef.current = context;
          const buffer = await context.decodeAudioData(arrayBuffer);
          setAudioBuffer(buffer);
          setStartTime(0);
          setEndTime(Math.min(15, buffer.duration));
        } catch (error) {
          toast.error("Failed to load audio file.");
          onCancel();
        } finally {
          setIsLoading(false);
        }
      })();
    }
    return () => {
      stopPlayback();
      if (audioContextRef.current) {
        void audioContextRef.current.close();
      }
    };
  }, [audioFile]);

  const drawWaveform = useCallback(() => {
    if (!audioBuffer || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const data = audioBuffer.getChannelData(0);

    ctx.clearRect(0, 0, width, height);

    const barWidth = 4;
    const gap = 3;
    const totalBars = Math.floor(width / (barWidth + gap));
    const step = Math.floor(data.length / totalBars);

    const totalDuration = audioBuffer.duration;
    const startX = (startTime / totalDuration) * width;
    const endX = (endTime / totalDuration) * width;

    const drawBars = (color: string) => {
      ctx.fillStyle = color;
      for (let i = 0; i < totalBars; i++) {
        const x = i * (barWidth + gap);
        const dataIndex = i * step;
        let max = 0;
        for (let j = 0; j < step; j++) {
          const val = Math.abs(data[dataIndex + j] || 0);
          if (val > max) max = val;
        }
        const h = Math.max(6, max * height * 0.85);
        const y = (height - h) / 2;

        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, h, 2);
        ctx.fill();
      }
    };

    // 1. Draw Background Bars
    drawBars(barGray);

    // 2. Draw Pink Foreground Bars with perfect clipping
    ctx.save();
    ctx.beginPath();
    ctx.rect(startX, 0, endX - startX, height);
    ctx.clip();
    drawBars(primaryColor);
    ctx.restore();
  }, [audioBuffer, startTime, endTime, primaryColor]);

  useEffect(() => {
    drawWaveform();
  }, [audioBuffer, startTime, endTime, drawWaveform]);

  const stopPlayback = useCallback(() => {
    if (sourceNodeRef.current) {
      try { sourceNodeRef.current.stop(); } catch (e) { }
      sourceNodeRef.current = null;
    }
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    setIsPlaying(false);
  }, []);

  const updateProgress = useCallback(() => {
    if (!audioContextRef.current) return;
    const elapsed = audioContextRef.current.currentTime - playStartTimeRef.current;
    const current = startOffsetRef.current + elapsed;
    if (current >= endTime) {
      stopPlayback();
      setCurrentTime(startTime);
    } else {
      setCurrentTime(current);
      animationFrameRef.current = requestAnimationFrame(updateProgress);
    }
  }, [startTime, endTime, stopPlayback]);

  const togglePlayback = () => {
    if (!audioContextRef.current || !audioBuffer) return;
    if (isPlaying) {
      stopPlayback();
    } else {
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContextRef.current.destination);
      const startAt = currentTime >= endTime || currentTime < startTime ? startTime : currentTime;
      playStartTimeRef.current = audioContextRef.current.currentTime;
      startOffsetRef.current = startAt;
      source.start(0, startAt, endTime - startAt);
      sourceNodeRef.current = source;
      setIsPlaying(true);
      animationFrameRef.current = requestAnimationFrame(updateProgress);
    }
  };

  const handleTrim = async () => {
    if (!audioBuffer || !audioContextRef.current) return;
    setIsLoading(true);
    try {
      const duration = endTime - startTime;
      const sampleRate = audioBuffer.sampleRate;
      const offlineContext = new OfflineAudioContext(
        audioBuffer.numberOfChannels,
        Math.floor(sampleRate * duration),
        sampleRate
      );
      const source = offlineContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(offlineContext.destination);
      source.start(0, startTime, duration);
      const renderedBuffer = await offlineContext.startRendering();
      const wavBlob = await audioBufferToWavBlob(renderedBuffer);
      const trimmedFile = new File([wavBlob], "trimmed_audio.wav", { type: "audio/wav" });
      onConfirm(trimmedFile);
    } catch (e) {
      toast.error("Failed to trim audio.");
    } finally {
      setIsLoading(false);
    }
  };

  const audioBufferToWavBlob = async (buffer: AudioBuffer): Promise<Blob> => {
    const numOfChan = buffer.numberOfChannels;
    const length = buffer.length * numOfChan * 2 + 44;
    const bufferArr = new ArrayBuffer(length);
    const view = new DataView(bufferArr);
    const channels = [];
    let i, sample, offset = 0, pos = 0;
    const setUint16 = (data: number) => { view.setUint16(pos, data, true); pos += 2; };
    const setUint32 = (data: number) => { view.setUint32(pos, data, true); pos += 4; };
    setUint32(0x46464952); setUint32(length - 8); setUint32(0x45564157);
    setUint32(0x20746d66); setUint32(16); setUint16(1); setUint16(numOfChan);
    setUint32(buffer.sampleRate); setUint32(buffer.sampleRate * 2 * numOfChan);
    setUint16(numOfChan * 2); setUint16(16);
    setUint32(0x61746164); setUint32(length - pos - 4);
    for (i = 0; i < buffer.numberOfChannels; i++) channels.push(buffer.getChannelData(i));
    while (pos < length) {
      for (i = 0; i < numOfChan; i++) {
        sample = Math.max(-1, Math.min(1, channels[i][offset]));
        sample = (sample < 0 ? sample * 0x8000 : sample * 0x7fff) | 0;
        view.setInt16(pos, sample, true);
        pos += 2;
      }
      offset++;
    }
    return new Blob([bufferArr], { type: "audio/wav" });
  };

  const handleStartInteraction = (type: 'start' | 'end' | 'body', e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setActiveHandle(type);
    setDragStartX(x);
    setDragStartTimes({ start: startTime, end: endTime });
    stopPlayback();
  };

  const handleInteraction = useCallback((e: MouseEvent | TouchEvent) => {
    if (!activeHandle || !containerRef.current || !audioBuffer) return;
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const deltaX = x - dragStartX;
    const containerWidth = containerRef.current.clientWidth;
    const duration = audioBuffer.duration;
    const deltaSeconds = (deltaX / containerWidth) * duration;

    if (activeHandle === 'body') {
      const windowDuration = dragStartTimes.end - dragStartTimes.start;
      let newStart = dragStartTimes.start + deltaSeconds;
      newStart = Math.max(0, Math.min(newStart, duration - windowDuration));
      setStartTime(newStart);
      setEndTime(newStart + windowDuration);
      setCurrentTime(newStart);
    } else if (activeHandle === 'start') {
      let newStart = dragStartTimes.start + deltaSeconds;
      newStart = Math.max(0, Math.min(newStart, endTime - 1));
      setStartTime(newStart);
      setCurrentTime(newStart);
    } else if (activeHandle === 'end') {
      let newEnd = dragStartTimes.end + deltaSeconds;
      newEnd = Math.max(startTime + 1, Math.min(newEnd, duration));
      setEndTime(newEnd);
    }
  }, [activeHandle, dragStartX, dragStartTimes, audioBuffer, startTime, endTime]);

  const handleEndInteraction = useCallback(() => {
    setActiveHandle(null);
  }, []);

  useEffect(() => {
    if (activeHandle) {
      window.addEventListener('mousemove', handleInteraction);
      window.addEventListener('mouseup', handleEndInteraction);
      window.addEventListener('touchmove', handleInteraction);
      window.addEventListener('touchend', handleEndInteraction);
    }
    return () => {
      window.removeEventListener('mousemove', handleInteraction);
      window.removeEventListener('mouseup', handleEndInteraction);
      window.removeEventListener('touchmove', handleInteraction);
      window.removeEventListener('touchend', handleEndInteraction);
    };
  }, [activeHandle, handleInteraction, handleEndInteraction]);

  if (!audioFile) return null;

  const totalDuration = audioBuffer?.duration || 0;
  const startPercent = (startTime / totalDuration) * 100;
  const endPercent = (endTime / totalDuration) * 100;
  const widthPercent = endPercent - startPercent;
  const currentPercent = (currentTime / totalDuration) * 100;

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <Box className="mt-2 animate-in fade-in slide-in-from-top-2 duration-300">
      <Box className="flex items-center justify-between mb-3 px-1">
        <Box className="flex items-center gap-2">
          <Button
            onClick={togglePlayback}
            className="p-2 text-pink-600 hover:bg-pink-50 rounded-full transition-all"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} className="ml-0.5" fill="currentColor" />}
          </Button>
          <Box>
            <Typography className="text-sm font-bold text-gray-800">Choose Music Part</Typography>
            <Typography className="text-[10px] text-gray-400 font-medium">
              {formatTime(startTime)} — {formatTime(endTime)} • {(endTime - startTime).toFixed(1)}s selected
            </Typography>
          </Box>
        </Box>
        <Box className="flex items-center gap-2">
          <Button
            onClick={handleTrim}
            disabled={isLoading}
            className="h-9 px-4 bg_linear text-white rounded-xl font-bold text-xs shadow-md shadow-pink-200 active:scale-95 flex items-center justify-center gap-1.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Box className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Check size={16} />
                <span>Done</span>
              </>
            )}
          </Button>
          <Button onClick={onCancel} className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400">
            <X size={20} />
          </Button>
        </Box>
      </Box>

      {isLoading && !audioBuffer ? (
        <Box className="h-24 flex items-center justify-center">
          <Box className="w-6 h-6 border-2 border-pink-200 border-t-pink-500 rounded-full animate-spin" />
        </Box>
      ) : (
        <>
          <Box
            ref={containerRef}
            className="relative h-24 bg-white rounded-2xl mb-4 select-none flex items-center"
          >
            <canvas ref={canvasRef} width={800} height={96} className="w-full h-full px-2" />

            {/* Draggable Selection Window */}
            <Box
              className="absolute top-0 bottom-0 cursor-grab active:cursor-grabbing z-10"
              style={{
                left: `calc(${startPercent}% + 8px)`, // Offset for canvas padding
                width: `calc(${widthPercent}% - 0px)`
              }}
              onMouseDown={(e) => handleStartInteraction('body', e)}
              onTouchStart={(e) => handleStartInteraction('body', e)}
            >
              {/* Selection Highlight & Borders */}
              <Box className="absolute inset-0 border-y border-pink-500/30 bg-pink-500/5" />

              {/* Left Handle (Perfect Vertical Pill with Dot) */}
              <Box
                className="absolute top-0 bottom-0 -left-1 w-2 bg-pink-600 cursor-ew-resize flex items-center justify-center rounded-full shadow-lg z-20"
                onMouseDown={(e) => handleStartInteraction('start', e)}
                onTouchStart={(e) => handleStartInteraction('start', e)}
              >
                <Box className="w-4 h-4 bg-white rounded-full border-2 border-pink-600 shadow-sm flex items-center justify-center">
                  <Box className="w-0.5 h-2 bg-pink-600 rounded-full" />
                </Box>
              </Box>

              {/* Right Handle (Perfect Vertical Pill with Dot) */}
              <Box
                className="absolute top-0 bottom-0 -right-1 w-2 bg-pink-600 cursor-ew-resize flex items-center justify-center rounded-full shadow-lg z-20"
                onMouseDown={(e) => handleStartInteraction('end', e)}
                onTouchStart={(e) => handleStartInteraction('end', e)}
              >
                <Box className="w-4 h-4 bg-white rounded-full border-2 border-pink-600 shadow-sm flex items-center justify-center">
                  <Box className="w-0.5 h-2 bg-pink-600 rounded-full" />
                </Box>
              </Box>
            </Box>

            {/* Playhead */}
            <Box
              className="absolute top-0 bottom-0 w-0.5 bg-pink-700 z-10 pointer-events-none"
              style={{ left: `calc(${currentPercent}% + 8px)` }}
            />
          </Box>
        </>
      )}
    </Box>
  );
};

export default AudioTrimmer;
