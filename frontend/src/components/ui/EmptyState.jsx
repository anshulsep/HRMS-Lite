import { motion } from "framer-motion";
import { HiInboxStack } from "react-icons/hi2";

export default function EmptyState({ icon: Icon = HiInboxStack, message, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 text-center"
    >
      <div className="p-4 rounded-2xl bg-surface-100 mb-4">
        <Icon className="w-8 h-8 text-surface-400" />
      </div>
      <p className="text-surface-500 text-sm font-medium">{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </motion.div>
  );
}
