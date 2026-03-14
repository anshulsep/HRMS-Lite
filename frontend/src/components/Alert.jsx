const styles = {
  success: "bg-green-50 border-green-300 text-green-800",
  error: "bg-red-50 border-red-300 text-red-800",
};

export default function Alert({ type, message, onClose }) {
  if (!message) return null;
  return (
    <div
      className={`flex items-center justify-between border rounded-lg px-4 py-3 mb-4 text-sm ${styles[type]}`}
    >
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="ml-4 font-bold opacity-60 hover:opacity-100">
          &times;
        </button>
      )}
    </div>
  );
}
