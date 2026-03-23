import { UserProfile } from "../types/types";
import apiClient from "./client";

let auth = btoa(
  `${process.env.REACT_APP_USERNAME}:${process.env.REACT_APP_PASSWORD}`,
);

class APIService {
  static async getData() {
    try {
      const response = await apiClient<UserProfile[]>({
        url: process.env.REACT_APP_API_URL,
        method: "GET",
        headers: {
          Authorization: `Basic ${auth}`,
        },
      });

      return response.data;
    } catch (error) {
      console.error("❌ Flight search failed:", error);
      throw new Error("Failed to search flights. Please try again.");
    }
  }
}

export default APIService;
