const studies = [
  {
    title: "How I built Toqan: an AI analytics agent that eliminated 90 tickets/year",
    description:
      "The problem was simple: every data question had to route through an analyst. Here's how I built a self-serve AI agent on BigQuery that changed that.",
    tags: ["AI Agent", "BigQuery", "Analytics Engineering"],
  },
  {
    title: "Segmenting a customer base into 4 behavioral cohorts at scale",
    description:
      "How I structured the Reengagement Universe analysis at Skip — the cohort logic, the targeting strategy, and how we measured reactivation lift.",
    tags: ["Cohort Analysis", "Customer Lifecycle", "Experimentation"],
  },
  {
    title: "Running A/B tests without a data science team: a field guide",
    description:
      "Power analysis, sample size calculation, significance testing, and delivering recommendations that actually get acted on.",
    tags: ["Experimentation", "Statistics", "Stakeholder Communication"],
  },
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-5 mb-5">
          <h2 className="text-3xl font-bold text-slate-900 shrink-0">Case Studies</h2>
          <div className="flex-1 h-px bg-slate-100" />
        </div>
        <p className="text-slate-500 mb-12">
          Written walkthroughs of projects and analytical methods.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {studies.map((s) => (
            <div
              key={s.title}
              className="rounded-xl border border-slate-100 bg-white shadow-sm p-6 flex flex-col"
            >
              <div className="flex-1">
                <span className="inline-block text-xs font-medium bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full mb-4">
                  Coming soon
                </span>
                <h3 className="font-semibold text-slate-900 mb-3 leading-snug">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{s.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-5">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-slate-100 text-slate-500 px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
