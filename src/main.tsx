import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import App from "./App";
import "./index.css";
import { Toaster } from "react-hot-toast";
import { ConfirmProvider } from "./components/ConfirmProvider";


ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <ConfirmProvider>
          <App />
          <Toaster position="top-right" toastOptions={{
            duration: 3000,
            style: { fontSize: 14 },
            success: { iconTheme: { primary: "#16a34a", secondary: "#fff" } },
            error: { iconTheme: { primary: "#dc2626", secondary: "#fff" } },
          }} />
        </ConfirmProvider>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);
