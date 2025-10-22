import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { product } from "./inventory";

export const process = sqliteTable("process", {
  id: text("id").primaryKey(),
  name: text().notNull(),
  description: text().notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const processInstance = sqliteTable("process_instance", {
  id: text("id").primaryKey(),
  processId: text("process_id")
    .notNull()
    .references(() => process.id, { onDelete: "cascade" }),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const processInput = sqliteTable("process_input", {
  productId: text()
    .references(() => product.id, { onDelete: "cascade" })
    .notNull(),
  processId: text()
    .references(() => process.id, { onDelete: "cascade" })
    .notNull(),
});

export const processOutput = sqliteTable("process_output", {
  productId: text()
    .references(() => product.id, { onDelete: "cascade" })
    .notNull(),
  processId: text()
    .references(() => process.id, { onDelete: "cascade" })
    .notNull(),
});

export const processUses = sqliteTable("process_uses", {
  productId: text()
    .references(() => product.id, { onDelete: "cascade" })
    .notNull(),
  processInstanceId: text("process_instance_id")
    .references(() => processInstance.id, { onDelete: "cascade" })
    .notNull(),
  costCents: integer().notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});

export const processProduces = sqliteTable("process_produces", {
  productId: text()
    .references(() => product.id, { onDelete: "cascade" })
    .notNull(),
  processInstanceId: text("process_instance_id")
    .references(() => processInstance.id, { onDelete: "cascade" })
    .notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});
