import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { orpc } from "@/utils/orpc";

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
});

function RouteComponent() {
  const productsData = useQuery(orpc.products.listProducts.queryOptions());

  return (
    <div className="mx-auto my-8 w-full max-w-[1200px] space-y-8">
      <h1 className="font-bold text-4xl">Products</h1>
      <div className="flex flex-col items-center gap-4">
        {productsData.isLoading ? (
          <Spinner />
        ) : (
          productsData.data?.map((product) => (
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
          ))
        )}
      </div>
    </div>
  );
}
