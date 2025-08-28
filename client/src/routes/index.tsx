import { LoaderFunctionArgs, RouteObject } from "react-router-dom";
import React from "react";

interface PageComponent {
  default: React.ComponentType<any>;
  path: string;
  loader?: (data: LoaderFunctionArgs<undefined>) => Promise<unknown>;
}

const pages = import.meta.glob("/src/pages/**/*.tsx", {
  eager: true,
}) as Record<string, PageComponent>;

const routes = Object.values(pages).map((page) => {
  return {
    path: page.path,
    element: React.createElement(page.default),
    loader: page.loader,
  };
});

export default routes;
