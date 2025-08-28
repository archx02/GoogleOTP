import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App";
import routes from "./routes";
import {
  BrowserRouter,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

const routeList = routes.map((route) => ({
  ...route,
  element: React.cloneElement(route.element),
}));
const router = createBrowserRouter(routeList);
const data = (window as any).__SSR_DATA__;

hydrateRoot(
  document.getElementById("root")!,
  // <RouterProvider router={router} />\
  // <BrowserRouter>
  <App />
  // </BrowserRouter>
);
