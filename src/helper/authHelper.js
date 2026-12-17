export const getLocalAccessToken = () => {
  if (typeof window !== "undefined") {
    // The code is running on the client-side, so it's safe to access localStorage
    return localStorage.getItem(import.meta.env.VITE_PUBLIC_APP_TOKEN) || null;
  }
  // Return null if we're on the server-side
  return null;
};

export const removeLocalAccessToken = () => {
  // The code is running on the client-side, so it's safe to access localStorage
  localStorage.removeItem(import.meta.env.VITE_PUBLIC_APP_TOKEN);
  // localStorage.removeItem(import.meta.env.VITE_PUBLIC_REFRESH_TOKEN);
  // Return null if we're on the server-side
};
export const storeLocalAccessToken = (payload) => {
  return localStorage.setItem(import.meta.env.VITE_PUBLIC_APP_TOKEN, payload);
};
