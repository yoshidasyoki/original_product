import { useLocation } from "react-router-dom";

import ErrorPage from "../../../components/ErrorPage";

type ErrorPageState = {
  buttonLabel?: string;
  buttonTo?: string;
};

export default function ForbiddenPage() {
  const location = useLocation();
  const state = location.state as ErrorPageState | null;

  return (
    <ErrorPage
      status={403}
      title="アクセス権限がありません"
      description="このページを閲覧する権限がありません。"
      buttonLabel={state?.buttonLabel ?? "トップページへ戻る"}
      to={state?.buttonTo ?? "/"}
    />
  );
}
