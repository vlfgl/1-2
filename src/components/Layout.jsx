import { Link, NavLink, Outlet } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../contexts/ToastContext";
import { logOut } from "../lib/auth";

function Layout() {
  const { user } = useAuth();
  const showToast = useToast();

  async function handleLogout() {
    await logOut();
    showToast("로그아웃했습니다.");
  }

  return (
    <div>
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="brand">🎬 영화 리뷰</Link>
          <nav className="nav">
            <NavLink to="/" end>홈</NavLink>
            <NavLink to="/reviews">리뷰 목록</NavLink>
          </nav>
          <div className="header-user">
            {user ? (
              <>
                <span>{user.email}</span>
                <button type="button" className="link-button" onClick={handleLogout}>로그아웃</button>
              </>
            ) : (
              <NavLink to="/login">로그인</NavLink>
            )}
          </div>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;