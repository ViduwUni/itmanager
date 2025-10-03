export default function LaptopAssignmentsTable({
  assignments,
  onReturn,
  onDelete,
}) {
  return (
    <div className="overflow-x-auto bg-white rounded-3xl shadow-md">
      <table className="min-w-full border-collapse">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            {[
              "Laptop/PC",
              "Employee",
              "Assigned Date",
              "Expected Return",
              "Returned Date",
              "Notes",
              "Actions",
            ].map((h) => (
              <th key={h} className="p-3 text-left">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {assignments.map((a) => (
            <tr
              key={a._id}
              className="border-t hover:bg-gray-50 transition cursor-pointer"
            >
              <td className="p-3">{a.asset?.name}</td>
              <td className="p-3">{a.employee?.name}</td>
              <td className="p-3">
                {a.assignedDate
                  ? new Date(a.assignedDate).toLocaleDateString()
                  : "-"}
              </td>
              <td className="p-3">
                {a.expectedReturnDate
                  ? new Date(a.expectedReturnDate).toLocaleDateString()
                  : "-"}
              </td>
              <td className="p-3">
                {a.returnedDate
                  ? new Date(a.returnedDate).toLocaleDateString()
                  : a.isActive
                  ? "—"
                  : "Returned"}
              </td>
              <td className="p-3">{a.notes || "-"}</td>
              <td className="p-3 flex gap-2">
                {a.isActive && (
                  <button
                    onClick={() => onReturn(a._id)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-xl hover:bg-yellow-600 transition"
                  >
                    Return
                  </button>
                )}
                <button
                  onClick={() => onDelete(a._id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
