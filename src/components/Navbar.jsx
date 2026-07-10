import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `px-3 py-2 text-sm font-medium transition-colors ${
    isActive ? "text-teal" : "text-muted hover:text-text"
  }`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-bg/90 backdrop-blur border-b border-border">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 font-display font-semibold text-lg">
          <span className="w-2 h-2 rounded-full bg-teal inline-block" />
          AskYourDocs
        </NavLink>
        <div className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/demo" className={linkClass}>Try the Demo</NavLink>
          <NavLink to="/history" className={linkClass}>History</NavLink>
        </div>
      </nav>
    </header>
  );
}
