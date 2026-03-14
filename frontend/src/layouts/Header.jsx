import { HiBars3 } from "react-icons/hi2";
import { useLocation } from "react-router-dom";

const pageTitles = {
  "/": "Dashboard",
  "/employees": "Employees",
  "/attendance": "Attendance",
};

export default function Header({ onMenuClick }) {
  const location = useLocation();
  const title = pageTitles[location.pathname] || "HRMS Lite";

  return (
    <header className="sticky top-0 z-20 h-16 flex items-center gap-4 px-6 bg-white/80 backdrop-blur-xl border-b border-surface-200/60">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg text-surface-500 hover:bg-surface-100 transition-colors"
      >
        <HiBars3 className="w-5 h-5" />
      </button>
      <h2 className="text-sm font-semibold text-surface-900">{title}</h2>
      <div className="flex-1" />
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
          <span className="text-xs font-bold text-white">A</span>
        </div>
      </div>
    </header>
  );
}
