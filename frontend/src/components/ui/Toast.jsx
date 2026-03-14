import { motion } from "framer-motion";
import { HiCheckCircle, HiXCircle, HiXMark } from "react-icons/hi2";

const config = {
  success: {
    icon: HiCheckCircle,
    bg: "bg-emerald-50 border-emerald-200",
    iconColor: "text-emerald-500",
    textColor: "text-emerald-800",
  },
  error: {
    icon: HiXCircle,
    bg: "bg-red-50 border-red-200",
    iconColor: "text-red-500",
    textColor: "text-red-800",
  },
};

export default function Toast({ type, message, onClose }) {
  const c = config[type];
  const Icon = c.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, scale: 0.95 }}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-glass min-w-[300px] ${c.bg}`}
    >
      <Icon className={`w-5 h-5 flex-shrink-0 ${c.iconColor}`} />
      <span className={`text-sm font-medium flex-1 ${c.textColor}`}>{message}</span>
      <button onClick={onClose} className="text-surface-400 hover:text-surface-600 transition-colors">
        <HiXMark className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
