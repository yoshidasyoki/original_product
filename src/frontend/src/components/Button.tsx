import { Link } from "react-router-dom";
import type { ReactNode, MouseEventHandler } from "react";

type ButtonProps = {
  children: ReactNode;
  to?: string;
  borderColor?: string;
  bgColor?: string;
  textColor?: string;
  hoverBorderColor?: string;
  hoverBgColor?: string;
  hoverTextColor?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
};

export default function Button({
  children,
  to,
  borderColor = "border-theme-300",
  bgColor = "bg-theme-300",
  textColor = "text-white",
  hoverBorderColor = "hover:border-theme-400",
  hoverBgColor = "hover:bg-theme-400",
  hoverTextColor = "",
  className = "",
  type = "button",
  disabled = false,
  onClick,
}: ButtonProps) {
  const buttonClassName = `
    inline-flex items-center justify-center gap-3
    border rounded-lg font-medium
    transition-colors duration-200
    ${borderColor}
    ${bgColor}
    ${textColor}
    ${disabled ? "" : hoverBorderColor}
    ${disabled ? "" : hoverBgColor}
    ${disabled ? "" : hoverTextColor}
    ${className}
    ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
  `;

  if (to && !disabled) {
    return (
      <Link to={to} className={buttonClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={buttonClassName}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
