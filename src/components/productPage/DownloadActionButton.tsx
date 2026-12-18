import { Box, Button } from "@/components/ui-elements/index";
import React from "react";
import { MdOutlineFileDownload } from "react-icons/md";

interface DownloadActionButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isExportingVideo?: boolean;
  exportProgress?: number;
  label?: string;
  subtitle?: string;
  showIcon?: boolean;
  isCompact?: boolean;
}

const DownloadActionButton: React.FC<DownloadActionButtonProps> = ({
  onClick,
  disabled,
  isExportingVideo = false,
  exportProgress = 0,
  label = "Download",
  subtitle = "HD Quality Export",
  showIcon = true,
  isCompact = false,
}) => {
  const progressWidth = Math.max(exportProgress, 8);

  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className={`relative overflow-hidden group flex-1 ${isCompact ? "py-2.5 px-4 rounded-[16px]" : "py-3 px-3 sm:px-6 rounded-[20px]"} border transition-[padding,border-radius] duration-300 hover:scale-[1.01] hover:shadow-lg active:scale-[0.985] ${isExportingVideo
        ? "border-gray-300 bg-[#f3f4f6] shadow-md"
        : "border-[#9b375f]/40 bg_linear text-white shadow-lg shadow-[#5b1025]/20"
        }`}
    >
      {isExportingVideo && (
        <Box
          className="absolute inset-y-0 left-0 bg_linear transition-all duration-500"
          style={{ width: `${progressWidth}%` }}
        />
      )}

      <Box className={`absolute inset-0 overflow-hidden ${isCompact ? "rounded-[16px]" : "rounded-[20px]"}`}>
        <Box className="absolute top-0 left-[-120%] h-full w-[40%] bg-white/20 skew-x-[-20deg] group-hover:left-[140%] transition-all duration-1000" />
      </Box>

      <Box className="relative z-10 flex items-center justify-center gap-3 w-full">
        {showIcon && (
          <Box className="flex items-center justify-center flex-shrink-0">
            <Box className="p-1.5 rounded-full bg-white/10 backdrop-blur-md">
              <MdOutlineFileDownload size={24} className={isExportingVideo ? "text-black-500" : "text-white"} />
            </Box>
          </Box>
        )}

        <Box className="flex flex-col items-start justify-center">
          <span className={`${isCompact ? "text-[12px]" : "text-md"} font-bold tracking-wide leading-tight ${isExportingVideo ? "text-black" : "text-white"}`}>
            {isExportingVideo ? "Downloading..." : label}
          </span>
          {isExportingVideo && (
            <span className={`text-sm leading-tight ${isExportingVideo ? "text-black/70" : "text-white/75"}`}>
              {exportProgress}% Complete
            </span>
          )}
        </Box>
      </Box>
    </Button>
  );
};

export default DownloadActionButton;
