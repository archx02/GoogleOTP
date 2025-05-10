import Fastify from "fastify";
import htmlRenderPlugin from "./plugins/htmlRenderPlugin";
const server = Fastify({
    logger: {
        transport: {
            target: "pino-pretty",
        },
    },
});
server.register(htmlRenderPlugin);
server.setErrorHandler((err, req, reply) => {
    console.error(err);
});
server.listen({ port: 3000 });
//# sourceMappingURL=main.js.map