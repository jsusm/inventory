import { db } from "@inventory/db";
import { product, productBatch } from "@inventory/db/schema/inventory";
import { eq, sql } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";
// biome-ignore lint/performance/noNamespaceImport: for zod it's ok
import * as z from "zod";
import { protectedProcedure } from "..";

const MINIMUM_PRODUCT_NAME_LENGTH = 3;
const PRODUCT_LIST_LIMIT = 100;

export const getProduct = protectedProcedure
  .input(
    z.object({
      id: z.uuidv4(),
    })
  )
  .handler(async ({ input }) => {
    const batchesInfo = await db
      .select({
        availableStock: sql<number>`SUM(${productBatch.quantity})`,
        stockCost: sql<number>`SUM(${productBatch.costUs})`,
        stockCostBs: sql<number>`SUM((${productBatch.costUs} * ${productBatch.exchangeRateCents}) / 100)`,
      })
      .from(productBatch)
      .where(eq(productBatch.productId, input.id));

    const productInfo = await db
      .select()
      .from(product)
      .where(eq(product.id, input.id));

    return { ...productInfo[0], ...batchesInfo[0] };
  });

export const listProducts = protectedProcedure.handler(async () => {
  const products = await db.select().from(product).limit(PRODUCT_LIST_LIMIT);
  return products;
});

export const createProduct = protectedProcedure
  .input(
    z.object({
      name: z.string().min(MINIMUM_PRODUCT_NAME_LENGTH),
      desc: z.string().optional(),
    })
  )
  .handler(async ({ input }) => {
    const id = uuidv4();
    await db.insert(product).values({
      name: input.name,
      description: input.desc,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  });

export const updateProduct = protectedProcedure
  .input(
    z
      .object({
        name: z.string().min(MINIMUM_PRODUCT_NAME_LENGTH),
        desc: z.string(),
      })
      .partial()
      .and(z.object({ id: z.uuidv4() }))
  )
  .handler(async ({ input }) => {
    await db
      .update(product)
      .set({
        name: input.name,
        description: input.desc,
        updatedAt: new Date(),
      })
      .where(eq(product.id, input.id));
  });

export const deleteProduct = protectedProcedure
  .input(
    z.object({
      id: z.uuidv4(),
    })
  )
  .handler(async ({ input }) => {
    await db.delete(product).where(eq(product.id, input.id));
  });

export const productRoute = {
  getProduct,
  createProduct,
  updateProduct,
  listProducts,
  deleteProduct,
};
