"use client";

import { Box,Button,Span,Typography } from "@/components/ui-elements";
import { IDuration } from "@/interface/iPricePlan";

interface Props {
    durations: IDuration[];
    selectedDuration: number;
    onDurationChange: (id: number) => void;
    flexCol?: boolean;
    color?: string;
}

export default function DurationToggle({ durations, selectedDuration, onDurationChange, flexCol, color }: Props) {

    if (durations.length === 1) {
        return (
            <Typography className="text_linear font-semibold">
                {durations[0].name}
            </Typography>
        );
    }

    if (durations.length === 2) {
        const first = durations[0];
        const second = durations[1];

        return (
            <Box className="flex items-center gap-3">
                <Typography className={`${color} text-sm font-semibold transition-colors duration-200 ${selectedDuration === first.id ? "text-slate-900" : "text-slate-400"}`}>
                    {first.name}
                </Typography>

                <Button
                    type="button"
                    onClick={() => {
                        const newDuration = selectedDuration === first.id ? second.id : first.id;
                        onDurationChange(newDuration);
                    }}
                    className="relative inline-flex h-6.5 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out bg-[#be185d] focus:outline-none"
                    aria-label="Toggle duration"
                >
                    <Span
                        className={`pointer-events-none inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${selectedDuration === second.id ? "translate-x-5.5" : "translate-x-0"
                            }`}
                    />
                </Button>

                <Typography className={`${color} text-sm font-semibold transition-colors duration-200 ${selectedDuration === second.id ? "text-slate-900" : "text-slate-400"}`}>
                    {second.name}
                </Typography>
            </Box>
        );
    }

    // 3+ durations (Pro+)
    return (
        <Box className={`flex items-center bg-pink-50/50 border border-pink-100/40 rounded-xl p-1 gap-1 w-max h-fit ${flexCol ? "max-sm:flex-col" : ""}`}>
            {durations.map(d => (
                <Box
                    key={d.id}
                    onClick={() => onDurationChange(d.id)}
                    className={`px-3.5 py-1 rounded-lg cursor-pointer text-sm font-semibold transition-all
                        ${selectedDuration === d.id ? "bg_linear text-white shadow-sm" : "text-slate-500 hover:bg-pink-100/30"}`}
                >
                    {d.name}
                </Box>
            ))}
        </Box>
    );
}