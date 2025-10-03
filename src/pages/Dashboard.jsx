import { useEffect, useState } from "react";
import { getAssets, getEmployees, getAssignments } from "../api/api.js";
import { useNavigate } from "react-router-dom";
import { HardDrive, Users, ClipboardList } from "lucide-react";

export default function Dashboard() {
  const [assets, setAssets] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [aRes, eRes, asRes] = await Promise.all([
        getAssets(),
        getEmployees(),
        getAssignments({ activeOnly: true }),
      ]);
      setAssets(aRes.data.items);
      setEmployees(eRes.data.items);
      setAssignments(asRes.data.items);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <div className="flex space-x-2">
          <span className="w-4 h-4 bg-blue-500 rounded-full animate-bounce delay-0"></span>
          <span className="w-4 h-4 bg-blue-500 rounded-full animate-bounce delay-150"></span>
          <span className="w-4 h-4 bg-blue-500 rounded-full animate-bounce delay-300"></span>
        </div>
        <p className="text-gray-700 font-semibold">Loading dashboard...</p>
        <style>{`
        .animate-bounce {
          animation: bounce 0.6s infinite alternate;
        }
        .delay-0 { animation-delay: 0s; }
        .delay-150 { animation-delay: 0.15s; }
        .delay-300 { animation-delay: 0.3s; }
        @keyframes bounce {
          from { transform: translateY(0); }
          to { transform: translateY(-15px); }
        }
      `}</style>
      </div>
    );

  const availableAssets = assets.filter((a) => a.status === "available").length;
  const assignedAssets = assets.filter((a) => a.status === "assigned").length;
  const repairAssets = assets.filter((a) => a.status === "repair").length;

  const stats = [
    {
      title: "Available Assets",
      value: availableAssets,
      color: "green",
      icon: <HardDrive size={28} />,
    },
    {
      title: "Assigned Assets",
      value: assignedAssets,
      color: "blue",
      icon: <ClipboardList size={28} />,
    },
    {
      title: "Assets in Repair",
      value: repairAssets,
      color: "orange",
      icon: <HardDrive size={28} />,
    },
  ];

  const shortcuts = [
    {
      title: "All Assets",
      value: assets.length,
      path: "/assets",
      icon: <HardDrive size={24} />,
    },
    {
      title: "Employees",
      value: employees.length,
      path: "/employees",
      icon: <Users size={24} />,
    },
    {
      title: "Active Assignments",
      value: assignments.length,
      path: "/assignments",
      icon: <ClipboardList size={24} />,
    },
  ];

  return (
    <div className="p-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className={`flex items-center gap-4 p-6 rounded-2xl shadow-md text-white bg-${stat.color}-500 transition-transform hover:-translate-y-1 hover:shadow-lg cursor-pointer`}
          >
            <div className="text-white">{stat.icon}</div>
            <div>
              <h2 className="text-lg font-semibold">{stat.title}</h2>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Shortcut Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {shortcuts.map((sc) => (
          <div
            key={sc.title}
            onClick={() => navigate(sc.path)}
            className="flex items-center gap-4 p-6 bg-white rounded-2xl shadow-md cursor-pointer hover:shadow-lg hover:bg-gray-50 transition-all"
          >
            <div className="text-blue-600">{sc.icon}</div>
            <div>
              <h2 className="text-lg font-semibold text-gray-700">
                {sc.title}
              </h2>
              <p className="text-xl font-bold text-gray-900">{sc.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recently Added Assets Table */}
      <div className="mt-6 bg-white p-6 rounded-2xl shadow-md overflow-x-auto">
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Recently Added Assets
        </h2>
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-700">
              <th className="p-3 rounded-tl-lg">Name</th>
              <th className="p-3">Type</th>
              <th className="p-3">Serial</th>
              <th className="p-3">Purchase Date</th>
              <th className="p-3">Warranty Expiry</th>
              <th className="p-3 rounded-tr-lg">Status</th>
            </tr>
          </thead>
          <tbody>
            {assets
              .filter((a) => !a.isDeleted)
              .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
              .slice(0, 5)
              .map((asset) => (
                <tr
                  key={asset._id}
                  className="border-t hover:bg-gray-50 cursor-pointer"
                >
                  <td className="p-3">{asset.name}</td>
                  <td className="p-3">{asset.type}</td>
                  <td className="p-3">{asset.serial || "-"}</td>
                  <td className="p-3">
                    {asset.purchaseDate
                      ? new Date(asset.purchaseDate).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="p-3">
                    {asset.warrantyExpiry
                      ? new Date(asset.warrantyExpiry).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="p-3 capitalize">{asset.status}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
