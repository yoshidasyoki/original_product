import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";

type InputProps = ComponentProps<"input"> & {
  error?: string;
};

export default function Input({
  error,
  className = "",
  type,
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  return (
    <>
      <div className="relative">
        <input
          {...props}
          type={isPassword && showPassword ? "text" : type}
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

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>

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
