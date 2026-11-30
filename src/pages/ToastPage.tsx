import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  FaCircleCheck,
  FaCircleInfo,
  FaCircleXmark,
  FaTriangleExclamation,
} from "react-icons/fa6";
import Toast from "../components/Toast/Toast";

/**
 * toast component -> type , id , message
 * buttons array
 */

export type ConfigType = {
  id: number;
  type: string;
  message: string;
  icon: IconType;
  bgColor: string;
  borderColor: string;
  iconColor: string;
};

type ToastItems = {
  id: number;
  type: string;
  message: string;
};

const config: ConfigType[] = [
  {
    id: 1,
    type: "Success",
    message: "Profile updated successfully",
    icon: FaCircleCheck,
    bgColor: "#DCFCE7",
    borderColor: "#86EFAC",
    iconColor: "#16A34A",
  },

  {
    id: 2,
    type: "Warning",
    message: "Your session is about to expire",
    icon: FaTriangleExclamation,
    bgColor: "#FEF3C7",
    borderColor: "#FCD34D",
    iconColor: "#D97706",
  },

  {
    id: 3,
    type: "Information",
    message: "New updates are available",
    icon: FaCircleInfo,
    bgColor: "#DBEAFE",
    borderColor: "#93C5FD",
    iconColor: "#2563EB",
  },

  {
    id: 4,
    type: "Error",
    message: "Something went wrong",
    icon: FaCircleXmark,
    bgColor: "#FEE2E2",
    borderColor: "#FCA5A5",
    iconColor: "#DC2626",
  },
];

function ToastPage() {
  const [toastItems, setToastItems] = useState<ConfigType[]>([]);
  function handleClick(toast: ConfigType) {
    setToastItems((prev) => [...prev, { ...toast, id: Date.now() }]);
  }

  const handleRemove = (id:number)=>{
    setToastItems((prev)=> prev.filter((item)=> item.id!== id));
  }
  return (
    <div>
      <div className="toast-buttons">
        {config.map((curr) => (
          <button
            style={{
              cursor: "pointer",
            }}
            key={curr?.id}
            onClick={() => handleClick(curr)}
          >
            {curr.type}
          </button>
        ))}
      </div>

      <div className="toast-container">
        {toastItems?.map((item) => {
        return <Toast key={item.id} item={item} handleRemove={handleRemove} />;
        })}
      </div>
    </div>
  );
}

export default ToastPage;
