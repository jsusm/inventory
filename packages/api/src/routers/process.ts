/** biome-ignore-all lint/style/noMagicNumbers: use 100 in various places to use cents instead of floating numbers*/
import { db } from "@inventory/db";
import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";
// biome-ignore lint/performance/noNamespaceImport: for zod it's ok
import * as z from "zod";
import { protectedProcedure } from "..";
import {
  process,
  processInput,
  processInstance,
  processOutput,
} from "@inventory/db/schema/process";
import { product } from "@inventory/db/schema/inventory";

function createProcessInputInserts(processId: string, productsIds: string[]) {
  return productsIds.map((productId) =>
    db.insert(processInput).values({ productId, processId })
  );
}
function createProcessOutputInserts(processId: string, productsIds: string[]) {
  return productsIds.map((productId) =>
    db.insert(processOutput).values({ productId, processId })
  );
}

export const deleteProcess = protectedProcedure
  .input(
    z.object({
      id: z.uuidv4(),
    })
  )
  .handler(async ({ input }) => {
    await db.delete(process).where(eq(process.id, input.id));
  });

export const updateProcess = protectedProcedure
  .input(
    z
      .object({
        name: z.string(),
        description: z.string(),
        productInputIds: z.uuidv4().array(),
        productOutputIds: z.uuidv4().array(),
      })
      .partial()
      .and(z.object({ id: z.uuidv4() }))
  )
  .handler(async ({ input }) => {
    if (input.productInputIds) {
      await db.delete(processInput).where(eq(processInput.processId, input.id));
      await Promise.all(
        createProcessInputInserts(input.id, input.productInputIds)
      );
    }
    if (input.productOutputIds) {
      await db
        .delete(processOutput)
        .where(eq(processOutput.processId, input.id));
      await Promise.all(
        createProcessOutputInserts(input.id, input.productOutputIds)
      );
    }

    await db
      .update(process)
      .set({ name: input.name, description: input.description })
      .where(eq(process.id, input.id));
  });

export const getProcess = protectedProcedure
  .input(
    z.object({
      processId: z.uuidv4(),
    })
  )
  .handler(async ({ input }) => {
    const processDataQuery = db
      .select()
      .from(process)
      .where(eq(process.id, input.processId));

    const outputProductsQuery = db
      .select()
      .from(processOutput)
      .leftJoin(product, eq(processOutput.productId, product.id))
      .where(eq(processOutput.processId, input.processId));

    const inputProductsQuery = db
      .select()
      .from(processInput)
      .leftJoin(product, eq(processInput.productId, product.id))
      .where(eq(processInput.processId, input.processId));

    const instancesQuery = db
      .select()
      .from(processInstance)
      .where(eq(processInstance.processId, input.processId));

    const [processData, outputProducts, inputProducts, instances] =
      await Promise.all([
        processDataQuery,
        outputProductsQuery,
        inputProductsQuery,
        instancesQuery,
      ]);
    return { process: processData, inputProducts, outputProducts, instances };
  });

export const listProcess = protectedProcedure.handler(async () => {
  const processes = await db.select().from(process);
  return { processes };
});

export const createProcess = protectedProcedure
  .input(
    z.object({
      name: z.string(),
      description: z.string(),
      productInputIds: z.uuidv4().array(),
      productOutputIds: z.uuidv4().array(),
    })
  )
  .handler(async ({ input }) => {
    const processId = uuidv4();
    await db.insert(process).values({
      id: processId,
      description: input.description,
      name: input.name,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await Promise.all([
      ...createProcessInputInserts(processId, input.productInputIds),
      ...createProcessOutputInserts(processId, input.productOutputIds),
    ]);
  });

export const processRoute = {
  deleteProcess,
  updateProcess,
  getProcess,
  listProcess,
  createProcess,
};
