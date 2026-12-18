import { IActiveSessions } from "./iUser";

export interface ISessionUpdated {
    action: string;
    deviceId: string;
    data: {
        active_sessions: IActiveSessions[];
    };
    email: string;
    timestamp: string;
    type: string;
    userId: string;
}
