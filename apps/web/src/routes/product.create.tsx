/** biome-ignore-all lint/correctness/noChildrenProp: <explanation> */
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { useAppForm } from "@/lib/form";
import { orpc } from "@/utils/orpc";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";

export const Route = createFileRoute("/product/create")({
  component: RouteComponent,
});

const productSchema = z.object({
  name: z.string().min(2),
  description: z.string(),
});

function RouteComponent() {
  const createProduct = useMutation(
    orpc.products.createProduct.mutationOptions()
  );

  const navigate = useNavigate();

  const form = useAppForm({
    defaultValues: {
      name: "",
      description: "",
    },
    validators: {
      onChange: productSchema,
    },

    onSubmit: async ({ value }) => {
      await createProduct.mutateAsync({
        desc: value.description,
        name: value.name,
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
          <FieldLegend>Create Product</FieldLegend>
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
