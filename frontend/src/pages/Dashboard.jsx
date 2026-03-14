import { useEffect, useState } from "react";
import { dashboardApi } from "../api";
import Spinner from "../components/Spinner";

const cards = [
  { key: "total_employees", label: "Total Employees", color: "bg-blue-500" },
  { key: "present_today", label: "Present Today", color: "bg-green-500" },
  { key: "absent_today", label: "Absent Today", color: "bg-red-500" },
];

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    dashboardApi
      .get()
      .then((res) => setData(res.data))
      .catch(() => setError("Failed to load dashboard data"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error)
    return <p className="text-center text-red-500 py-12">{error}</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div
            key={card.key}
            className="rounded-xl shadow-sm overflow-hidden border border-gray-100"
          >
            <div className={`${card.color} h-2`} />
            <div className="p-6">
              <p className="text-sm text-gray-500 mb-1">{card.label}</p>
              <p className="text-3xl font-bold">{data[card.key]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
