import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import GuestRoute from "./routes/GuestRoute";

import HomePage from "./pages/home";
import LoginPage from "./pages/login";
import UserCreatePage from "./pages/users/create";

import MyPage from "./pages/mypage";
import AccountEditPage from "./pages/mypage/account";
import PasswordEditPage from "./pages/mypage/password";
import AccountDeletePage from "./pages/mypage/withdrawal";
import LearningProgressEditPage from "./pages/mypage/learning";

import LearningListPage from "./pages/learning/list";
import Step1Page from "./pages/learning/step1";
import Step2Page from "./pages/learning/step2";
import TransactionCreatePage from "./pages/household/transactions/create";
import TransactionEditPage from "./pages/household/transactions/edit";
import Step3Page from "./pages/learning/step3";
import Step4Page from "./pages/learning/step4";

import NotFoundPage from "./pages/errors/404page";
import ForbiddenPage from "./pages/errors/403page";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* ログイン状態によらずアクセス可能 */}
        <Route path="/" element={<HomePage />} />
        <Route path="/learning/list" element={<LearningListPage />} />
        <Route path="/learning/step1" element={<Step1Page />} />
        <Route path="/learning/step3" element={<Step3Page />} />
        <Route path="/learning/step4" element={<Step4Page />} />

        {/* エラーページ */}
        <Route path="/errors/403page" element={<ForbiddenPage />} />
        <Route path="/errors/404page" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />

        {/* 認証済みユーザーがアクセス可能（ゲストユーザ含む） */}
        <Route element={<ProtectedRoute />}>
          <Route path="/learning/step2" element={<Step2Page />} />
          <Route path="/household/transactions/create" element={<TransactionCreatePage />} />
          <Route path="/household/transactions/:id/edit" element={<TransactionEditPage />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/mypage/learning" element={<LearningProgressEditPage />} />
        </Route>

        {/* 認証済みユーザーがアクセス可能（ゲストユーザ除く） */}
        <Route element={<ProtectedRoute requiresRegularUser={true} />}>
          <Route path="/mypage/account" element={<AccountEditPage />} />
          <Route path="/mypage/password" element={<PasswordEditPage />} />
          <Route path="/mypage/withdrawal" element={<AccountDeletePage />} />
        </Route>
      </Route>

      {/* 未ログイン状態でのみアクセス可能 */}
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/users/create" element={<UserCreatePage />} />
      </Route>
    </Routes>
  );
}
