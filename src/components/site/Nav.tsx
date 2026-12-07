import { Link, useLocation } from "react-router-dom";

const Nav = () => {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  return (
    <nav className="site-nav">
      <Link to="/" className="nav-brand" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="nav-diamond" />
        <span>SOLUSITE MEDIA</span>
      </Link>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", justifyContent: "flex-end" }}>
        <Link to="/" className={`nav-cta${onHome ? " is-active" : ""}`} aria-current={onHome ? "page" : undefined}>Web Design</Link>
        <Link to="/marketing" className={`nav-cta${pathname === "/marketing" ? " is-active" : ""}`} aria-current={pathname === "/marketing" ? "page" : undefined}>Marketing</Link>
        <Link to="/referral" className="nav-cta">Refer & Earn</Link>
        <a href={onHome ? "#contact" : "/#contact"} className="nav-cta nav-contact">Get in touch</a>
      </div>
    </nav>
  );
};

export default Nav;
