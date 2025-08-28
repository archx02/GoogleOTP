import { FastifyPluginAsync } from "fastify";
import fastifyExpress from "@fastify/express";
import fs from "fs";
import fp from "fastify-plugin";
import { resolve } from "path";
import { rootDir } from "../../config";
import { createServer as createViteServer } from "vite";

// Pre-transform error: Failed to load url /.well-known/appspecific/src/index.tsx
// https://stackoverflow.com/questions/79629915/well-known-appspecific-com-chrome-devtools-json-request
// chrome DevTools 로 인해서 생김.
const renderer: FastifyPluginAsync = async (fastify) => {
  const isProd = process.env.NODE_ENV === "production";
  const vite = await createViteServer({
    appType: "custom",
    server: { middlewareMode: true },
    base: "/",
  });

  await fastify.register(fastifyExpress);
  fastify.use(vite.middlewares);

  fastify.get("/*", async (req, reply) => {
    const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
    const { html: appHtml, data } = await render(req);

    let template = "";
    if (isProd) {
      template = fs.readFileSync(resolve(rootDir, "client/dist"), "utf-8");
    } else {
      // await import("../../client/");

      // fastify.use(vite.middlewares);
      template = fs.readFileSync(
        resolve(rootDir, "client/index.html"),
        "utf-8"
      );
      template = await vite.transformIndexHtml(req.url!, template);
    }

    const html = template.replace("<!--ssr-outlet-->", appHtml);
    // .replace(
    //   "<!--ssr-data-->",
    //   `<script>window.__SSR_DATA__ = ${JSON.stringify(data)}</script>`
    // );
    reply
      .code(200)
      .type("text/html; charset=utc-8")
      .header("Cache-Control", "no-chache, must-revalidate")
      .header("Pragma", "no-cache")
      .header("Expires", "0");

    reply.removeHeader?.("etag");
    reply.removeHeader?.("last-modified");
    reply.raw.removeHeader?.("ETag");
    reply.raw.removeHeader?.("Last-Modified");
    reply.send(html);
  });
};

const htmlRenderPlugin = fp(renderer, {
  name: "htmlRenderPlugin",
});

export default htmlRenderPlugin;
