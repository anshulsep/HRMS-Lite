const styles = {
  Present: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Absent: "bg-red-50 text-red-600 border-red-200",
  default: "bg-surface-100 text-surface-600 border-surface-200",
};

export default function Badge({ variant = "default", children }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[variant] || styles.default}`}
    >
      {children}
    </span>
  );
}
