import Link from "next/link";

const modules = [
  "Registration packages",
  "Participant profiles",
  "Companion rules",
  "Accommodation booking",
  "Activity eligibility",
  "Payment review",
  "Invoice details",
  "Admin policies",
];

export default function Home() {
  return (
    <>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              Event registration portal
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
              MICE2027 conference management starts here.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              A database-backed portal for events that need registration
              packages, hotel rooms, accompanying guests, activities, invoices,
              and admin-managed policies.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/register"
                className="rounded-md bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Start Registration
              </Link>
              <Link
                href="/accommodation"
                className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-700 hover:text-emerald-800"
              >
                View Accommodation
              </Link>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-stone-50 p-5">
            <h2 className="text-lg font-semibold text-slate-950">
              MVP scope
            </h2>
            <div className="mt-5 grid gap-3">
              {modules.map((module) => (
                <div
                  key={module}
                  className="flex items-center justify-between rounded-md border border-slate-200 bg-white px-4 py-3"
                >
                  <span className="text-sm font-medium text-slate-700">
                    {module}
                  </span>
                  <span className="text-xs font-semibold uppercase text-emerald-700">
                    planned
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-base font-semibold">Policy first</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Admin can configure package fees, companion limits, room rates,
              activity quotas, and accommodation requirements without changing
              code.
            </p>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-base font-semibold">Room-aware workflow</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Accommodation is part of registration by default, with a
              self-arranged option when guests book elsewhere.
            </p>
          </article>
          <article className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-base font-semibold">Operational database</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              PostgreSQL stores registrations, participants, rooms, activities,
              payments, invoices, and audit logs for admin control.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
