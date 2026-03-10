"use client";

import * as React from "react";
import { Control, FieldPath, FieldValues } from "react-hook-form";
import { Input } from "./input";
import { FormField, FormItem, FormLabel, FormMessage, FormControl } from "./form";
import { cn } from "@/lib/utils";

type FormInputProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: FieldPath<TFieldValues>;
  label?: string;
  type?: string;
  placeholder?: string;
  className?: string;
  leftIcon?: React.ReactNode;
};

export function FormInput<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  type = "text",
  placeholder,
  className,
  leftIcon,
}: FormInputProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel className="text-xs">{label}</FormLabel>}
          <FormControl>
            <div className="relative">
              {leftIcon && (
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {leftIcon}
                </span>
              )}
              <Input
                {...field}
                type={type}
                placeholder={placeholder}
                className={cn(leftIcon && "pl-9", className)}
              />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}

