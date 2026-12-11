import { useLocation } from "react-router-dom";

import ErrorPage from "../../../components/ErrorPage";

type ErrorPageState = {
  buttonLabel?: string;
  buttonTo?: string;
};

export default function NotFoundPage() {
  const location = useLocation();
  const state = location.state as ErrorPageState | null;

  return (
    <ErrorPage
      status={404}
      title="ページが見つかりません"
      description="お探しのページは存在しないか、削除された可能性があります。"
      buttonLabel={state?.buttonLabel ?? "トップページへ戻る"}
      to={state?.buttonTo ?? "/"}
    />
  );
}
