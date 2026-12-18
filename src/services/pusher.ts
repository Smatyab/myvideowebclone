'use client';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';
import { ISessionUpdated } from '@/interface/iPusherProvider';

let echoInstance: Echo<'pusher'> | null = null;

type EchoChannel = ReturnType<Echo<'pusher'>['private']> | null;

export const initializePusher = (
    userId: string,
    email: string | null = null
): {
    pusher: Echo<'pusher'> | null;
    userChannel: EchoChannel;
    sessionChannel: EchoChannel;
} => {
    if (typeof window === 'undefined') {
        return { pusher: null, userChannel: null, sessionChannel: null };
    }

    if (!echoInstance) {
        (window as any).Pusher = Pusher;

        echoInstance = new Echo<'pusher'>({
            broadcaster: 'pusher',
            key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY!,
            cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
            authEndpoint: process.env.NEXT_PUBLIC_API_URL! + 'broadcasting/auth',

            auth: {
                headers: {
                    'X-User-Id': userId,
                    Accept: 'application/json',
                },
            },
        });
        
        echoInstance.connector.pusher.connection.bind(
            'state_change',
            (states: { current: string }) => {
                // console.log('🔌 Pusher state:', states.current);
            }
        );

        echoInstance.connector.pusher.connection.bind('connected', () => {
            // console.log('✅ Pusher connected');
        });

        echoInstance.connector.pusher.connection.bind('disconnected', () => {
            // console.log('❌ Pusher disconnected');
        });
    }

    try {
        const userChannel = echoInstance.private(`user-${userId}`);

        userChannel.listen('.force.logout', (data: any) => {
            // console.log('🚨 Force logout:', data);
        });

        userChannel.listen('.session.updated', (data: ISessionUpdated) => {
            // console.log('📝 Session updated:', data);
        });

        let sessionChannel: EchoChannel = null;

        if (email) {
            sessionChannel = echoInstance.private(`session-${email}`);

            sessionChannel.listen('.device.limit.resolved', (data: any) => {
                // console.log('✅ Device limit resolved:', data);s
            });

            sessionChannel.listen('.session.updated', (data: any) => {
                // console.log('📝 Session channel updated:', data);
            });
        }

        return {
            pusher: echoInstance,
            userChannel,
            sessionChannel,
        };
    } catch (error) {
        // console.error('❌ Echo error:', error);
        return {
            pusher: echoInstance,
            userChannel: null,
            sessionChannel: null,
        };
    }
};

export const disconnectPusher = (): void => {
    if (echoInstance) {
        echoInstance.disconnect();
        echoInstance = null;
    }
};

export const getPusherInstance = (): Echo<'pusher'> | null => echoInstance;