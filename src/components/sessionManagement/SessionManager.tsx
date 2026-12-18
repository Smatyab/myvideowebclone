"use client";
import { toast } from "react-hot-toast";
import { Box, Button, Span, Typography } from "@/components/ui-elements";
import DialogModal from "@/components/modals/DialogModal";
import { getCookieValWithoutDec } from "@/utils/auth-datas";
import { ISessionData } from "@/interface/iUser";
import { AlertCircleIcon, X } from "lucide-react";


export default function SessionManager({
  showPopup,
  sessionData,
  onClose,
  onDeviceLogout,
  onLogoutAll,
}: {
  showPopup: boolean,
  sessionData: ISessionData,
  onClose: () => void,
  onDeviceLogout: (deviceId: string) => void,
  onLogoutAll: () => void,
}) {

  const deviceId = getCookieValWithoutDec("dvi");
  const handleLogoutDevice = (deviceIdToRemove: string) => {
    try {
      onDeviceLogout(deviceIdToRemove);
    } catch (error) {
      toast.error("Failed to logout device");
    }
  };

  const handleLogoutAll = () => {
    try {
      onLogoutAll();
    } catch (error) {
      toast.error("Failed to logout all devices");
    }
  };

  return (

    <DialogModal
      open={showPopup}
      onClose={onClose} showCloseIcon={false} isMarginLess={true}>
      <Box className="bg-[#f2f3fc] shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto overflow-x-hidden custom_scroll">
        <Box className="relative bg_linear p-4">
          <Box className="flex items-center justify-between">
            <Box className="flex items-center space-x-3">
              <Box className="p-2 bg-white/20 rounded-xl">
                <AlertCircleIcon />
              </Box>
              <Box>
                <Typography textSize="text-[24px] max-sm:text-[18px]" className="font-bold text-white">
                  Device Limit Reached
                </Typography>
                <Typography className="text-white/90">
                  Maximum {sessionData.device_limit} device(s) allowed
                </Typography>
              </Box>
            </Box>
            <Button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors text-white"
            >
              <X size={20} color="#fff" />
            </Button>
          </Box>
        </Box>

        <Box className="p-6 max-sm:p-3 flex flex-col gap-6 max-sm:gap-3">
          <Box className="bg-orange-50 border border-orange-200 rounded-2xl p-3">
            <Typography className="text-orange-800 font-medium">
              Please logout from one of your active devices to continue logging
              in.
            </Typography>
          </Box>

          <Box>
            <Typography className="font-semibold text-gray-900 mb-3">
              Active Sessions ({sessionData.device_limit})
            </Typography>

            <Box className="space-y-4 max-sm:space-y-2 max-h-80 overflow-y-auto">
              {sessionData.current_sessions?.map((session) => (
                <Box
                  key={session.device_id}
                  className={`border rounded-2xl p-4 transition-all ${session.device_id === deviceId
                    ? "border-blue-300 bg-blue-50"
                    : "border-gray-200 bg-gray-50/50"}`}
                >
                  <Box className="flex max-sm:flex-col gap-2 min-w-0">
                    <Box className="flex flex-col gap-3">
                      <Box className="flex gap-2 items-center">
                        <Box className={`rounded-lg p-1 ${session.device_id === deviceId ? "bg-blue-100" : "bg-gray-200"}`}>
                          {/* <Icons.ActiveDeviceIcon /> */}
                        </Box>
                        <Box>
                          <Box className="flex items-center space-x-2">
                            <Span className="font-semibold text-gray-900">
                              {session.device_id === deviceId
                                ? "This Device"
                                : "Active Device"}
                            </Span>
                            {session.device_id === deviceId && (
                              <Typography className="px-2 py-1 bg-blue-100 text-blue-700 font-medium rounded-full">
                                Current
                              </Typography>
                            )}
                          </Box>
                          <Typography className="text-gray-500 break-all">
                            {session.device_id}
                          </Typography>
                        </Box>
                      </Box>

                      <Box className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <Box className="flex gap-2 items-center text-gray-600">
                          {/* <Icons.LocationIcon /> */}
                          <Typography>{session.ip_address}</Typography>
                        </Box>
                        <Box className="flex gap-2 items-center text-gray-600">
                          {/* <Icons.DateandTimeIcon /> */}
                          <Typography>
                            {new Date(session.last_active).toLocaleString()}
                          </Typography>
                        </Box>
                      </Box>

                      {session.user_agent && (
                        <Typography className="text-gray-600 break-all">
                          {session.user_agent}
                        </Typography>
                      )}
                    </Box>

                    <Button
                      onClick={() => handleLogoutDevice(session.device_id)}
                      className="flex gap-1 max-h-fit items-center px-4 py-2 bg_linear text-white rounded-xl font-medium hover:bg-red-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px] justify-center"
                    >
                      {/* <Icons.LogOutIcon /> */}
                      Logout
                    </Button>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

          <Box className="flex flex-col sm:flex-row gap-3 justify-between pt-6 border-t border-gray-200">
            <Button
              onClick={handleLogoutAll}
              className="flex gap-1 items-center justify-center px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all duration-200 font-medium shadow hover:shadow-lg disabled:opacity-50"
            >
              {/* <Icons.LogOutIcon /> */}
              Logout All Devices & Login
            </Button>

            <Button
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 font-medium disabled:opacity-50"
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Box>
    </DialogModal >
  );
}
