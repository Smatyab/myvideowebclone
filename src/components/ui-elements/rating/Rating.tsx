import { Star } from "lucide-react";
import { Box } from "@/components/ui-elements";

export function Rating({ value, starGap, size }: { value: number, starGap?: number, readOnly: boolean, size?: string }) {
    return (
        <Box className="flex items-center"
            style={{ gap: starGap }}>
            {Array(value).fill('').map((_, index) => (
                <Box key={index}
                    className={`${size ? "" : "size-5"} inline-flex justify-center items-center text-2xl rounded-full text-yellow-400 disabled:opacity-50 disabled:pointer-events-none dark:text-yellow-500`}>
                    <Star className={`shrink-0 fill-current ${size ? "" : "size-5"}`} />
                </Box>
            ))}
        </Box>
    )
}
