import { useUiRuntime } from "../../ui/UiRuntimeContext";

export function BookingDrawer() {
  const runtime = useUiRuntime();
  const open = runtime.booking.open;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80]">
      <div
        className="absolute inset-0 bg-black/30"
        onClick={runtime.closeBooking}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div>
            <div className="text-sm font-semibold text-slate-900">Book an appointment</div>
            <div className="text-xs text-slate-600">
              Property: <span className="font-medium">{runtime.booking.propertyId}</span>
            </div>
          </div>
          <button
            onClick={runtime.closeBooking}
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm hover:bg-slate-50"
          >
            Close
          </button>
        </div>

        <form
          className="space-y-3 p-5"
          onSubmit={(e) => {
            e.preventDefault();
            runtime.showToast("Booking submitted (UI placeholder).");
            runtime.closeBooking();
          }}
        >
          <input className="w-full rounded-xl border bg-slate-50 px-3 py-2.5" placeholder="Full name" />
          <input className="w-full rounded-xl border bg-slate-50 px-3 py-2.5" placeholder="Phone" />
          <input className="w-full rounded-xl border bg-slate-50 px-3 py-2.5" placeholder="Email" />
          <input className="w-full rounded-xl border bg-slate-50 px-3 py-2.5" placeholder="Preferred time window (e.g. Sat 6–8pm)" />

          <button className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-800">
            Submit booking
          </button>

          <p className="text-xs text-slate-500">
            The agent should only open this after you explicitly ask to book.
          </p>
        </form>
      </div>
    </div>
  );
}
