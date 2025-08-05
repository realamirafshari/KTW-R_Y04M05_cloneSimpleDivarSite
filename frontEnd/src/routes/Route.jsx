import { Routes, Route, Navigate } from "react-router-dom";

import HomePage from "../pages/HomePage";
import AuthPage from "../pages/AuthPage";
import DashboardPage from "../pages/DashboardPage";
import AdminPage from "../pages/AdminPage";
import PageNotFound from "../pages/404";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "../services/user";
// import Loader from "../components/module/Loader";

const Router = () => {
  const { isLoading, data } = useQuery({
    queryKey: ["profile"],
    queryFn: getUserProfile,
  });

  // if (isLoading) return <Loader />;

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="dashboard"
        element={data ? <DashboardPage /> : <Navigate to="/auth-page" />}
      />
      <Route
        path="auth-page"
        element={data ? <Navigate to="/dashboard" /> : <AuthPage />}
      />
      <Route
        path="admin-page"
        element={
          data && data.role === "ADMIN" ? <AdminPage /> : <Navigate to="/" />
        }
      />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

export default Router;
