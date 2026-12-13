import { Link } from "react-router-dom";
import { SquarePen, Trash2 } from "lucide-react";

import type { Transaction } from "../../../types/household";
import { TRANSACTION_TYPES } from "./colorParams";

const headers = ["日付", "種別", "カテゴリ", "メモ", "金額", "編集", "削除"];

type TransactionListSectionProps = {
  transactions: Transaction[];
  onDelete: (id: number) => void;
};
export default function TransactionListSection({
  transactions,
  onDelete,
}: TransactionListSectionProps) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-center mb-8">収支一覧</h2>

      <div className="w-full overflow-x-auto border border-gray-200 rounded-lg">
        <table className={`w-full ${transactions.length ? "min-w-[700px]" : ""} text-sm`}>
          <thead className="bg-gray-100">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  className="px-4 py-3 font-medium whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center text-gray-500 py-12">
                  この月の収支データはありません。
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => {
                const isIncome = transaction.type === "income";

                return (
                  <tr
                    key={transaction.id}
                    className="h-12 whitespace-nowrap border-t border-gray-200 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 text-center">
                      {transaction.date.replaceAll("-", "/")}
                    </td>

                    <td className="px-4 py-3 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs ${
                          isIncome
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {TRANSACTION_TYPES[transaction.type]}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      {transaction.category.name}
                    </td>

                    <td className="min-w-32 px-4 py-3">
                      {transaction.memo || "−"}
                    </td>

                    <td
                      className={`px-4 py-3 text-right ${
                        isIncome ? "text-green-600" : "text-gray-700"
                      }`}
                    >
                      {Number(transaction.amount).toLocaleString()}円
                    </td>

                    {/* 編集 */}
                    <td className="px-2 py-0">
                      <Link
                        aria-label="編集"
                        to={`/household/transactions/${transaction.id}/edit`}
                        className="flex items-center justify-center mx-auto size-11 text-gray-500 hover:text-theme-700"
                      >
                        <SquarePen size={17} />
                      </Link>
                    </td>

                    {/* 削除 */}
                    <td className="px-2 py-0">
                      <button
                        type="button"
                        aria-label="削除"
                        onClick={() => onDelete(transaction.id)}
                        className="flex items-center justify-center mx-auto size-11 text-gray-500 hover:text-red-500 cursor-pointer"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
