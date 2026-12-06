import { Route, Routes } from "react-router";
import Layout from "../layout/Layout";
import HomePage from "../components/HomePage";
import LoginPage from "../components/LoginPage";

const AppRouter = () => {
  return (
    <Routes>
      {/* Layout */}
      <Route path="/" element={<Layout />}>
        {/* Home */}
        <Route index element={<HomePage />} />
      </Route>

      {/* Login */}
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  );
};

export default AppRouter;
