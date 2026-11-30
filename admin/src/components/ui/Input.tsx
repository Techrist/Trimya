import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

const LABEL = "block text-sm font-medium text-text";
const FIELD =
  "w-full rounded-xl border bg-surface text-base text-text transition-[border-color,box-shadow] placeholder:text-text-dim/80 hover:border-text-dim focus:border-primary-ink focus:outline-none focus:ring-4 focus:ring-primary/15 sm:text-sm";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, id, ...rest }, ref) => (
    <div className="space-y-1.5">
      {label ? (
        <label htmlFor={id} className={LABEL}>
          {label}
        </label>
      ) : null}
      <input
        ref={ref}
        id={id}
        aria-invalid={error ? true : undefined}
        className={cn(
          FIELD,
          "h-12 px-3.5",
          error ? "border-danger" : "border-border",
          className,
        )}
        {...rest}
      />
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : hint ? (
        <p className="text-xs text-text-dim">{hint}</p>
      ) : null}
    </div>
  ),
);
Input.displayName = "Input";

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    label?: string;
    hint?: string;
    error?: string;
  }
>(({ className, label, hint, error, id, ...rest }, ref) => (
  <div className="space-y-1.5">
    {label ? (
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
    ) : null}
    <textarea
      ref={ref}
      id={id}
      aria-invalid={error ? true : undefined}
      className={cn(
        FIELD,
        "min-h-[120px] px-3.5 py-3",
        error ? "border-danger" : "border-border",
        className,
      )}
      {...rest}
    />
    {error ? (
      <p className="text-xs text-danger">{error}</p>
    ) : hint ? (
      <p className="text-xs text-text-dim">{hint}</p>
    ) : null}
  </div>
));
Textarea.displayName = "Textarea";
