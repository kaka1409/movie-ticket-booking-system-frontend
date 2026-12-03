"use client";

import { useId } from "react";
import FormField, { type FormFieldSize } from "./FormField";

export interface TextareaFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  icon?: React.ElementType;
  label?: string;
  id?: string;
  rows?: number;
  error?: string;
  hint?: string;
  disabled?: boolean;
  required?: boolean;
  size?: FormFieldSize;
  uppercaseLabel?: boolean;
  className?: string;
  maxLength?: number;
}

/**
 * Multiline sibling of {@link InputField} — same FormField chrome (label,
 * icon, error/hint) around a `<textarea>` instead of an `<input>`.
 */
export default function TextareaField({
  value,
  onChange,
  placeholder,
  icon,
  label,
  id: customId,
  rows = 4,
  error,
  hint,
  disabled,
  required,
  size = "md",
  uppercaseLabel,
  className,
  maxLength,
}: TextareaFieldProps) {
  const generatedId = useId();
  const inputId = customId || generatedId;

  return (
    <FormField
      id={inputId}
      label={label}
      icon={icon}
      disabled={disabled}
      required={required}
      error={error}
      hint={hint}
      size={size}
      uppercaseLabel={uppercaseLabel}
      className={className}
    >
      <textarea
        id={inputId}
        value={value}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="flex-1 min-w-0 resize-y bg-transparent py-1 text-(--color-text-primary) outline-none placeholder:text-(--color-text-muted) disabled:cursor-not-allowed"
      />
    </FormField>
  );
}
