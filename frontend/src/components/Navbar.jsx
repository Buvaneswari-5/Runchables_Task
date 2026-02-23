import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  const base =
    "px-3 py-2 rounded-md text-sm font-medium transition";
  const active =
    "bg-white text-blue-600";
  const inactive =
    "text-white hover:bg-white/10";

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-white font-bold text-lg">
          Runchables Task
        </h1>

        <div className="flex gap-4">
          <Link
            to="/"
            className={`${base} ${isActive("/") ? active : inactive}`}
          >
            Create Message
          </Link>

          <Link
            to="/database-messages"
            className={`${base} ${isActive("/database-messages") ? active : inactive}`}
          >
            Database Messages
          </Link>

          <Link
            to="/redis-messages"
            className={`${base} ${isActive("/redis-messages") ? active : inactive}`}
          >
            Redis Messages
          </Link>
        </div>
      </div>
    </nav>
  );
}