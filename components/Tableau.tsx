"use client";

// Replace the src values below with your actual Tableau Public viz URLs.
// Format: https://public.tableau.com/views/[WorkbookName]/[SheetName]
const vizzes: { title: string; src: string; description: string }[] = [
  // Example (uncomment and replace with your real vizzes):
  // {
  //   title: "Customer Engagement Lifecycle",
  //   src: "https://public.tableau.com/views/YourWorkbook/YourSheet",
  //   description: "Tracks engagement KPIs across the customer lifecycle.",
  // },
];

export default function Tableau() {
  return (
    <section id="tableau" className="py-24 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Tableau Dashboards</h2>
        <p className="text-slate-500 mb-12">
          Live dashboards from my Tableau Public profile.
        </p>

        {vizzes.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-slate-200 p-16 text-center">
            <p className="text-slate-400 mb-2">Dashboards coming soon</p>
            <a
              href="https://public.tableau.com/app/profile/besil5892"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 text-sm font-medium hover:underline"
            >
              View on Tableau Public →
            </a>
          </div>
        ) : (
          <div className="space-y-12">
            {vizzes.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden"
              >
                <div className="p-6 border-b border-slate-100">
                  <h3 className="font-semibold text-slate-900">{v.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{v.description}</p>
                </div>
                <div className="w-full" style={{ height: 620 }}>
                  <iframe
                    src={`${v.src}?:embed=y&:showVizHome=no&:tabs=no&:toolbar=yes`}
                    className="w-full h-full border-0"
                    title={v.title}
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <a
            href="https://public.tableau.com/app/profile/besil5892"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-indigo-600 font-medium hover:underline"
          >
            View all dashboards on Tableau Public →
          </a>
        </div>
      </div>
    </section>
  );
}
