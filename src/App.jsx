import { BrowserRouter, Routes, Route } from "react-router";
import ReviewListPage from "./pages/ReviewListPage";
import ReviewDetailPage from "./pages/ReviewDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ReviewNewPage from "./pages/ReviewNewPage";
import ReviewEditPage from "./pages/ReviewEditPage";
import { ToastProvider } from "./contexts/ToastContext";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/reviews" element={<ReviewListPage />} />
              <Route path="/reviews/:id" element={<ReviewDetailPage />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/reviews/new" element={<ReviewNewPage />} />
                <Route path="/reviews/:id/edit" element={<ReviewEditPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;