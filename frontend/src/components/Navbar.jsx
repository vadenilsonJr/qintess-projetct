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
      className="navbar navbar-expand-lg px-3 mb-4 shadow-sm"
      style={{
        backgroundColor: dark ? "#121212" : "#6A0DAD", // roxo no claro, escuro no dark
        transition: "background-color 0.3s ease",
      }}
    >
      {/* 🔹 Logo Qintess (horizontal, sem texto adicional) */}
      <Link to="/" className="navbar-brand d-flex align-items-center">
        <img
          src="/qintess-logo.png"
          alt="Logo Qintess"
          className="d-inline-block align-text-top"
          style={{
            height: "42px", // altura reduzida, largura automática
            width: "auto",
            filter: dark ? "invert(1)" : "none",
            transition: "filter 0.3s ease, transform 0.2s ease",
          }}
        />
      </Link>

      {/* 🔹 Navegação principal */}
      <div className="navbar-nav ms-auto d-flex align-items-center">
        <Link
          to="/dashboard"
          className={`nav-link ${
            pathname === "/dashboard" ? "active fw-semibold" : ""
          }`}
          style={{
            color: "white",
            opacity: pathname === "/dashboard" ? 1 : 0.85,
            transition: "opacity 0.2s ease",
          }}
        >
          Funcionários & Dependentes
        </Link>

        {/* 🔹 Botão modo claro/escuro */}
        <button
          className={`btn btn-sm ms-3 ${
            dark ? "btn-light" : "btn-outline-light"
          }`}
          onClick={() => setDark((v) => !v)}
        >
          {dark ? "☀️ Claro" : "🌙 Escuro"}
        </button>
      </div>
    </nav>
  );
}
