import { useState } from "react";

export default function EmployeesTable({ employees, onEdit, onDelete }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});

  const startEdit = (emp) => {
    setEditing(emp._id);
    setForm({ name: emp.name, email: emp.email, department: emp.department });
  };

  const saveEdit = (id) => {
    onEdit(id, form);
    setEditing(null);
  };

  return (
    <div className="overflow-x-auto bg-white rounded-3xl shadow-md">
      <table className="min-w-full border-collapse">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            {["Name", "Email", "Department", "Actions"].map((h) => (
              <th key={h} className="p-3 text-left">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr
              key={emp._id}
              className="border-t hover:bg-gray-50 transition cursor-pointer"
            >
              {editing === emp._id ? (
                <>
                  <td className="p-3">
                    <input
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="border p-2 rounded-xl w-full"
                    />
                  </td>
                  <td className="p-3">
                    <input
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="border p-2 rounded-xl w-full"
                    />
                  </td>
                  <td className="p-3">
                    <input
                      value={form.department}
                      onChange={(e) =>
                        setForm({ ...form, department: e.target.value })
                      }
                      className="border p-2 rounded-xl w-full"
                    />
                  </td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => saveEdit(emp._id)}
                      className="bg-green-500 text-white px-4 py-2 rounded-xl hover:bg-green-600 transition"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditing(null)}
                      className="bg-gray-400 text-white px-4 py-2 rounded-xl hover:bg-gray-500 transition"
                    >
                      Cancel
                    </button>
                  </td>
                </>
              ) : (
                <>
                  <td className="p-3">{emp.name}</td>
                  <td className="p-3">{emp.email || "-"}</td>
                  <td className="p-3">{emp.department || "-"}</td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => startEdit(emp)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(emp._id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
