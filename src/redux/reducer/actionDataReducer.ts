import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IPurchaseHistory, IUserBase } from "@/interface/iUser";
import { IFilterData } from "@/interface/IFilter";

interface DataState {
    catFilters: IFilterData | undefined;
    audioIsMuted: boolean;
    playingVideo: string;
    userInfo: IUserBase | undefined;
    currentPath: string | undefined;
    purHistory: IPurchaseHistory[];
    openLogin: boolean
}

const initialState: DataState = {
    catFilters: undefined,
    audioIsMuted: true,
    playingVideo: "",
    userInfo: undefined,
    currentPath: undefined,
    purHistory: [],
    openLogin: false
};

const dataActions = createSlice({
    name: "actions",
    initialState,
    reducers: {
        setFilterData: (state, action: PayloadAction<IFilterData | undefined>) => {
            state.catFilters = action.payload;
        },
        setAudioMuted: (state, action: PayloadAction<boolean>) => {
            state.audioIsMuted = action.payload;
        },

        setPlayingVideo: (state, action: PayloadAction<string>) => {
            state.playingVideo = action.payload;
        },

        setUserInfo: (state, action: PayloadAction<IUserBase | undefined>) => {
            state.userInfo = action.payload;
        },

        setPurHistory: (state, action: PayloadAction<IPurchaseHistory[]>) => {
            state.purHistory = action.payload;
        },

        setCurrentPath: (state, action: PayloadAction<string | undefined>) => {
            state.currentPath = action.payload;
        },

        setOpenLogin: (state, action: PayloadAction<boolean>) => {
            state.openLogin = action.payload;
        },
    },
});

export const {
    setFilterData,
    setAudioMuted,
    setPlayingVideo,
    setUserInfo,
    setPurHistory,
    setCurrentPath,
    setOpenLogin,
} = dataActions.actions;
export default dataActions.reducer;
