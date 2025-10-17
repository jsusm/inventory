import dotenv from "dotenv";
import { defineConfig } from "drizzle-kit";

dotenv.config({
  path: "../../apps/server/.env",
});

function assertAndGetEnvVariable(varName: string) {
  const value = process.env[varName];
  if (!value) {
    throw new Error(`${varName} env variable is not defined`);
  }
  return value;
}

const cloudflareAccountIdEnvVar = assertAndGetEnvVariable(
  "CLOUDFLARE_ACCOUNT_ID"
);
const cloudflareDatabaseIdEnvVar = assertAndGetEnvVariable(
  "CLOUDFLARE_DATABASE_ID"
);
const cloudflareD1TokenEnvVar = assertAndGetEnvVariable("CLOUDFLARE_D1_TOKEN");

export default defineConfig({
  schema: "./src/schema",
  out: "./src/migrations",
  // DOCS: https://orm.drizzle.team/docs/guides/d1-http-with-drizzle-kit
  dialect: "sqlite",
  driver: "d1-http",
  dbCredentials: {
    accountId: cloudflareAccountIdEnvVar,
    databaseId: cloudflareDatabaseIdEnvVar,
    token: cloudflareD1TokenEnvVar,
  },
});
