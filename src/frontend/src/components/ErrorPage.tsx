import Button from "./Button";

type Props = {
  status: number;
  title: string;
  description: string;
  buttonLabel: string;
  to: string;
};

export default function ErrorPage({
  status,
  title,
  description,
  buttonLabel,
  to,
}: Props) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 text-center">
      {/* ステータスコード */}
      <p className="text-4xl sm:text-6xl font-bold text-theme-700 mb-4">
        {status}
      </p>

      {/* タイトル */}
      <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
        {title}
      </h1>

      {/* 説明文 */}
      <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-md mb-8">
        {description}
      </p>

      {/* トップページへのリンク */}
      <Button to={to} className="px-6 py-3">
        {buttonLabel}
      </Button>
    </div>
  );
}
