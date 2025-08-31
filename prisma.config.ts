import "dotenv/config";
import path from "node:path";
import { PrismaConfig } from "prisma/config";

export default {
  schema: path.join("server", "prisma", "schema.prisma"),
  migrations: { path: path.join("server", "prisma", "migrations") },
} satisfies PrismaConfig;
