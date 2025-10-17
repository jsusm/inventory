import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { Button, buttonVariants } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { client, orpc } from "@/utils/orpc";
import { useEffect } from "react";

export const Route = createFileRoute("/dashboard")({
  component: RouteComponent,
  beforeLoad: async () => {
    const session = await authClient.getSession();
    if (!session.data) {
      redirect({
        to: "/login",
        throw: true,
      });
    }
    return { session };
  },
  loader: () => client.products.listProducts(),
});

function RouteComponent() {
  const productsData: Awaited<ReturnType<typeof client.products.listProducts>> =
    Route.useLoaderData();

  return (
    <div className="mx-auto my-8 w-full max-w-[1200px] space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-4xl">Products</h1>
        </div>
        <div>
          <Link
            to="/product/create"
            className={buttonVariants({ variant: "secondary" })}
          >
            Add Product
          </Link>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4">
        {productsData.map((product) => (
          <Link
            className={cn(
              buttonVariants({ variant: "outline" }),
              "w-full justify-start"
            )}
            key={product.id}
            params={{ productId: product.id }}
            to="/product/$productId"
            type="button"
          >
            <p>{product.name}</p>
            <p className="line-clamp-1 text-muted-foreground">
              {product.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
