import { Hono } from "hono";
import env from "./env";
import { logger } from "hono/logger";

const app = new Hono();

app.use(logger());

app.get("/", (c) => c.text("Hello world"));

export default {
    port: env.PORT,
    fetch: app.fetch
};