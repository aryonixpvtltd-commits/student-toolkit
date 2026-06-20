import type { InputHTMLAttributes } from "react";

type InputFieldProps = {
  label: string;
  hint?: string;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function InputField({ label, hint, error, id, className = "", ...props }: InputFieldProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;

  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-mist/90">{label}</span>
      <input
        id={inputId}
        aria-describedby={describedBy}
        aria-invalid={Boolean(error)}
        className={`focus-ring w-full rounded-xl border border-white/12 bg-ink/55 px-4 py-3 text-sm text-white placeholder:text-mist/35 transition duration-200 hover:border-white/20 ${className}`}
        {...props}
      />
      {error ? (
        <span id={`${inputId}-error`} className="mt-2 block text-xs text-[#ffb4a8]">
          {error}
        </span>
      ) : hint ? (
        <span id={`${inputId}-hint`} className="mt-2 block text-xs text-mist/48">
          {hint}
        </span>
      ) : null}
    </label>
  );
}
