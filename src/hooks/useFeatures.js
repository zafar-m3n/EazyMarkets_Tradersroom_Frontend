import { useEffect, useState } from "react";

const STORAGE_KEY = "tradersroom_features";
const CHANGE_EVENT = "tradersroom-features-changed";

// Pages a client can show or hide from Profile > Features.
// shortcut: saved in this browser only (localStorage), not on the account; move to the backend if it must follow the user.
export const DEFAULT_FEATURES = {
  "Wallet History": false,
  "Market Events": false,
  Platform: true,
};

export const getFeatures = () => {
  try {
    return { ...DEFAULT_FEATURES, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
  } catch {
    return { ...DEFAULT_FEATURES };
  }
};

export const setFeature = (name, isOn) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...getFeatures(), [name]: isOn }));
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

const useFeatures = () => {
  const [features, setFeatures] = useState(getFeatures);

  useEffect(() => {
    const update = () => setFeatures(getFeatures());
    window.addEventListener(CHANGE_EVENT, update);
    window.addEventListener("storage", update); // other tabs
    return () => {
      window.removeEventListener(CHANGE_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);

  return features;
};

export default useFeatures;
