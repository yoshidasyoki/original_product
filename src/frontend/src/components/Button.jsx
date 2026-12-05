import { Link } from "react-router-dom";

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
  onClick,
  disabled = false,
}) {
  const buttonClassName = `
    inline-flex items-center justify-center gap-3
    border rounded-lg font-medium
    transition-colors duration-200
    ${borderColor}
    ${bgColor}
    ${textColor}
    ${hoverBorderColor}
    ${hoverBgColor}
    ${hoverTextColor}
    ${className}
    ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
  `;

  if (to) {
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
