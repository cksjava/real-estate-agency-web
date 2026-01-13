export function SiteFooter() {
  return (
    <footer className="mt-10 border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-2xl bg-slate-900" />
              <div className="text-lg font-semibold tracking-tight">RealEstate</div>
            </div>
            <p className="text-sm text-slate-600">
              Modern property search and agent-led guidance for buying, renting, and investing.
            </p>
            <div className="text-sm text-slate-700">
              <div className="font-medium">Call</div>
              <div className="text-slate-600">+91 98765 43210</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-slate-800">Explore</div>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a className="hover:text-slate-900" href="#featured">Featured properties</a></li>
              <li><a className="hover:text-slate-900" href="#search">Search</a></li>
              <li><a className="hover:text-slate-900" href="#why">Why choose us</a></li>
              <li><a className="hover:text-slate-900" href="#faqs">FAQs</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-slate-800">Company</div>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a className="hover:text-slate-900" href="#">About</a></li>
              <li><a className="hover:text-slate-900" href="#">Careers</a></li>
              <li><a className="hover:text-slate-900" href="#">Privacy</a></li>
              <li><a className="hover:text-slate-900" href="#">Terms</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-slate-800">Newsletter</div>
            <p className="text-sm text-slate-600">
              Get new listings and market insights once a week.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-slate-400"
              />
              <button
                type="button"
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} RealEstate Agency. All rights reserved.</div>
          <div className="flex gap-4">
            <a className="hover:text-slate-700" href="#">Facebook</a>
            <a className="hover:text-slate-700" href="#">Instagram</a>
            <a className="hover:text-slate-700" href="#">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
