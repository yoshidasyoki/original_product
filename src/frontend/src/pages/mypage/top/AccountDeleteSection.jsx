import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function AccountDeleteSection() {
  return (
    <section>
      <h2 className="text-xl font-medium mb-3">アカウント削除</h2>

      <p className="text-sm text-gray-600 leading-relaxed mb-3">
        サービスの利用を終了する場合は、 こちらから退会手続きを行えます。
      </p>

      <Link
        to="/mypage/withdrawal"
        className="
          inline-flex items-center gap-2
          text-sm text-red-500
          underline underline-offset-4
          hover:text-red-700
          transition-colors duration-200
        "
      >
        退会手続きへ進む
        <ArrowRight size={16} />
      </Link>
    </section>
  );
}
