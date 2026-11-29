import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/home";
import LoginPage from "./pages/login";
import UserCratePage from "./pages/users/create";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />
      <Route path="/users/create" element={<UserCratePage />} />
    </Routes>
  );
}
