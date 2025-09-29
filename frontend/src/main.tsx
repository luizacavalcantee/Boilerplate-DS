import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="flex items-center justify-center w-screen min-h-screen bg-gray-100 text-gray-800">
      <h1 className="text-3xl font-bold text-blue-600 drop-shadow-md">
        Projeto de Desenvolvimento de Software
      </h1>
    </div>
  </StrictMode>
);
