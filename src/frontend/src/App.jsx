import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./routes/ProtectedRoute";
import GuestRoute from "./routes/GuestRoute";
import HomePage from "./pages/home";
import LoginPage from "./pages/login";
import UserCratePage from "./pages/users/create";
import MyPage from "./pages/mypage/top";
import AccountEditPage from "./pages/mypage/account/edit";
import PasswordEditPage from "./pages/mypage/password";
import AccountDeletePage from "./pages/mypage/account/delete";
import LearningListPage from "./pages/learning/list";
import LearningProgressEditPage from "./pages/learning/edit";
import Step1Page from "./pages/learning/curriculums/step1";
import Step2Page from "./pages/learning/curriculums/step2/top";
import TransactionCreatePage from "./pages/learning/curriculums/step2/transactions/create";
import TransactionEditPage from "./pages/learning/curriculums/step2/transactions/edit";
import Step3Page from "./pages/learning/curriculums/step3";
import Step4Page from "./pages/learning/curriculums/step4";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* ログイン状態によらずアクセス可能 */}
        <Route path="/" element={<HomePage />} />
        <Route path="/learning" element={<LearningListPage />} />
        <Route path="/learning/step1" element={<Step1Page />} />
        <Route path="/learning/step3" element={<Step3Page />} />
        <Route path="/learning/step4" element={<Step4Page />} />

        {/* ログイン状態でのみアクセス可能 */}
        <Route element={<ProtectedRoute />}>
          <Route path="/learning/step2" element={<Step2Page />} />
          <Route path="/household/transactions/create" element={<TransactionCreatePage />} />
          <Route path="/household/transactions/:id/edit" element={<TransactionEditPage />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/mypage/account" element={<AccountEditPage />} />
          <Route path="/mypage/password" element={<PasswordEditPage />} />
          <Route path="/mypage/withdrawal" element={<AccountDeletePage />} />
          <Route path="/mypage/learning" element={<LearningProgressEditPage />} />
        </Route>
      </Route>

      {/* 未ログイン状態でのみアクセス可能 */}
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/users/create" element={<UserCratePage />} />
      </Route>
    </Routes>
  );
}
