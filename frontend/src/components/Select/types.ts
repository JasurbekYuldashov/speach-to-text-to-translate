import type { Control, FieldValues } from "react-hook-form";

export interface SelectProps {
  options: { label: string; value: string }[];
  control: Control<FieldValues, any, FieldValues>;
  name: string;
  defaultValue?: string;
}
