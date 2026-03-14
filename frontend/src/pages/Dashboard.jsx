import { useEffect, useState } from "react";
import {
  HiCalendarDays,
  HiCheckCircle,
  HiUserGroup,
  HiXCircle,
} from "react-icons/hi2";
import { dashboardApi } from "../services/api";
import { SkeletonCard } from "../components/ui/Skeleton";
import PageHeader from "../components/ui/PageHeader";
import StatCard from "../components/ui/StatCard";

const cards = [
  {
    key: "total_employees",
    label: "Total Employees",
    icon: HiUserGroup,
    gradient: "bg-gradient-to-br from-brand-500 to-brand-700",
  },
  {
    key: "present_today",
    label: "Present Today",
    icon: HiCheckCircle,
    gradient: "bg-gradient-to-br from-emerald-500 to-emerald-700",
  },
  {
    key: "absent_today",
    label: "Absent Today",
    icon: HiXCircle,
    gradient: "bg-gradient-to-br from-red-500 to-red-600",
  },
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

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of your HR operations"
      />

      {error && (
        <div className="mb-6 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
          : data &&
            cards.map((card, i) => (
              <StatCard
                key={card.key}
                label={card.label}
                value={data[card.key]}
                icon={card.icon}
                gradient={card.gradient}
                delay={i * 0.1}
              />
            ))}
      </div>

      {!loading && data && (
        <div className="mt-8 glass-panel-solid rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-surface-900 mb-4">Quick Info</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-surface-600">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
              <HiCalendarDays className="w-5 h-5 text-brand-500" />
              <span>
                Today:{" "}
                <span className="font-medium text-surface-900">
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-50">
              <HiUserGroup className="w-5 h-5 text-brand-500" />
              <span>
                Attendance rate:{" "}
                <span className="font-medium text-surface-900">
                  {data.total_employees > 0
                    ? Math.round(
                        (data.present_today / data.total_employees) * 100,
                      )
                    : 0}
                  %
                </span>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
