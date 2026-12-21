import { NavLink, Outlet } from "react-router";

const linkStyle = ({ isActive }) => ({
  marginRight: "16px",
  fontWeight: isActive ? "bold" : "normal",
});

function Layout() {
  return (
    <div style={{ maxWidth: "640px", margin: "0 auto", padding: "16px" }}>
      <header style={{ borderBottom: "1px solid #ccc", paddingBottom: "12px" }}>
        <nav>
          <NavLink to="/" style={linkStyle}>홈</NavLink>
          <NavLink to="/reviews" style={linkStyle}>리뷰 목록</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;