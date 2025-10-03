import { useState, useEffect } from "react";

export default function AssetsForm({ onSubmit, editingAsset }) {
  const [form, setForm] = useState({
    name: "",
    type: "",
    serial: "",
    purchaseDate: "",
    warrantyExpiry: "",
    status: "",
  });

  useEffect(() => {
    if (editingAsset) setForm(editingAsset);
  }, [editingAsset]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return alert("Name required");
    onSubmit(form);
    setForm({
      name: "",
      type: "",
      serial: "",
      purchaseDate: "",
      warrantyExpiry: "",
      status: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 p-6 bg-white rounded-2xl shadow-md grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {[
        {
          label: "Name",
          type: "text",
          value: "name",
          placeholder: "Asset Name",
        },
        {
          label: "Serial",
          type: "text",
          value: "serial",
          placeholder: "Serial Number",
        },
        { label: "Purchase Date", type: "date", value: "purchaseDate" },
        { label: "Warranty Expiry", type: "date", value: "warrantyExpiry" },
      ].map((field) => (
        <div key={field.value} className="flex flex-col">
          <label className="mb-1 font-semibold">{field.label}</label>
          <input
            type={field.type}
            value={form[field.value]?.split("T")?.[0] || ""}
            placeholder={field.placeholder}
            onChange={(e) =>
              setForm({ ...form, [field.value]: e.target.value })
            }
            className="border p-2 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      ))}

      {/* Type */}
      <div className="flex flex-col">
        <label className="mb-1 font-semibold">Type</label>
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="border p-2 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Select a type</option>
          <option value="pc">PC</option>
          <option value="laptop">Laptop</option>
          <option value="mobile">Mobile</option>
          <option value="dongle">Dongle</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Status */}
      <div className="flex flex-col">
        <label className="mb-1 font-semibold">Status</label>
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          className="border p-2 rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Select a status</option>
          <option value="available">Available</option>
          <option value="assigned">Assigned</option>
          <option value="repair">Repair</option>
          <option value="retired">Retired</option>
        </select>
      </div>

      {/* Submit */}
      <div className="flex items-end">
        <button
          type="submit"
          className="bg-green-500 text-white px-6 py-2 rounded-xl shadow-md hover:bg-green-600 w-full transition"
        >
          {editingAsset ? "Update Asset" : "Add Asset"}
        </button>
      </div>
    </form>
  );
}
