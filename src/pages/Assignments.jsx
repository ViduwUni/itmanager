// src/pages/Assignments.jsx
import { useNavigate } from "react-router-dom";
import { Laptop, Smartphone, Usb, Keyboard } from "lucide-react"; // nice clean icons

export default function Assignments() {
  const navigate = useNavigate();

  const categories = [
    {
      id: "mobiles",
      name: "Mobiles",
      path: "/assignments/mobiles",
      icon: <Smartphone size={32} />,
    },
    {
      id: "laptops",
      name: "PCs / Laptops",
      path: "/assignments/laptops",
      icon: <Laptop size={32} />,
    },
    {
      id: "dongles",
      name: "Dongles",
      path: "/assignments/dongles",
      icon: <Usb size={32} />,
    },
    {
      id: "peripherals",
      name: "Peripherals",
      path: "/assignments/peripherals",
      icon: <Keyboard size={32} />,
    },
  ];

  return (
    <div className="h-[90vh] flex items-center justify-center">
      <div className="grid grid-cols-2 gap-20">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => navigate(cat.path)}
            className="cursor-pointer flex flex-col items-center justify-center gap-6 p-12 min-w-[250px] min-h-[250px] bg-white rounded-2xl shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-1 hover:bg-blue-50 transition-all"
          >
            <div className="text-blue-600 text-5xl">{cat.icon}</div>
            <h2 className="text-xl font-bold text-gray-700">{cat.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
