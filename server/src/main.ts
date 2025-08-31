import Fastify from "fastify";
import htmlRenderPlugin from "./plugins/htmlRenderPlugin.js";
import routes from "./routes/index.js";

const server = Fastify({
  logger: {
    transport: {
      target: "pino-pretty",
    },
  },
});

server.register(htmlRenderPlugin);
server.register(routes);

server.setErrorHandler((err, req, reply) => {
  console.error(err);
});

server.listen({ port: 3000 });
