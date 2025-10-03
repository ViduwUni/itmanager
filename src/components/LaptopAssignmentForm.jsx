import { useState } from "react";

export default function LaptopAssignmentsForm({ onSubmit, assets, employees }) {
  const [form, setForm] = useState({
    asset: "",
    employee: "",
    expectedReturnDate: "",
    notes: "",
  });

  const handleSubmit = () => {
    if (!form.asset || !form.employee)
      return alert("Asset and Employee required");
    onSubmit(form);
    setForm({
      asset: "",
      employee: "",
      expectedReturnDate: "",
      notes: "",
    });
  };

  return (
    <div className="mb-6 p-4 bg-white rounded shadow flex flex-col md:flex-row gap-2">
      <select
        value={form.asset}
        onChange={(e) => setForm({ ...form, asset: e.target.value })}
        className="border p-2 rounded flex-1"
      >
        <option value="">Select Laptop/PC</option>
        {assets.map((a) => (
          <option key={a._id} value={a._id}>
            {a.name} ({a.status})
          </option>
        ))}
      </select>

      <select
        value={form.employee}
        onChange={(e) => setForm({ ...form, employee: e.target.value })}
        className="border p-2 rounded flex-1"
      >
        <option value="">Select Employee</option>
        {employees.map((e) => (
          <option key={e._id} value={e._id}>
            {e.name}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={form.expectedReturnDate}
        onChange={(e) =>
          setForm({ ...form, expectedReturnDate: e.target.value })
        }
        className="border p-2 rounded flex-1"
      />

      <input
        placeholder="Notes"
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
        className="border p-2 rounded flex-1"
      />

      <button
        onClick={handleSubmit}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Add
      </button>
    </div>
  );
}
