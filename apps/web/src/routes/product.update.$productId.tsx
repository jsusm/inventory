/** biome-ignore-all lint/correctness/noChildrenProp: Used in tanstackform */
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { useAppForm } from "@/lib/form";
import { client, orpc } from "@/utils/orpc";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";

export const Route = createFileRoute("/product/update/$productId")({
  component: RouteComponent,
  loader: ({ params }) => client.products.getProduct({ id: params.productId }),
});

const productSchema = z.object({
  name: z.string().min(2),
  description: z.string(),
});

function RouteComponent() {
  const updateProduct = useMutation(
    orpc.products.updateProduct.mutationOptions()
  );

  const productData: Awaited<ReturnType<typeof client.products.getProduct>> =
    Route.useLoaderData();

  const navigate = useNavigate();

  const form = useAppForm({
    defaultValues: {
      name: productData.name,
      description: productData.description,
    },
    validators: {
      onChange: productSchema,
    },

    onSubmit: async ({ value }) => {
      await updateProduct.mutateAsync({
        desc: value.description,
        name: value.name,
        id: productData.id,
      });
      navigate({ to: "/dashboard" });
    },
  });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    form.handleSubmit(e);
  }

  return (
    <div className="grid place-items-center px-2">
      <form className="w-sm" onSubmit={handleSubmit}>
        <FieldSet>
          <FieldLegend>Update Product</FieldLegend>
          <FieldDescription>
            This product will be save in the server, then you can attach batches
            to it
          </FieldDescription>
          <FieldGroup>
            <form.AppField
              children={(field) => <field.TextInput label="Product Name" />}
              name="name"
            />
            <form.AppField
              children={(field) => (
                <field.TextInput label="Product Description" />
              )}
              name="description"
            />
            <form.AppForm>
              <Field orientation="horizontal">
                <form.SubmitButton label="Submit" />
              </Field>
            </form.AppForm>
          </FieldGroup>
        </FieldSet>
      </form>
    </div>
  );
}
