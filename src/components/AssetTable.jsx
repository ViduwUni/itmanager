import { useState, useRef, useEffect, useMemo } from "react";
import {
  QrCodeIcon,
  CheckCircle,
  AlertCircle,
  ToolCase,
  XCircle,
} from "lucide-react";

export default function AssetsTable({ assets, onDelete, onEdit }) {
  const [qrVisible, setQrVisible] = useState(null);
  const popupRef = useRef();

  const selectedAsset = useMemo(
    () => assets.find((a) => a._id === qrVisible),
    [qrVisible, assets]
  );

  const handlePrint = (qrUrl) => {
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
      <html>
        <head><title>Print QR</title></head>
        <body style="display:flex;justify-content:center;align-items:center;height:100vh;margin:0;">
          <img src="${qrUrl}" alt="QR Code" style="max-width:80%;max-height:80%;" />
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target))
        setQrVisible(null);
    };
    if (qrVisible) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [qrVisible]);

  return (
    <div className="overflow-x-auto p-4 bg-gray-50 rounded-2xl shadow-lg">
      <table className="min-w-full border-collapse bg-white rounded-2xl shadow overflow-hidden">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            {[
              "Name",
              "Type",
              "Serial",
              "Purchase Date",
              "Warranty Expiry",
              "Status",
              "QR",
              "Actions",
            ].map((h) => (
              <th key={h} className="p-3 text-left">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {assets
            .filter((a) => !a.isDeleted)
            .map((asset) => (
              <tr
                key={asset._id}
                className="border-t hover:bg-gray-50 transition cursor-pointer"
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
                <td className="p-3 flex items-center gap-2">
                  {/* Blob behind status icon */}
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100">
                    {asset.status === "available" && (
                      <CheckCircle className="text-green-500" size={20} />
                    )}
                    {asset.status === "assigned" && (
                      <AlertCircle className="text-yellow-500" size={20} />
                    )}
                    {asset.status === "repair" && (
                      <ToolCase className="text-red-500" size={20} />
                    )}
                    {asset.status === "retired" && (
                      <XCircle className="text-gray-500" size={20} />
                    )}
                  </div>
                  <span className="capitalize">{asset.status}</span>
                </td>
                <td className="p-3 text-center">
                  {asset.qrCodeUrl && (
                    <button
                      onClick={() => setQrVisible(asset._id)}
                      className="bg-gray-300 p-2 rounded-full hover:bg-gray-400 flex items-center justify-center transition"
                      aria-label="Show QR Code"
                    >
                      <QrCodeIcon size={20} className="text-gray-700" />
                    </button>
                  )}
                </td>
                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => onEdit(asset)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(asset._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      {/* QR Popup */}
      {selectedAsset && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div
            ref={popupRef}
            className="bg-white p-6 rounded-3xl shadow-2xl flex flex-col items-center animate-zoomIn relative max-w-sm w-full mx-4"
          >
            {/* Close Button */}
            <button
              onClick={() => setQrVisible(null)}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 font-bold text-xl"
              aria-label="Close QR popup"
            >
              ✖
            </button>

            {/* QR Code */}
            <div className="p-4 bg-gray-100 rounded-xl flex justify-center items-center">
              <img
                src={selectedAsset.qrCodeUrl}
                alt="QR Code"
                className="w-48 h-48 sm:w-56 sm:h-56"
              />
            </div>

            {/* Asset Info */}
            <h3 className="mt-4 text-lg font-semibold text-gray-800 text-center">
              {selectedAsset.name}
            </h3>
            <p className="text-sm text-gray-500 text-center">
              {selectedAsset.type} • {selectedAsset.serial || "No Serial"}
            </p>

            {/* Actions */}
            <div className="mt-6 flex gap-4 w-full justify-center">
              <a
                href={selectedAsset.qrCodeUrl}
                download={`${selectedAsset.name}_qr.png`}
                className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition text-sm"
              >
                Download
              </a>
              <button
                onClick={() => handlePrint(selectedAsset.qrCodeUrl)}
                className="px-4 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition text-sm"
              >
                Print
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes zoomIn {
          0% { opacity: 0; transform: scale(0.9); }
          60% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-zoomIn { animation: zoomIn 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
}
