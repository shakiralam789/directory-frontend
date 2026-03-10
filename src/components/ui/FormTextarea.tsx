"use client";

import { Control, FieldPath, FieldValues } from "react-hook-form";
import { Textarea } from "./textarea";
import { FormField, FormItem, FormLabel, FormMessage, FormControl } from "./form";

type FormTextareaProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  placeholder?: string;
  className?: string;
  rows?: number;
};

export function FormTextarea<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  className,
  rows = 3,
}: FormTextareaProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel className="text-xs">{label}</FormLabel>}
          <FormControl>
            <Textarea {...field} placeholder={placeholder} className={className} rows={rows} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

