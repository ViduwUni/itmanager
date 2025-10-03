import { useState, useEffect } from "react";

export default function EmployeesForm({ onSubmit, onCancel, initial }) {
  const [form, setForm] = useState({ name: "", email: "", department: "" });

  useEffect(() => {
    if (initial) setForm(initial);
  }, [initial]);

  const handleSubmit = () => {
    if (!form.name) return alert("Name required");
    onSubmit(form);
    if (!initial) setForm({ name: "", email: "", department: "" }); // reset only when add
  };

  return (
    <div className="mb-6 p-6 bg-white rounded-3xl shadow-md flex flex-col gap-4">
      <input
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Name"
        className="border p-3 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        placeholder="Email"
        className="border p-3 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        value={form.department}
        onChange={(e) => setForm({ ...form, department: e.target.value })}
        placeholder="Department"
        className="border p-3 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <div className="flex gap-4">
        <button
          onClick={handleSubmit}
          className="bg-green-500 text-white px-6 py-3 rounded-2xl hover:bg-green-600 transition"
        >
          {initial ? "Update" : "Add"}
        </button>
        {onCancel && (
          <button
            onClick={onCancel}
            className="bg-gray-400 text-white px-6 py-3 rounded-2xl hover:bg-gray-500 transition"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
