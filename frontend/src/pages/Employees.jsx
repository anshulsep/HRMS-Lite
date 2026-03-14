import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { HiPlus, HiTrash, HiUserGroup } from "react-icons/hi2";
import Badge from "../components/ui/Badge";
import EmptyState from "../components/ui/EmptyState";
import Modal from "../components/ui/Modal";
import PageHeader from "../components/ui/PageHeader";
import { SkeletonTable } from "../components/ui/Skeleton";
import useToast from "../hooks/useToast";
import { employeeApi } from "../services/api";

const initial = { employee_id: "", full_name: "", email: "", department: "" };

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const toast = useToast();

  const fetchEmployees = () => {
    setLoading(true);
    employeeApi
      .list()
      .then((res) => setEmployees(res.data))
      .catch(() => toast.error("Failed to load employees"))
      .finally(() => setLoading(false));
  };

  useEffect(fetchEmployees, []);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await employeeApi.create(form);
      toast.success("Employee added successfully");
      setForm(initial);
      setAddOpen(false);
      fetchEmployees();
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to add employee");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await employeeApi.remove(deleteTarget);
      toast.success(`Employee ${deleteTarget} deleted`);
      setDeleteTarget(null);
      fetchEmployees();
    } catch (err) {
      toast.error(err.response?.data?.detail || "Failed to delete employee");
    }
  };

  return (
    <div>
      <PageHeader
        title="Employees"
        description="Manage your team members"
        actions={
          <button onClick={() => setAddOpen(true)} className="btn-primary">
            <HiPlus className="w-4 h-4" />
            Add Employee
          </button>
        }
      />

      {/* Add Employee Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Employee">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">
              Employee ID
            </label>
            <input
              name="employee_id"
              value={form.employee_id}
              onChange={handleChange}
              required
              placeholder="EMP-001"
              className="input-base"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">
              Full Name
            </label>
            <input
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              required
              placeholder="John Doe"
              className="input-base"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="john@example.com"
              className="input-base"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-1.5">
              Department
            </label>
            <input
              name="department"
              value={form.department}
              onChange={handleChange}
              required
              placeholder="Engineering"
              className="input-base"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="btn-primary">
              {submitting ? "Adding..." : "Add Employee"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete Employee"
      >
        <p className="text-sm text-surface-600 mb-6">
          Are you sure you want to delete <span className="font-semibold text-surface-900">{deleteTarget}</span>?
          This will also remove all their attendance records. This action cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button onClick={() => setDeleteTarget(null)} className="btn-secondary">
            Cancel
          </button>
          <button onClick={handleDelete} className="btn-danger">
            <HiTrash className="w-4 h-4" />
            Delete
          </button>
        </div>
      </Modal>

      {/* Table */}
      {loading ? (
        <SkeletonTable rows={5} cols={5} />
      ) : employees.length === 0 ? (
        <div className="glass-panel-solid rounded-2xl">
          <EmptyState
            icon={HiUserGroup}
            message="No employees found. Add your first team member."
            action={
              <button onClick={() => setAddOpen(true)} className="btn-primary text-sm">
                <HiPlus className="w-4 h-4" />
                Add Employee
              </button>
            }
          />
        </div>
      ) : (
        <div className="glass-panel-solid rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-surface-100">
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">
                    Joined
                  </th>
                  <th className="px-6 py-3.5 text-right text-xs font-semibold text-surface-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {employees.map((emp, i) => (
                  <motion.tr
                    key={emp.employee_id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="group hover:bg-surface-50/80 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-surface-900">
                      <Badge>{emp.employee_id}</Badge>
                    </td>
                    <td className="px-6 py-4 font-medium text-surface-900">
                      {emp.full_name}
                    </td>
                    <td className="px-6 py-4 text-surface-500">{emp.email}</td>
                    <td className="px-6 py-4 text-surface-600">{emp.department}</td>
                    <td className="px-6 py-4 text-surface-500">
                      {new Date(emp.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setDeleteTarget(emp.employee_id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity btn-ghost text-red-500 hover:text-red-700 hover:bg-red-50"
                      >
                        <HiTrash className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
