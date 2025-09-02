import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";   // <-- isso aqui precisa estar presente

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
