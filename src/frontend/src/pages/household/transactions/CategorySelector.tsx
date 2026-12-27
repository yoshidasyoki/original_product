import type { Category } from "../../../types/household";
import { CATEGORY_ICONS, DEFAULT_CATEGORY_ICON } from "./iconParams";

type CategorySelectorProps = {
  categories: Category[];
  selectedId: number | null;
  onChange: (categoryId: number) => void;
  isLoading?: boolean;
};

export default function CategorySelector({
  categories,
  selectedId,
  onChange,
  isLoading = false,
}: CategorySelectorProps) {
  if (isLoading) {
    return (
      <p className="text-center text-gray-500 py-10">カテゴリを読み込み中...</p>
    );
  }

  if (categories.length === 0) {
    return (
      <p className="text-center text-gray-500 py-10">カテゴリがありません。</p>
    );
  }

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 sm:gap-4">
      {categories.map((category) => {
        const Icon = CATEGORY_ICONS[category.icon] ?? DEFAULT_CATEGORY_ICON;

        const isSelected = selectedId === category.id;

        return (
          <button
            key={category.id}
            type="button"
            onClick={() => onChange(category.id)}
            className={`
              flex flex-col items-center justify-center
              gap-3 min-h-24 px-2 py-4
              border rounded-lg cursor-pointer
              transition-colors duration-200
              ${
                isSelected
                  ? "border-theme-300 bg-green-50 text-theme-700 ring-1 ring-theme-300"
                  : "border-gray-300 text-gray-600 hover:bg-gray-50"
              }
            `}
          >
            <Icon size={28} strokeWidth={1.8} />

            <span className="text-xs sm:text-sm">{category.name}</span>
          </button>
        );
      })}
    </div>
  );
}
