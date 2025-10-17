import { useFieldContext } from "@/lib/form";
import { Field, FieldDescription, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";

export function TextInput({
  label,
  description,
}: {
  label: string;
  description?: string;
}) {
  const field = useFieldContext<string>();
  const showError = field.state.meta.isDirty && field.state.meta.errors.length;
  return (
    <Field>
      <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
      <Input
        id={field.name}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        type="text"
        value={field.state.value}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      {showError ? (
        <FieldError>{field.state.meta.errors[0].message}</FieldError>
      ) : null}
    </Field>
  );
}
