import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@lexitech/onboarding-complete";

export async function isOnboardingComplete(): Promise<boolean> {
  const value = await AsyncStorage.getItem(STORAGE_KEY);
  return value === "true";
}

export async function completeOnboarding(): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, "true");
}
