/** biome-ignore-all lint/style/noMagicNumbers: Pass from cents to dollar */
import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  currencyFormatterBs,
  currencyFormatterUS,
  dateFormatter,
} from "@/lib/formatters";
import { orpc } from "@/utils/orpc";
import { Button, buttonVariants } from "@/components/ui/button";
import { LucideTrash } from "lucide-react";
import AlertDialogDestructive from "@/components/delete-dialog";
import AlertDestructuveDialog from "@/components/delete-dialog";

export const Route = createFileRoute("/product/$productId")({
  component: RouteComponent,
});

function RouteComponent() {
  const params = Route.useParams();
  const navigate = useNavigate();

  const deleteMutation = useMutation(
    orpc.products.deleteProduct.mutationOptions()
  );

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

  const handleDeleteProduct = () => {
    deleteMutation.mutate({ id: params.productId });
    navigate({ to: "/dashboard" });
  };
  return (
    <div className="mx-auto my-8 w-full max-w-[1200px] space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-bold text-4xl">{productInfo.data?.name}</h1>
          <p className="text-muted-foreground">
            {productInfo.data?.description}
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/product/update/$productId"
            params={{ productId: params.productId }}
            className={buttonVariants({ variant: "secondary" })}
          >
            Update
          </Link>
          <AlertDestructuveDialog
            onAccept={handleDeleteProduct}
            title="Are you Shure"
            description="All the information will be permanently deleted, and the information related to this product like batches will be deleted as well"
          >
            Delete
          </AlertDestructuveDialog>
        </div>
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
