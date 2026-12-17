import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./slices/appSlice";
import studentReducer from "./slices/studentSlice";

export const store = configureStore({
  reducer: {
    app: appReducer,
    student: studentReducer,
  },
});
