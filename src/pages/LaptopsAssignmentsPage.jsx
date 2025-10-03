import { useEffect, useState } from "react";
import {
  getAssignments,
  getAssets,
  getEmployees,
  createAssignment,
  returnAssignment,
  deleteAssignment,
} from "../api/api.js";
import LaptopAssignmentsTable from "../components/LaptopAssignmentTable.jsx";
import LaptopAssignmentsForm from "../components/LaptopAssignmentForm.jsx";
import { useNavigate } from "react-router-dom";

export default function LaptopsAssignmentsPage() {
  const [assignments, setAssignments] = useState([]);
  const [assets, setAssets] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [filter, setFilter] = useState("active"); // active | returned | all
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const navigate = useNavigate();

  const fetchData = async () => {
    const [aRes, eRes, asRes] = await Promise.all([
      getAssets(),
      getEmployees(),
      getAssignments({ status: filter, page }),
    ]);

    // Only laptops/PCs
    const laptopsAndPcs = aRes.data.items.filter((a) =>
      ["laptop", "pc"].includes(a.type?.toLowerCase())
    );
    setAssets(laptopsAndPcs);
    setEmployees(eRes.data.items);

    // Map assetId -> full asset object, employeeId -> full employee object
    const assignmentsWithAssetAndEmployee = asRes.data.items.map((a) => {
      // Find asset by _id or id
      const asset = laptopsAndPcs.find(
        (l) => l._id === a.assetId || l.id === a.assetId
      );

      // Find employee
      const employee = eRes.data.items.find(
        (e) => e._id === a.employeeId || e.id === a.employeeId
      );

      // If asset is not a laptop/PC, still include it but mark asset as "Unknown"
      return {
        ...a,
        asset: asset || { name: "Unknown Asset" },
        employee: employee || { name: "Unknown Employee" },
      };
    });

    setAssignments(assignmentsWithAssetAndEmployee);
    setPages(asRes.data.pages);
  };

  const handleAdd = async (formData) => {
    const payload = {
      assetId: formData.asset,
      employeeId: formData.employee,
      expectedReturnDate: formData.expectedReturnDate || undefined,
      notes: formData.notes || "",
    };
    await createAssignment(payload);
    fetchData();
  };

  const handleReturn = async (id) => {
    if (!window.confirm("Mark this assignment as returned?")) return;
    await returnAssignment(id);
    fetchData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this assignment permanently?")) return;
    await deleteAssignment(id);
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, [filter, page]);

  return (
    <div className="p-4">
      <button
        onClick={() => navigate("/assignments")}
        className="mb-4 px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
      >
        ⬅
      </button>
      <h1 className="text-2xl font-bold mb-4">Laptops / PCs Assignments</h1>

      {/* Add Assignment */}
      <LaptopAssignmentsForm
        onSubmit={handleAdd}
        assets={assets}
        employees={employees}
      />

      {/* Radio Filter */}
      <div className="flex gap-4 mb-4">
        <label className="flex items-center gap-1">
          <input
            type="radio"
            name="filter"
            value="active"
            checked={filter === "active"}
            onChange={(e) => setFilter(e.target.value)}
          />
          Active
        </label>
        <label className="flex items-center gap-1">
          <input
            type="radio"
            name="filter"
            value="returned"
            checked={filter === "returned"}
            onChange={(e) => setFilter(e.target.value)}
          />
          Returned
        </label>
        <label className="flex items-center gap-1">
          <input
            type="radio"
            name="filter"
            value="all"
            checked={filter === "all"}
            onChange={(e) => setFilter(e.target.value)}
          />
          All
        </label>
      </div>

      {/* Table */}
      <LaptopAssignmentsTable
        assignments={assignments}
        onReturn={handleReturn}
        onDelete={handleDelete}
      />

      {/* Pagination */}
      <div className="flex gap-2 mt-4">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          Prev
        </button>
        <span>
          Page {page} / {pages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(pages, p + 1))}
          disabled={page === pages}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
