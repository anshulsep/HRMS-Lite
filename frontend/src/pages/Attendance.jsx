import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  HiCalendarDays,
  HiCheckCircle,
  HiFunnel,
  HiXCircle,
} from "react-icons/hi2";
import Badge from "../components/ui/Badge";
import EmptyState from "../components/ui/EmptyState";
import PageHeader from "../components/ui/PageHeader";
import { SkeletonTable } from "../components/ui/Skeleton";
import useToast from "../hooks/useToast";
import { attendanceApi, employeeApi } from "../services/api";

export default function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [form, setForm] = useState({
    employee_id: "",
    date: new Date().toISOString().slice(0, 10),
    status: "Present",
  });
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();

  useEffect(() => {
    employeeApi
      .list()
      .then((res) => setEmployees(res.data))
      .catch(() => toast.error("Failed to load employees"));
  }, []);

  const fetchRecords = (empId, start, end) => {
    if (!empId) return;
    setLoading(true);
    const params = {};
    if (start) params.start_date = start;
    if (end) params.end_date = end;
    attendanceApi
      .get(empId, params)
      .then((res) => setRecords(res.data))
      .catch(() => toast.error("Failed to load attendance"))
      .finally(() => setLoading(false));
  };

  const handleEmployeeSelect = (empId) => {
    setSelectedEmployee(empId);
    setRecords([]);
    fetchRecords(empId, startDate, endDate);
  };

  const handleFilter = () => {
    if (selectedEmployee) fetchRecords(selectedEmployee, startDate, endDate);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.employee_id) {
      toast.error("Please select an employee");
      return;
    }
    setSubmitting(true);
    try {
      await attendanceApi.mark(form);
      toast.success("Attendance marked successfully");
      if (selectedEmployee === form.employee_id) {
        fetchRecords(selectedEmployee, startDate, endDate);
      }
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to mark attendance");
    } finally {
      setSubmitting(false);
    }
  };

  const presentCount = records.filter((r) => r.status === "Present").length;

  return (
    <div>
      <PageHeader
        title="Attendance"
        description="Track daily employee attendance"
      />

      {/* Mark Attendance Form */}
      <div className="glass-panel-solid rounded-2xl p-6 mb-6">
        <h3 className="text-sm font-semibold text-surface-900 mb-4">
          Mark Attendance
        </h3>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">
              Employee
            </label>
            <select
              value={form.employee_id}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, employee_id: e.target.value }))
              }
              required
              className="input-base"
            >
              <option value="">Select employee</option>
              {employees.map((emp) => (
                <option key={emp.employee_id} value={emp.employee_id}>
                  {emp.employee_id} — {emp.full_name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">
              Date
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, date: e.target.value }))
              }
              required
              className="input-base"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">
              Status
            </label>
            <div className="flex rounded-xl border border-surface-200 overflow-hidden">
              {["Present", "Absent"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, status: s }))}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium transition-all ${
                    form.status === s
                      ? s === "Present"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-600"
                      : "bg-white text-surface-500 hover:bg-surface-50"
                  }`}
                >
                  {s === "Present" ? (
                    <HiCheckCircle className="w-4 h-4" />
                  ) : (
                    <HiXCircle className="w-4 h-4" />
                  )}
                  {s}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? "Marking..." : "Mark Attendance"}
          </button>
        </form>
      </div>

      {/* Records Viewer */}
      <div className="glass-panel-solid rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-surface-100">
          <h3 className="text-sm font-semibold text-surface-900 mb-4">
            Attendance Records
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1.5">
                Employee
              </label>
              <select
                value={selectedEmployee}
                onChange={(e) => handleEmployeeSelect(e.target.value)}
                className="input-base"
              >
                <option value="">Select employee</option>
                {employees.map((emp) => (
                  <option key={emp.employee_id} value={emp.employee_id}>
                    {emp.employee_id} — {emp.full_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1.5">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="input-base"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700 mb-1.5">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="input-base"
              />
            </div>
            <button
              onClick={handleFilter}
              disabled={!selectedEmployee}
              className="btn-secondary"
            >
              <HiFunnel className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        {!selectedEmployee ? (
          <EmptyState
            icon={HiCalendarDays}
            message="Select an employee to view their attendance records."
          />
        ) : loading ? (
          <div className="p-6">
            <SkeletonTable rows={4} cols={2} />
          </div>
        ) : records.length === 0 ? (
          <EmptyState
            icon={HiCalendarDays}
            message="No attendance records found for this employee."
          />
        ) : (
          <>
            <div className="px-6 py-3 bg-surface-50/50 border-b border-surface-100 flex items-center gap-6 text-sm">
              <span className="text-surface-500">
                Total records:{" "}
                <span className="font-semibold text-surface-900">{records.length}</span>
              </span>
              <span className="text-surface-500">
                Present days:{" "}
                <span className="font-semibold text-emerald-600">{presentCount}</span>
              </span>
              <span className="text-surface-500">
                Absent days:{" "}
                <span className="font-semibold text-red-600">
                  {records.length - presentCount}
                </span>
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-surface-100">
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-100">
                  {records.map((rec, i) => (
                    <motion.tr
                      key={rec.date}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.02 }}
                      className="hover:bg-surface-50/80 transition-colors"
                    >
                      <td className="px-6 py-4 text-surface-900 font-medium">
                        {new Date(rec.date + "T00:00:00").toLocaleDateString(
                          "en-US",
                          {
                            weekday: "short",
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          },
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={rec.status}>{rec.status}</Badge>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
