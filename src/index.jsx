import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import routes from "./components/Routes/Routes.jsx";
import "./styles.css";
import "./modern-normalize.css";

function App() {
  return <h1>Webpack React Template!</h1>;
}

const container = document.getElementById("root");
if (!container) throw new Error("Failed to find root element");

const router = createBrowserRouter(routes);

createRoot(container).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
