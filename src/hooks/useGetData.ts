import { useState, useCallback } from "react";
import APIService from "../services/api";
import { UserProfile } from "../types/types";

interface UseGetDataReturn {
  profileData: any[];
  isLoading: boolean;
  error: string | null;
  getProfileData: () => Promise<void>;
  clearResults: () => void;
}

export const useGetData = (): UseGetDataReturn => {
  const [profileData, setProfileData] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getProfileData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      let result: UserProfile[];

      console.log("🌐 Using Amadeus API");
      result = await APIService.getData();

      setProfileData(result);
      console.log(`✅ Found ${result.length} flights`);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to search flights";
      setError(errorMessage);
      console.error("❌ Search error:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setProfileData([]);
    setError(null);
  }, []);

  return {
    profileData,
    isLoading,
    error,
    clearResults,
    getProfileData,
  };
};
