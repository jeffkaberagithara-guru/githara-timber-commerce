import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hint?: string;
  error?: string;
};

export function TextareaField({ label, hint, error, className, id, ...props }: TextareaFieldProps) {
  const textareaId = id ?? props.name ?? label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const hintId = hint ? `${textareaId}-hint` : undefined;
  const errorId = error ? `${textareaId}-error` : undefined;
  return (
    <div className="space-y-2">
      <label htmlFor={textareaId} className="text-forest block text-sm font-semibold">
        {label}
      </label>
      <textarea
        id={textareaId}
        aria-describedby={cn(hintId, errorId) || undefined}
        aria-invalid={error ? true : undefined}
        className={cn(
          "text-ink placeholder:text-muted/80 w-full rounded-[var(--radius-md)] border bg-white px-4 py-3 text-base",
          error ? "border-danger" : "border-border",
          className,
        )}
        {...props}
      />
      {hint ? (
        <p id={hintId} className="text-muted text-sm">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-danger text-sm" role="status">
          {error}
        </p>
      ) : null}
    </div>
  );
}
