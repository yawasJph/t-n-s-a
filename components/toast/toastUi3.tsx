import toast, { Toast } from "react-hot-toast";
import { Check, X, Loader2 } from "lucide-react";
import { ReactNode } from "react";

type PromiseMessages<T = unknown> = {
  loading: string;
  success: string | ((data: T) => string);
  error: string | ((err: unknown) => string);
};

const MAX_TOAST = 3;

const base =
  "relative flex items-center gap-3 rounded-xl border px-4 py-3 pr-6 shadow-lg backdrop-blur-md transition-all cursor-pointer";

const light =
  "bg-white text-black border-gray-200 shadow-black/5";

const dark =
  "dark:bg-black dark:text-white dark:border-white/10";

const progress =
  "absolute bottom-0 left-0 h-[2px] animate-toast-progress";

function ToastContainer({
  t,
  icon,
  message,
  border,
  progressColor,
}: {
  t: Toast;
  icon: ReactNode;
  message: string;
  border: string;
  progressColor: string;
}) {
  return (
    <div
      onClick={() => toast.dismiss(t.id)}
      className={`${base} ${light} ${dark} border-l-4 ${border}
      ${t.visible ? "animate-in slide-in-from-top-2 fade-in" : "animate-out fade-out"}`}
    >
      {icon}

      <p className="text-sm font-medium">{message}</p>

      <div
        className={`${progress} ${progressColor}`}
        style={{
          animationDuration: "4s",
          width: "100%",
        }}
      />
    </div>
  );
}

function limitToast() {
  const active = document.querySelectorAll("[data-sonner-toast]");
  if (active.length > MAX_TOAST) {
    toast.dismiss(active[0]?.id);
  }
}

export const toastUI = {
  success(message: string) {
    limitToast();

    toast.custom((t) => (
      <ToastContainer
        t={t}
        message={message}
        icon={<Check size={16} className="text-green-500" />}
        border="border-green-500"
        progressColor="bg-green-500"
      />
    ));
  },

  error(message: string) {
    limitToast();

    toast.custom((t) => (
      <ToastContainer
        t={t}
        message={message}
        icon={<X size={16} className="text-red-500" />}
        border="border-red-500"
        progressColor="bg-red-500"
      />
    ));
  },

  loading(message: string) {
    return toast.custom(
      (t) => (
        <div className={`${base} ${light} ${dark} border-l-4 border-gray-400`}>
          <Loader2 size={16} className="animate-spin text-gray-500" />
          <p className="text-sm font-medium">{message}</p>
        </div>
      ),
      { duration: Infinity }
    );
  },

  dismiss(id?: string) {
    toast.dismiss(id);
  },

  promise<T>(promise: Promise<T>, messages: PromiseMessages<T>) {
    toast.promise(promise, messages);
  },
};