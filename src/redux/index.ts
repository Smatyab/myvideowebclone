import { combineReducers } from "@reduxjs/toolkit";
import actionDataReducer from "@/redux/reducer/actionDataReducer";

const rootReducer = combineReducers({
  actions: actionDataReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
