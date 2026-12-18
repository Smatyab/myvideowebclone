'use client';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux';
import { getCookieValWithoutDec, removeSession } from '@/utils/auth-datas';
import { IUserBase } from '@/interface/iUser';
import type Echo from 'laravel-echo';
import { disconnectPusher, initializePusher } from '@/services/pusher';
import { ISessionUpdated } from '@/interface/iPusherProvider';
import { X } from 'lucide-react';
import { Box, Button, Typography } from '@/components/ui-elements';
import { usePathname } from 'next/navigation';

export default function PusherProvider({ children }: { children: React.ReactNode }) {

    const dispatch = useDispatch();
    const userBase: IUserBase | undefined = useSelector((state: RootState) => state.actions.userInfo);
    const echoRef = useRef<Echo<'pusher'> | null>(null);
    const [logoutMessage, setLogoutMessage] = useState<string | null>(null);
    const pathname = usePathname();
    const defaultLogoutMessage = 'Your account has been logged out from this device. Please log in again to continue.';

    const deviceId: string = getCookieValWithoutDec("dvi") || "";

    useEffect(() => {
        if (!userBase?.user.uid || !userBase?.user.email) {
            disconnectPusher();
            return;
        }

        const initializePusherConnection = async () => {
            try {
                const { pusher, userChannel, sessionChannel } = initializePusher(userBase.user.uid, userBase.user.email);
                echoRef.current = pusher;

                if (userChannel) {
                    const handleForceLogout = (data: { deviceId: string; }) => {
                        if (!data.deviceId || data.deviceId === deviceId) {
                            handleAutoLogout(defaultLogoutMessage);
                        } else {
                        }
                    };

                    const handleSessionUpdated = (data: ISessionUpdated) => {
                        switch (data.action) {
                            case '.session_removed':
                                if (data.deviceId === deviceId) {
                                    handleAutoLogout(defaultLogoutMessage);
                                } else {
                                }
                                break;

                            case '.session_created':
                            case '.session_updated':
                                break;

                            default:
                        }
                    };

                    userChannel.listen('.force.logout', handleForceLogout);
                    userChannel.listen('.session.updated', handleSessionUpdated);

                    if (sessionChannel) {
                        sessionChannel.listen('.device.limit.resolved', (data: { email: string; }) => {
                            if (data.email === userBase?.user.email) {
                                toast.success('Device limit resolved! You can now login.');
                            }
                        });

                        sessionChannel.listen('.session.updated', handleSessionUpdated);
                    }

                    setTimeout(() => {
                    }, 2000);

                    return () => {
                        userChannel.stopListening('.force.logout', handleForceLogout);
                        userChannel.stopListening('.session.updated', handleSessionUpdated);
                        sessionChannel?.stopListening('.device.limit.resolved');
                        sessionChannel?.stopListening('.session.updated');
                    };
                }
            } catch (error) {
            }
        };

        initializePusherConnection();

        return () => {
            if (echoRef.current) {
                disconnectPusher();
            }
        };
    }, [userBase, deviceId, pathname, dispatch]);

    const handleAutoLogout = (message?: string) => {
        setLogoutMessage(message || defaultLogoutMessage);
        removeSession();
    };

    const handleCloseLogoutPopup = () => {
        setLogoutMessage(null);
        if (pathname !== '/login' && pathname !== '/') {
            window.location.href = '/login';
        } else {
            window.location.reload();
        }
    };

    return <>
        {children}

        {logoutMessage && (
            <Box className="fixed inset-0 z-[999] flex items-center justify-center bg-[rgba(17,23,29,.6)] p-4">
                <Box className="w-full relative  max-w-md rounded-2xl border border-slate-200 bg-white p-10 max-sm:p-8 shadow-2xl">
                    <Button
                        type="button"
                        onClick={handleCloseLogoutPopup}
                        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 text-slate-400 hover:text-slate-700 transition"
                    >
                        <X size={16} color="#808080" />
                    </Button>
                    <Box className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                    </Box>
                    <Typography textSize='text-[20px] max-sm:text-[18px]' className="text-center font-semibold text-slate-900">Session Ended</Typography>
                    <Typography textSize='text-[16px]' className="mt-3 text-center text-slate-600">{logoutMessage}</Typography>
                </Box>
            </Box>
        )}
    </>;
}

