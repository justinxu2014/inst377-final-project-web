import { Component, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Home from "./components/Home";
import About from "./components/About";
import Events from "./components/Events";
import { createBrowserRouter, RouterProvider } from "react-router";

let router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, element: <Home /> },
      { path: "Events", element: <Events /> },
      { path: "about", element: <About /> },
    ],
  },
  {
    path: "/callback",
    Component: App,
    children: [
      { index: true, element: <Home /> },
      { path: "Events", element: <Events /> },
      { path: "about", element: <About /> },
    ],
  },
  {
    path: "/events",
    Component: App,
    children: [
      { index: true, element: <Events /> },
      { path: "callback", element: <Events /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
