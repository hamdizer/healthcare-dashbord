import { AppThunk } from "..";
import APIService from "../../../services/api";
import { UserProfile } from "../../../types/types";
import { FETCH_ERROR, FETCH_START, FETCH_SUCCESS } from "../types";

export const fetchAllProfilesData = (): AppThunk => async (dispatch) => {
  try {
    dispatch({ type: FETCH_START });
    const data = await APIService.getData();
    dispatch({ type: FETCH_SUCCESS, payload: data as UserProfile[] });
  } catch (err: any) {
    dispatch({ type: FETCH_ERROR, payload: err });
  }
};
