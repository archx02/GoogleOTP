import fastifyExpress from "@fastify/express";
import fs from "fs";
import fp from "fastify-plugin";
import { resolve } from "path";
import { rootDir } from "../../config";
import React from "react";
import { renderToString } from "react-dom/server";
import App from "../../client/App";
const renderer = async (fastify) => {
    const isProd = process.env.NODE_ENV === "production";
    fastify.register(fastifyExpress);
    fastify.get("*", async (req, reply) => {
        const appHtml = renderToString(React.createElement(App));
        let template = "";
        if (isProd) {
            template = fs.readFileSync(resolve(rootDir, "client/dist"), "utf-8");
        }
        else {
            const { createServer: createViteServer } = await import("vite");
            const vite = await createViteServer({ server: { middlewareMode: true } });
            fastify.use(vite.middlewares);
            template = fs.readFileSync(resolve(rootDir, "client/index.html"), "utf-8");
            template = await vite.transformIndexHtml(req.url, template);
        }
        const html = template.replace("<!--ssr-outlet-->", appHtml);
        reply.type("text/html").send(html);
    });
};
const htmlRenderPlugin = fp(renderer, {
    name: "htmlRenderPlugin",
});
export default htmlRenderPlugin;
//# sourceMappingURL=htmlRenderPlugin.js.map