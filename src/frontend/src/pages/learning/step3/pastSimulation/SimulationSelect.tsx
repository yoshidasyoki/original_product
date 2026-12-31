import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";

export default function SimulationSelect(props: ComponentProps<"select">) {
  return (
    <div className="relative min-w-0">
      <select
        {...props}
        className="
          w-full cursor-pointer appearance-none rounded-full border border-gray-300
          bg-white py-2.5 pl-3 pr-9 text-sm font-medium text-gray-800 shadow-sm
          transition-colors focus:border-gray-200 focus:outline-none focus:ring-4
          focus:ring-gray-100 disabled:cursor-wait disabled:opacity-60
          supports-[appearance:base-select]:[appearance:base-select]
          [&::picker-icon]:hidden [&::picker(select)]:[appearance:base-select]
          [&::picker(select)]:my-1.5 [&::picker(select)]:p-1.5
          [&::picker(select)]:max-h-[min(18rem,45vh)] [&::picker(select)]:overflow-y-auto
          [&::picker(select)]:rounded-2xl [&::picker(select)]:border
          [&::picker(select)]:border-gray-300 [&::picker(select)]:shadow-lg
          [&_option]:rounded-[10px] [&_option]:p-2 [&_option]:text-sm
          [&_option::checkmark]:hidden [&_option:hover]:bg-gray-300
          [&_option:focus-visible]:bg-gray-100 [&_option:checked]:bg-gray-200
          [&_option:checked]:font-semibold [&_option:checked]:text-gray-800
        "
      />
      <ChevronDown
        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-600"
      />
    </div>
  );
}
