import Fastify from "fastify";
import fastifyStatic from "@fastify/static";
import pkg from "promised-sqlite3";
const { AsyncDatabase } = pkg;
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const fastify = Fastify({
  logger: {
    transport: {
      target: "pino-pretty",
    },
  },
});

fastify.register(fastifyStatic, {
  root: join(__dirname, "public"),
  prefix: "/public/",
});

const db = await AsyncDatabase.open(join(__dirname, "database.sqlite"));

await db.run(`
  CREATE TABLE IF NOT EXISTS example (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  )
`);

fastify.get("/", async () => {
  return { status: "ok", message: "Padre Gino's API is running" };
});

fastify.get("/api/example", async () => {
  return await db.all("SELECT * FROM example");
});

fastify.post("/api/example", async (req, reply) => {
  const { name } = req.body;
  const result = await db.run("INSERT INTO example (name) VALUES (?)", [name]);
  reply.code(201);
  return { id: result.lastID, name };
});

try {
  await fastify.listen({ port: 3000 });
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
