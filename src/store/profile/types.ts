import { UserProfile } from "../../types/types";

export const FETCH_SUCCESS = "FETCH_SUCCESS";
export const FETCH_ERROR = "FETCH_ERROR";
export const FETCH_START = "FETCH_START";
export interface ProfileState {
  data: UserProfile;
  loading: boolean;
  error: string | null;
}
export type ProfileAction =
  | { type: typeof FETCH_START }
  | { type: typeof FETCH_SUCCESS; payload: UserProfile[] }
  | { type: typeof FETCH_ERROR; payload: string };
