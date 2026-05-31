import { Link, useLocation } from "react-router";
import { useEffect, useState } from "react";

export function Navigation() {
  const location = useLocation();
  const [glow, setGlow] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlow(true);
      setTimeout(() => setGlow(false), 200);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="text-[#FFE600] font-bold text-2xl tracking-widest"
            style={{
              fontFamily: "'Russo One', sans-serif",
              textShadow: glow
                ? "0 0 20px #FFE600, 0 0 40px #FFE600, 0 0 60px #FFE600"
                : "0 0 8px #FFE600, 0 0 12px #FFE600",
              transition: "text-shadow 0.2s"
            }}
          >
            ZEST
          </Link>

          <div className="flex items-center gap-8">
            {[
              { to: "/", label: "ГЛАВНАЯ" },
              { to: "/menu", label: "МЕНЮ" },
              { to: "/about", label: "О НАС" },
              { to: "/contacts", label: "КОНТАКТЫ" },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`text-sm font-bold tracking-wider transition-all duration-300 ${
                  isActive(to) && (to !== "/" || location.pathname === "/")
                    ? "text-[#FFE600]"
                    : "text-white hover:text-[#FFE600] hover:scale-110 hover:-translate-y-0.5"
                }`}
              >
                {label}
              </Link>
            ))}
            <button className="bg-[#FFE600] text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-[#FFE600]/90 hover:scale-105 hover:shadow-lg hover:shadow-[#FFE600]/50 transition-all duration-300">
              ЗАБРОНИРОВАТЬ
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
