import { useEffect, useState } from "react";
import { employeeApi } from "../api";
import Alert from "../components/Alert";
import EmptyState from "../components/EmptyState";
import Spinner from "../components/Spinner";

const initial = { employee_id: "", full_name: "", email: "", department: "" };

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const fetchEmployees = () => {
    setLoading(true);
    employeeApi
      .list()
      .then((res) => setEmployees(res.data))
      .catch(() => setAlert({ type: "error", message: "Failed to load employees" }))
      .finally(() => setLoading(false));
  };

  useEffect(fetchEmployees, []);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setAlert({ type: "", message: "" });
    try {
      await employeeApi.create(form);
      setAlert({ type: "success", message: "Employee added successfully" });
      setForm(initial);
      fetchEmployees();
    } catch (err) {
      const msg =
        err.response?.data?.detail || "Failed to add employee";
      setAlert({ type: "error", message: msg });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete employee ${id}? This will also remove their attendance records.`))
      return;
    try {
      await employeeApi.remove(id);
      setAlert({ type: "success", message: `Employee ${id} deleted` });
      fetchEmployees();
    } catch (err) {
      const msg = err.response?.data?.detail || "Failed to delete employee";
      setAlert({ type: "error", message: msg });
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Employee Management</h2>
      <Alert {...alert} onClose={() => setAlert({ type: "", message: "" })} />

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Employee ID</label>
          <input
            name="employee_id"
            value={form.employee_id}
            onChange={handleChange}
            required
            placeholder="EMP-001"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            name="full_name"
            value={form.full_name}
            onChange={handleChange}
            required
            placeholder="John Doe"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="john@example.com"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
          <input
            name="department"
            value={form.department}
            onChange={handleChange}
            required
            placeholder="Engineering"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {submitting ? "Adding..." : "Add Employee"}
        </button>
      </form>

      {loading ? (
        <Spinner />
      ) : employees.length === 0 ? (
        <EmptyState message="No employees found. Add one above." />
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-6 py-3 text-left">ID</th>
                  <th className="px-6 py-3 text-left">Name</th>
                  <th className="px-6 py-3 text-left">Email</th>
                  <th className="px-6 py-3 text-left">Department</th>
                  <th className="px-6 py-3 text-left">Created</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {employees.map((emp) => (
                  <tr key={emp.employee_id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium">{emp.employee_id}</td>
                    <td className="px-6 py-4">{emp.full_name}</td>
                    <td className="px-6 py-4 text-gray-500">{emp.email}</td>
                    <td className="px-6 py-4">{emp.department}</td>
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(emp.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDelete(emp.employee_id)}
                        className="text-red-500 hover:text-red-700 font-medium text-sm transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
