import { useUiRuntime } from "../../ui/UiRuntimeContext";

export function ToastHost() {
  const { toast } = useUiRuntime();
  if (!toast.open) return null;

  return (
    <div className="fixed bottom-20 right-4 z-[90]">
      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-lg">
        {toast.message}
      </div>
    </div>
  );
}
