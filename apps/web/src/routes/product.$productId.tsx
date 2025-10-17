/** biome-ignore-all lint/style/noMagicNumbers: Pass from cents to dollar */
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { orpc } from "@/utils/orpc";
import {
  currencyFormatterBs,
  currencyFormatterUS,
  dateFormatter,
} from "@/lib/formatters";

export const Route = createFileRoute("/product/$productId")({
  component: RouteComponent,
});

function RouteComponent() {
  const params = Route.useParams();

  const productInfo = useQuery(
    orpc.products.getProduct.queryOptions({ input: { id: params.productId } })
  );
  const productBatches = useQuery(
    orpc.productBatches.listProductBatchs.queryOptions({
      input: { productId: params.productId },
    })
  );

  const metric = [
    { label: "Available Stock", value: productInfo.data?.availableStock },
    {
      label: "Available Stock Cost",
      value: currencyFormatterUS.format(
        (productInfo.data?.stockCost ?? 0) / 100
      ),
    },
    {
      label: "Available Stock Cost Bs",
      value: currencyFormatterBs.format(
        (productInfo.data?.stockCostBs ?? 0) / 100
      ),
    },
  ];
  return (
    <div className="mx-auto my-8 w-full max-w-[1200px] space-y-8">
      <div>
        <h1 className="font-bold text-4xl">{productInfo.data?.name}</h1>
        <p className="text-muted-foreground">{productInfo.data?.description}</p>
      </div>
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-lg text-muted-foreground">Product Information</h2>
          <div className="space-y-2">
            {metric.map((m) => (
              <div className="flex justify-between text-lg" key={m.label}>
                <p className="font-bold">{m.label}</p>
                <p>{m.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-lg text-muted-foreground">Product Batches</h2>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Quantity</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Exchange Rate</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productBatches.data?.map((productBatch) => (
                <TableRow key={productBatch.id}>
                  <TableCell>{productBatch.quantity}</TableCell>
                  <TableCell>{productBatch.costUs / 100}</TableCell>
                  <TableCell>{productBatch.exchangeRateCents / 100}</TableCell>
                  <TableCell>
                    {dateFormatter.format(productBatch.createdAt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
