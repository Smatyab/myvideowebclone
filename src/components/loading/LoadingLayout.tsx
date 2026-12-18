import { Box, Typography } from "@/components/ui-elements";
import React from "react";

const arraySize: number = 20;

export default function LoadingLayout(): React.JSX.Element {
    return (
        <section className="bg-white dark:bg-gray-50">
            <Box className="container mx-auto animate-pulse">
                {/* Hero Section */}
                <Box className="text-center px-0 sm:px-4 py-8">
                    <Typography
                        variant="h1"
                        className="w-full h-10 bg-pink-100 rounded-lg mb-3 sm:mb-2"
                    />
                    <Typography
                        className="max-w-[900px] mx-auto h-4 bg-pink-50 rounded-lg mt-2"
                    />
                    <Typography
                        className="max-w-[900px] mx-auto h-4 bg-pink-50 rounded-lg mt-2 w-3/4"
                    />
                </Box>

                {/* Category Pills Section */}
                <Box className="px-4 py-6">
                    <Box className="flex flex-wrap gap-2 justify-center mb-4">
                        {/* Category Pills Skeleton */}
                        {Array(8).fill('').map((_, index) => (
                            <Box
                                key={`pill-${index}`}
                                className="h-8 w-24 bg-pink-100 rounded-full"
                            />
                        ))}
                    </Box>
                </Box>

                {/* Templates Grid Section */}
                <Box className="px-4 pb-8">
                    <Box className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                        {
                            Array(arraySize).fill('').map((value, index: number) => (
                                <Box key={index} className="bg-white border border-pink-200 rounded-lg overflow-hidden shadow-sm">
                                    {/* Image placeholder - taller and narrower aspect ratio */}
                                    <Box className="relative w-full pb-[145%] bg-pink-100 rounded-t-lg overflow-hidden">
                                        {/* Premium Tag Placeholder */}
                                        <Box className="absolute top-2 right-2 w-16 h-6 bg-pink-200 rounded-full"></Box>
                                    </Box>
                                    
                                    {/* Content area */}
                                    <Box className="p-1">
                                        {/* Title placeholder */}
                                        <Typography variant="h3" className="w-full h-5 bg-pink-100 rounded mb-2 text-left" />
                                        
                                        {/* Price placeholder */}
                                        <Typography className="w-20 h-4 bg-pink-100 rounded mb-3 text-left" />
                                        
                                        {/* Button placeholder - Pink color */}
                                        <Box className="w-full h-10 bg-pink-300 rounded" />
                                    </Box>
                                </Box>
                            ))
                        }
                    </Box>
                </Box>
            </Box>
        </section>
    )
}
