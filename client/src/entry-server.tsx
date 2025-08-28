import { matchRoutes, StaticRouter } from "react-router-dom";
import routes from "./routes";
import { renderToString } from "react-dom/server";
import App from "./App";
import { FastifyRequest } from "fastify";

export async function render(req: FastifyRequest) {
  const matched = matchRoutes(routes, req.url)?.[0];
  const loader = matched?.route?.loader;
  const params = matched?.params;
  const request = createFetchRequest(req);
  const data =
    loader && params
      ? await loader({ params, request, context: undefined })
      : {};

  const html = renderToString(
    // <StaticRouter location={req.url}>
    <App />
    // </StaticRouter>
  );

  return { html, data };
}

function createFetchRequest(req: FastifyRequest) {
  const origin = `${req.protocol}://${req.host}`;
  const url = new URL(req.originalUrl || req.url, origin);

  const controller = new AbortController();
  req.raw.on("close", () => controller.abort());

  const headers = new Headers();

  for (let [key, values] of Object.entries(req.headers)) {
    if (!values) continue;

    if (Array.isArray(values)) {
      for (let value of values) {
        headers.append(key, value);
      }
    } else {
      headers.set(key, values);
    }
  }

  const init: RequestInit = {
    method: req.method,
    headers,
    signal: controller.signal,
  };

  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = JSON.stringify(req.body);
  }

  return new Request(url.href, init);
}
