import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/home";
import LoginPage from "./pages/login";
import UserCratePage from "./pages/users/create";
import AccountEditPage from "./pages/mypage/account/edit";
import PasswordEditPage from "./pages/mypage/password";
import AccountDeletePage from "./pages/mypage/account/delete";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/mypage/account" element={<AccountEditPage />} />
        <Route path="/mypage/password" element={<PasswordEditPage />} />
        <Route path="/mypage/withdrawal" element={<AccountDeletePage /> } />
      </Route>

      <Route path="/login" element={<LoginPage />} />
      <Route path="/users/create" element={<UserCratePage />} />
    </Routes>
  );
}
