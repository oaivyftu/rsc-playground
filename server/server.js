const path = require("node:path")
const { readFileSync } = require("node:fs")

const Fasityf = require("fastify");
const fastifyStaticPlugin = require("@fastify/static");

const React = require("react");

const { renderToPipeableStream } = require("react-server-dom-webpack/server");
const AppImport = require("../src/App");

const App = AppImport.default;

const MANIFEST = readFileSync(
    path.resolve(__dirname, "../dist/react-client-manifest.json"),
    "utf-8"
);
const MODULE_MAP = JSON.parse(MANIFEST);
const PORT = process.env.PORT || 3000;

const fastify = Fasityf({
    logger: {
        transport: {
            target: "pino-pretty"
        }
    }
});