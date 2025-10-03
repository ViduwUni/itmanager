import { useEffect, useState } from "react";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../api/api.js";
import EmployeesTable from "../components/EmployeeTable.jsx";
import EmployeesForm from "../components/EmployeeForm.jsx";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchEmployees = async () => {
    const res = await getEmployees({ q: search, department, page });
    setEmployees(res.data.items);
    setPages(res.data.pages);
  };

  const handleAdd = async (emp) => {
    await createEmployee(emp);
    fetchEmployees();
  };

  const handleEdit = async (id, updates) => {
    await updateEmployee(id, updates);
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Soft delete this employee?")) return;
    await deleteEmployee(id);
    fetchEmployees();
  };

  useEffect(() => {
    fetchEmployees();
  }, [search, department, page]);

  return (
    <div className="p-6">
      {/* Add Form */}
      <EmployeesForm onSubmit={handleAdd} />

      {/* Search + Filter */}
      <div className="flex gap-3 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name/email..."
          className="border p-3 rounded-xl flex-1 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Filter by department"
          className="border p-3 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Employees Table */}
      <EmployeesTable
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Pagination */}
      <div className="flex gap-3 mt-6 justify-center items-center">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 disabled:opacity-50"
        >
          Prev
        </button>
        <span className="font-medium">
          Page {page} / {pages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(pages, p + 1))}
          disabled={page === pages}
          className="px-4 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
