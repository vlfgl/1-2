import { Link, NavLink, Outlet } from "react-router";

function Layout() {
  return (
    <div>
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="brand">🎬 영화 리뷰</Link>
          <nav className="nav">
            <NavLink to="/" end>홈</NavLink>
            <NavLink to="/reviews">리뷰 목록</NavLink>
          </nav>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;