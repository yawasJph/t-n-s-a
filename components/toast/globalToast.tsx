import toast from "react-hot-toast";
import { Check, X } from "lucide-react";

export const successToast = (message: string) => {
  toast.custom((t) => (
    <>
      <div
        className={`flex items-center gap-3 rounded-xl border-l-4 px-4 py-3 shadow-lg backdrop-blur
      bg-white text-black border-green-500
      dark:bg-black dark:text-white
      ${t.visible ? "animate-in fade-in slide-in-from-top-2" : "animate-out fade-out"}`}
      >
        <Check size={16} className="text-green-500" />
        <p className="text-sm font-medium">{message}</p>
      </div>
      <div className="absolute bottom-0 left-0 h-0.5 bg-green-500 animate-toast-progress" />
    </>
  ));
};

export const errorToast = (message: string) => {
  toast.custom((t) => (
    <>
      <div
        className={`relative flex items-center gap-3 rounded-xl border-l-4 px-4 py-3 shadow-lg backdrop-blur
      bg-white text-black border-red-500
      dark:bg-black dark:text-white
      ${t.visible ? "animate-in fade-in slide-in-from-top-2" : "animate-out fade-out"}`}
      >
        <X size={16} className="text-red-500" />
        <p className="text-sm font-medium">{message}</p>
      </div>
      <div className="absolute bottom-0 left-0 h-0.5 bg-green-500 animate-toast-progress" />
    </>
  ));
};
