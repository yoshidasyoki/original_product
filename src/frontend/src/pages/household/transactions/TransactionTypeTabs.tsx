import type { TransactionType } from "../../../types/household";

const types: { value: TransactionType; label: string }[] = [
  { value: "expense", label: "支出" },
  { value: "income", label: "収入" },
];

type TransactionTypeTabsProps = {
  type: TransactionType;
  onChange: (type: TransactionType) => void;
};
export default function TransactionTypeTabs({
  type,
  onChange,
}: TransactionTypeTabsProps) {
  return (
    <div className="grid grid-cols-2 border-b border-gray-300">
      {types.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => onChange(item.value)}
          className={`
            py-3 text-base font-medium
            border-b-2 cursor-pointer
            transition-colors duration-200
            ${
              type === item.value
                ? "border-theme-300 text-theme-700"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }
          `}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
