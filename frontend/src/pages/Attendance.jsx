import { useEffect, useState } from "react";
import { attendanceApi, employeeApi } from "../api";
import Alert from "../components/Alert";
import EmptyState from "../components/EmptyState";
import Spinner from "../components/Spinner";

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
  const [alert, setAlert] = useState({ type: "", message: "" });

  useEffect(() => {
    employeeApi
      .list()
      .then((res) => setEmployees(res.data))
      .catch(() => setAlert({ type: "error", message: "Failed to load employees" }));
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
      .catch(() => setAlert({ type: "error", message: "Failed to load attendance" }))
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
      setAlert({ type: "error", message: "Please select an employee" });
      return;
    }
    setSubmitting(true);
    setAlert({ type: "", message: "" });
    try {
      await attendanceApi.mark(form);
      setAlert({ type: "success", message: "Attendance marked successfully" });
      if (selectedEmployee === form.employee_id) {
        fetchRecords(selectedEmployee, startDate, endDate);
      }
    } catch (err) {
      const msg = err.response?.data?.detail || "Failed to mark attendance";
      setAlert({ type: "error", message: msg });
    } finally {
      setSubmitting(false);
    }
  };

  const presentCount = records.filter((r) => r.status === "Present").length;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Attendance Management</h2>
      <Alert {...alert} onClose={() => setAlert({ type: "", message: "" })} />

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
          <select
            value={form.employee_id}
            onChange={(e) => setForm((prev) => ({ ...prev, employee_id: e.target.value }))}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            <option value="">Select employee</option>
            {employees.map((emp) => (
              <option key={emp.employee_id} value={emp.employee_id}>
                {emp.employee_id} - {emp.full_name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            value={form.status}
            onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {submitting ? "Marking..." : "Mark Attendance"}
        </button>
      </form>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold mb-4">Attendance Records</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Employee</label>
            <select
              value={selectedEmployee}
              onChange={(e) => handleEmployeeSelect(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="">Select employee</option>
              {employees.map((emp) => (
                <option key={emp.employee_id} value={emp.employee_id}>
                  {emp.employee_id} - {emp.full_name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <button
            onClick={handleFilter}
            disabled={!selectedEmployee}
            className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 disabled:opacity-50 transition-colors"
          >
            Filter
          </button>
        </div>

        {!selectedEmployee ? (
          <EmptyState message="Select an employee to view attendance records." />
        ) : loading ? (
          <Spinner />
        ) : records.length === 0 ? (
          <EmptyState message="No attendance records found." />
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Total present days: <span className="font-semibold text-green-600">{presentCount}</span>{" "}
              / {records.length}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                  <tr>
                    <th className="px-6 py-3 text-left">Date</th>
                    <th className="px-6 py-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {records.map((rec) => (
                    <tr key={rec.date} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">{rec.date}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            rec.status === "Present"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {rec.status}
                        </span>
                      </td>
                    </tr>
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
