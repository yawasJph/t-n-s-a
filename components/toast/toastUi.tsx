import toast from "react-hot-toast";
import { Check, X, Loader2 } from "lucide-react";

const baseStyle =
  "flex items-center gap-3 rounded-xl border-l-4 px-4 py-3 shadow-lg backdrop-blur bg-white text-black dark:bg-black dark:text-white";

export const toastUI = {
  success(message : string) {
    toast.custom((t) => (
      <div
        className={`${baseStyle} border-green-500 ${
          t.visible ? "animate-in fade-in slide-in-from-top-2" : "animate-out fade-out"
        }`}
      >
        <Check size={16} className="text-green-500" />
        <p className="text-sm font-medium">{message}</p>
      </div>
    ));
  },

  error(message: string) {
    toast.custom((t) => (
      <div
        className={`${baseStyle} border-red-500 ${
          t.visible ? "animate-in fade-in slide-in-from-top-2" : "animate-out fade-out"
        }`}
      >
        <X size={16} className="text-red-500" />
        <p className="text-sm font-medium">{message}</p>
      </div>
    ));
  },

  loading(message: string) {
    return toast.custom(
      (t) => (
        <div className={`${baseStyle} border-gray-400`}>
          <Loader2 size={16} className="animate-spin text-gray-500" />
          <p className="text-sm font-medium">{message}</p>
        </div>
      ),
      { duration: Infinity }
    );
  },

  promise(promise: ()=>Promise<any> , messages : Messages) {
    toast.promise(promise, {
      loading: messages.loading,
      success: messages.success,
      error: messages.error,
    });
  },
};

interface Messages {
  loading : string
  success : string
  error : string
}