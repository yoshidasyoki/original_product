import { LockKeyhole } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import Button from "../../components/Button";

export default function AccountSection() {
  const { user, isGuest } = useAuth();

  const editButtonProps = {
    disabled: isGuest,
    borderColor: "border-gray-400",
    bgColor: "bg-gray-100",
    textColor: "text-gray-700",
    hoverBorderColor: "hover:border-gray-400",
    hoverBgColor: "hover:bg-gray-200",
    className: "px-6 py-2 text-sm disabled:opacity-50",
  };

  return (
    <section>
      <h2 className="text-xl font-medium mb-6">アカウント情報</h2>

      <div className="space-y-4">
        {isGuest && (
          <p className="text-sm text-gray-500">
            ※ ゲストユーザはアカウント情報の変更を行えません。
          </p>
        )}

        {/* ユーザー情報 */}
        <div className="border border-gray-300 rounded-lg p-5 sm:p-6">
          <dl className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-4">
              <dt className="text-sm text-gray-600">ユーザー名</dt>

              <dd className="break-all">{user?.name}</dd>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-1 sm:gap-4">
              <dt className="text-sm text-gray-600">メールアドレス</dt>

              <dd className="break-all">{user?.email}</dd>
            </div>
          </dl>

          <div className="flex justify-end mt-4">
            <Button to="/mypage/account" {...editButtonProps}>
              編集する
              {isGuest && <LockKeyhole size={14} />}
            </Button>
          </div>
        </div>

        {/* パスワード */}
        <div className="border border-gray-300 rounded-lg p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <dl className="grid grid-cols-1 sm:grid-cols-[140px_1fr] items-center gap-1 sm:gap-4">
              <dt className="text-sm text-gray-600">パスワード</dt>

              <dd className="tracking-widest">●●●●●●●●</dd>
            </dl>

            <div className="ml-auto">
              <Button to="/mypage/password" {...editButtonProps}>
                編集する
                {isGuest && <LockKeyhole size={14} />}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
