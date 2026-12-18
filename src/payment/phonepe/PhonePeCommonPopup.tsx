"use client"
import { Box } from '@/components/ui-elements';
import { ReactNode } from 'react'
import { createPortal } from 'react-dom';

interface CommonPopupProps {
    open: boolean;
    children: ReactNode;
}

export default function PhonePeCommonPopup({
    open,
    children,
}: CommonPopupProps) {
    return (
        open &&
        (createPortal(
            <Box
                className="fixed inset-0 flex items-center z-[99999999] justify-center bg-black/40 backdrop-blur-sm">
                <Box className="bg-white rounded-2xl relative shadow-2xl w-[96%] max-w-[360px] overflow-hidden">
                    {children}
                </Box>
            </Box>, document.body
        ))
    );
}
