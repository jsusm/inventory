/** biome-ignore-all lint/performance/noNamespaceImport: use 100 in various places to use cents instead of floating numbers*/
import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import * as auth from "./schema/auth";
import * as inventory from "./schema/inventory";
import * as process from "./schema/process";

export const db = drizzle(env.DB, {
  schema: { ...auth, ...inventory, ...process },
});
