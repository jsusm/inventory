/** biome-ignore-all lint/style/noMagicNumbers: use 100 in various places to use cents instead of floating numbers*/
import { db } from "@inventory/db";
import { product, productBatch } from "@inventory/db/schema/inventory";
import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";
// biome-ignore lint/performance/noNamespaceImport: for zod it's ok
import * as z from "zod";
import { protectedProcedure } from "..";

const PRODUCT_BATCH_LIST_LIMIT = 100;

export const listProductBatchs = protectedProcedure
  // implement from-to date filter
  .input(
    z.object({
      productId: z.string().optional(),
    })
  )
  .handler(async ({ input }) => {
    const productIdFilter = input.productId
      ? eq(productBatch.productId, input.productId)
      : undefined;

    const batches = await db
      .select()
      .from(productBatch)
      .where(productIdFilter)
      .limit(PRODUCT_BATCH_LIST_LIMIT);
    return batches;
  });

export const createProductBatch = protectedProcedure
  .input(
    z.object({
      quantity: z.number(),
      cost: z.number(),
      exchangeRate: z.number(),
      productId: z.string(),
    })
  )
  .handler(async ({ input }) => {
    const id = uuidv4();
    await db.insert(productBatch).values({
      productId: input.productId,
      createdAt: new Date(),
      updatedAt: new Date(),
      costUs: input.cost * 100,
      exchangeRateCents: input.exchangeRate * 100,
      quantity: input.quantity,
      id,
    });
  });

export const updateProductBatch = protectedProcedure
  .input(
    z
      .object({
        quantity: z.number(),
        cost: z.number(),
        exchangeRate: z.number(),
      })
      .partial()
      .and(z.object({ id: z.string() }))
  )
  .handler(async ({ input }) => {
    await db
      .update(productBatch)
      .set({
        quantity: input.quantity,
        costUs: input.cost ? input.cost * 100 : undefined,
        exchangeRateCents: input.exchangeRate
          ? input.exchangeRate * 100
          : undefined,
      })
      .where(eq(product.id, input.id));
  });

export const deleteProductBatch = protectedProcedure
  .input(
    z.object({
      id: z.string(),
    })
  )
  .handler(async ({ input }) => {
    await db.delete(productBatch).where(eq(productBatch.id, input.id));
  });

export const productBatchRoute = {
  createProductBatch,
  updateProductBatch,
  listProductBatchs,
  deleteProductBatch,
};
