import type { ComponentProps } from "react";

type InputProps = ComponentProps<"input"> & {
  error?: string;
};

export default function Input({ error, className = "", ...props }: InputProps) {
  return (
    <>
      <input
        {...props}
        className={`
          w-full border rounded-md
          px-3 py-2 outline-none focus:ring-1
          ${
            error
              ? "border-red-600 focus:ring-red-600"
              : "border-gray-300 focus:ring-gray-300"
          }
          ${className}
        `}
      />

      {error && (
        <p
          id={props.id ? `${props.id}-error` : undefined}
          className="text-red-600 text-xs mt-1"
        >
          {error}
        </p>
      )}
    </>
  );
}
