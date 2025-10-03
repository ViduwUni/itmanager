import { useEffect, useState } from "react";
import {
  getAssets,
  createAsset,
  updateAsset,
  deleteAsset,
} from "../api/api.js";
import AssetsForm from "../components/AssetForm.jsx";
import AssetsTable from "../components/AssetTable.jsx";

export default function AssetsPage() {
  const [assets, setAssets] = useState([]);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [editingAsset, setEditingAsset] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchAssets = async () => {
    const res = await getAssets({
      q: query,
      type: typeFilter || undefined,
      page,
    });
    setAssets(res.data.items);
    setPages(res.data.pages);
  };

  const handleAddOrUpdate = async (asset) => {
    if (editingAsset) {
      await updateAsset(editingAsset._id, asset);
      setEditingAsset(null);
    } else {
      await createAsset(asset);
    }
    fetchAssets();
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this asset?")) return;
    await deleteAsset(id);
    fetchAssets();
  };

  const handleEdit = (asset) => {
    setEditingAsset(asset);
  };

  useEffect(() => {
    fetchAssets();
  }, [query, typeFilter, page]);

  return (
    <div className="p-6">
      {/* Filters */}
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border p-3 rounded-xl flex-1 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="border p-3 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Types</option>
          <option value="pc">PC</option>
          <option value="laptop">Laptop</option>
          <option value="mobile">Mobile</option>
          <option value="dongle">Dongle</option>
          <option value="other">Other</option>
        </select>
      </div>

      <AssetsForm onSubmit={handleAddOrUpdate} editingAsset={editingAsset} />
      <AssetsTable
        assets={assets}
        onDelete={handleDelete}
        onEdit={handleEdit}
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
