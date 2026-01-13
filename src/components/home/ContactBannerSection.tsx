export function ContactBannerSection() {
  return (
    <section id="contact" className="space-y-6">
      <div className="rounded-3xl border bg-gradient-to-br from-violet-50 via-white to-sky-50 p-6 shadow-sm md:p-10">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Talk to an agent today
            </h2>
            <p className="mt-2 text-slate-600">
              Share what you’re looking for. We’ll respond quickly with a shortlist and next steps.
            </p>

            <div className="mt-6 rounded-2xl border bg-white/80 p-5">
              <div className="text-sm font-semibold text-slate-900">Call / WhatsApp</div>
              <div className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
                +91 98765 43210
              </div>
              <p className="mt-2 text-sm text-slate-600">
                Mon–Sat, 10:00 AM – 7:00 PM
              </p>

              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
                >
                  Request a call
                </button>
                <button
                  type="button"
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
                >
                  WhatsApp
                </button>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-3xl border bg-white">
              <img
                src="https://placehold.co/900x450/png?text=Office+or+Agent+Photo"
                alt="Office"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-3xl border bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Contact form</div>
            <p className="mt-1 text-sm text-slate-600">
              Tell us your needs and we’ll get back shortly.
            </p>

            <form
              className="mt-6 grid gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                // Later: axios POST to backend
              }}
            >
              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-slate-600">Name</label>
                  <input
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600">Phone</label>
                  <input
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
                    placeholder="+91..."
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600">Email</label>
                <input
                  type="email"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-slate-600">Message</label>
                <textarea
                  rows={5}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
                  placeholder="What location, budget, size, and timeline are you considering?"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
              >
                Send message
              </button>

              <p className="text-xs text-slate-500">
                By submitting, you agree to be contacted about properties and updates.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
