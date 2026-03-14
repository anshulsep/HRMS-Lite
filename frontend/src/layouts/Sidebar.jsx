import { AnimatePresence, motion } from "framer-motion";
import {
  HiCalendarDays,
  HiChevronLeft,
  HiSquares2X2,
  HiUserGroup,
} from "react-icons/hi2";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", icon: HiSquares2X2, label: "Dashboard" },
  { to: "/employees", icon: HiUserGroup, label: "Employees" },
  { to: "/attendance", icon: HiCalendarDays, label: "Attendance" },
];

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 256 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="fixed left-0 top-0 bottom-0 z-30 flex flex-col bg-white border-r border-surface-200/60"
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-surface-100">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-sm">HR</span>
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-semibold text-surface-900 whitespace-nowrap"
              >
                HRMS Lite
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
                isActive
                  ? "bg-brand-50 text-brand-700"
                  : "text-surface-500 hover:bg-surface-100 hover:text-surface-700"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-brand-50 rounded-xl"
                    transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                  />
                )}
                <link.icon className="w-5 h-5 flex-shrink-0 relative z-10" />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative z-10 whitespace-nowrap"
                    >
                      {link.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Collapse toggle */}
      <div className="px-3 py-4 border-t border-surface-100">
        <button
          onClick={onToggle}
          className="flex items-center justify-center w-full p-2 rounded-xl text-surface-400 hover:bg-surface-100 hover:text-surface-600 transition-all"
        >
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.25 }}>
            <HiChevronLeft className="w-5 h-5" />
          </motion.div>
        </button>
      </div>
    </motion.aside>
  );
}
