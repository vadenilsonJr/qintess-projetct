import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { pathname } = useLocation();
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme-dark");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    document.body.classList.toggle("bg-dark", dark);
    document.body.classList.toggle("text-light", dark);
    localStorage.setItem("theme-dark", JSON.stringify(dark));
  }, [dark]);

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        dark ? "navbar-dark bg-black" : "navbar-dark bg-dark"
      } px-3 mb-4 shadow-sm`}
    >
      <Link to="/" className="navbar-brand fw-bold">
        <span className="text-info">Qintess</span> • Cadastros
      </Link>

      <div className="navbar-nav me-auto">
        <Link
          to="/dashboard"
          className={`nav-link ${
            pathname === "/dashboard" ? "active fw-semibold" : ""
          }`}
        >
          Funcionários & Dependentes
        </Link>
        <Link
          to="/api-tester"
          className={`nav-link ${
            pathname === "/api-tester" ? "active fw-semibold" : ""
          }`}
        >
          Teste API
        </Link>
      </div>

      <button
        className={`btn btn-sm ${dark ? "btn-light" : "btn-outline-light"}`}
        onClick={() => setDark((v) => !v)}
      >
        {dark ? "☀️ Claro" : "🌙 Escuro"}
      </button>
    </nav>
  );
}
