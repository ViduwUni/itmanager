import { useNavigate } from "react-router-dom";

export default function PeripheralsAssignmentsPage() {
  const navigate = useNavigate();

  return (
    <div className="p-4">
      <button
        onClick={() => navigate("/assignments")}
        className="mb-4 px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
      >
        ⬅ Back to Assignments
      </button>
      <h1 className="text-2xl font-bold mb-4">Peripherals Assignments</h1>
      <p className="text-gray-600">
        This page will handle assignments related to peripherals like keyboards,
        mice, and monitors.
      </p>
    </div>
  );
}
