import { configureStore, ThunkAction, ThunkDispatch } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import { ProfileReducer } from "./profile/reducers/index";
import { ProfileAction } from "./profile/types";
const rootReducer = combineReducers({ profile: ProfileReducer });
export const store = configureStore({ reducer: rootReducer });
export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = ThunkDispatch<RootState, unknown, ProfileAction>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  ProfileAction
>;
