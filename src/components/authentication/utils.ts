import api from "@/services/api";
import { IUserBase } from "@/interface/iUser";
import toast from "react-hot-toast";
import { hideLoader, showLoader } from "@/utils/element-utils";
import { getCookieValWithoutDec, removeSession, setCC, setPremium } from "@/utils/auth-datas";
import { setPurHistory, setUserInfo } from "@/redux/reducer/actionDataReducer";
import { Dispatch } from "react";
import { UnknownAction } from "redux";
import { IBaseApiResponse } from "@/interface/base";

interface getUserProps {
    dispatch: Dispatch<UnknownAction>,
    successCallback?: (data: IUserBase) => void,
    errorCallback?: () => void,
    showToast?: boolean
    showLoader?: boolean
}

interface LogoutOptions {
    skipReload?: boolean;
    dispatch?: Dispatch<UnknownAction>;
    clearStateOnCurrentDeviceLogout?: boolean;
}

export function getUser(props: getUserProps): void {
    props.showLoader && showLoader();
    api.getUser().then((data: IUserBase): void => {
        if (data.success) {
            setPremium(data.user.is_premium.toString());
            props.dispatch(setUserInfo(data));
            props.dispatch(setPurHistory(data.purHistory));
            setCC(data.ipData.cur);
            props.successCallback && props.successCallback(data);
        } else {
            removeSession();
            props.errorCallback && props.errorCallback();
            props.showToast && toast.error("Something went wrong");
        }
        props.showLoader && hideLoader();
    }).catch((): void => {
        removeSession()
        props.errorCallback && props.errorCallback();
        props.showToast && toast.error("Something went wrong");
        props.showLoader && hideLoader();
    })
}

export const handleLogout = (
    email: string,
    logout_all: boolean,
    device_id?: string,
    success?: () => void,
    options?: LogoutOptions,
): Promise<boolean> => {
    return api.logout({ email: email, logout_all: logout_all, device_id: device_id })
        .then((response: IBaseApiResponse) => {
            if (response && response.success) {
                const currentDeviceId = getCookieValWithoutDec("dvi");
                if (currentDeviceId && currentDeviceId === device_id) {
                    removeSession();

                    if (options?.clearStateOnCurrentDeviceLogout && options.dispatch) {
                        options.dispatch(setUserInfo(undefined));
                        options.dispatch(setPurHistory([]));
                    }
                }

                if (success) {
                    success();
                } else if (!options?.skipReload) {
                    window.location.reload();
                }

                return true;
            } else {
                toast.error(response.msg || "Logout failed");
                return false;
            }
        }).catch(() => {
            toast.error("Logout failed");
            return false;
        })
};
