import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { LangProvider } from "./contextProviders/LanguageProvider.jsx";
import store from "./redux/store.js";
import { Provider } from "react-redux";
import AuthProvider from "./contextProviders/AuthProvider.jsx";

// ✅ Fixed: removed BrowserRouter from here (it lives in App.jsx now)
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <LangProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </LangProvider>
    </Provider>
  </StrictMode>
);
