import { useRoutes } from "react-router-dom";
import routes from "./routes";
import React from "react";
import Landing from "./pages/Landing";

function App() {
  // return useRoutes(
  //   routes.map((route) => ({
  //     ...route,
  //     element: React.cloneElement(route.element),
  //   }))
  // );
  return <Landing />;
}

export default App;
