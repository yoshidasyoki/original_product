import { CircleCheck, CircleAlert, X } from "lucide-react";
import { useFlashMessage } from "../contexts/FlashMessageContext";

export default function FlashMessage() {
  const { flashMessage, clearFlashMessage } = useFlashMessage();

  if (!flashMessage) return null;

  const isSuccess = flashMessage.type === "success";

  const colorClass = isSuccess
    ? "bg-theme-100 border-theme-300 text-theme-700"
    : "bg-red-50 border-red-300 text-red-500";

  const Icon = isSuccess ? CircleCheck : CircleAlert;

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      className={`
        fixed top-20 left-1/2 -translate-x-1/2
        z-50 w-[calc(100%-2rem)] max-w-sm
        flex items-center gap-3
        rounded-lg border px-4 py-3
        shadow-md
        animate-[flash-message_4s_ease-in-out_forwards]
        ${colorClass}
      `}
    >
      <Icon size={20} className="shrink-0" />

      <p className="flex-1 text-center text-sm font-medium">
        {flashMessage.message}
      </p>

      <button
        type="button"
        onClick={clearFlashMessage}
        aria-label="メッセージを閉じる"
        className="shrink-0 cursor-pointer opacity-70 hover:opacity-100"
      >
        <X size={18} />
      </button>
    </div>
  );
}
