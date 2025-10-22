import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const product = sqliteTable("product", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const productBatch = sqliteTable("product_batch", {
  id: text("id").primaryKey(),
  quantity: real("quantity").notNull(),
  quantityUsed: real("quantity").notNull().default(0),
  costUs: integer("cost_us_cents").notNull(),
  exchangeRateCents: integer("exchange_rate_cents").notNull(),
  productId: text("product_id")
    .references(() => product.id, { onDelete: "cascade" })
    .notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});
