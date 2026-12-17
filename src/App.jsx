import { NotificationsProvider } from "@toolpad/core";
import "./App.css";
import { useTheme } from "./context/theme";

import Router from "./router/index";
import useFontSizes from "./UseTextToIncrement/useFontSizes";
function App() {
  const { themeMode} = useTheme();
  useFontSizes();

  return (
    <>
      <NotificationsProvider
        slotProps={{
          snackbar: {
            autoHideDuration: 3000,
            anchorOrigin: { vertical: "top", horizontal: "right" },
          },
        }}
      >
        <div className={themeMode === "light" ? "light" : "dark"}>
          <Router />
        </div>
      </NotificationsProvider>
    </>
  );
}

export default App;
