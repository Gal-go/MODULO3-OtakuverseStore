import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css";
import { FavoritesProvider } from "./context/FavoritesContext";
import App from "./App";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <FavoritesProvider>
      <App />
    </FavoritesProvider>
  </React.StrictMode>
);