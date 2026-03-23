import { UserProfile } from "../../../types/types";
import { ProfileAction, ProfileState } from "../types";

const initialState: ProfileState = {
  data: {
    name: "",
    gender: "",
    age: 0,
    profile_picture: "",
    date_of_birth: "",
    phone_number: "",
    emergency_contact: "",
    insurance_type: "",
    diagnosis_history: [],
    diagnostic_list: [],
    lab_results: [],
  },
  loading: false,
  error: null,
};
export function ProfileReducer(
  state: ProfileState = initialState,
  action: ProfileAction,
): ProfileState {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true };
    case "FETCH_SUCCESS": {
      return {
        ...state,
        loading: false,
        data: action.payload.filter(
          (profile: UserProfile) => profile.name === "Jessica Taylor",
        )[0],
      };
    }
    case "FETCH_ERROR": {
      return { ...state, loading: false, error: action.payload };
    }
    default:
      return state;
  }
}
