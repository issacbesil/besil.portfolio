const projects = [
  {
    title: "Toqan: AI Analytics Agent",
    description:
      "Skip's re-engagement team was filing 90+ analyst tickets a year just to get basic customer data. I built Toqan, an AI agent on BigQuery, so they could query it themselves. Set up the adoption KPIs, tracked usage, and wired it into their daily workflow. The ticket queue dropped to near zero.",
    tags: ["BigQuery", "AI Agent", "Python", "SQL", "Claude API"],
    highlight: true,
  },
  {
    title: "Reengagement Universe Analysis",
    description:
      "Split Skip's full customer base into 4 cohorts by churn risk and engagement depth, then built a targeted re-engagement strategy for each one. Used holdout groups and campaign lift analysis to measure what actually brought customers back.",
    tags: ["Cohort Analysis", "SQL", "Python", "BigQuery", "A/B Testing"],
    highlight: false,
  },
  {
    title: "Global Scheduling & Workforce Analytics",
    description:
      "Built dashboards and demand forecasting models tracking SLA, courier volumes, and scheduling efficiency across Canada, UK, Australia, and NZ. Four countries, one consistent view, cleaner decisions for workforce planning leadership.",
    tags: ["SQL", "Tableau", "Demand Forecasting", "Operations Analytics"],
    highlight: false,
  },
  {
    title: "CRM Lifecycle Measurement Framework",
    description:
      "Built a measurement framework for Skip's CRM lifecycle programs using holdout testing and campaign lift analysis. Every experiment result tied back to real retention and reactivation numbers, reported monthly to senior leadership.",
    tags: ["Holdout Testing", "Campaign Lift", "A/B Testing", "Tableau", "BigQuery"],
    highlight: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-5 mb-14">
          <h2 className="text-3xl font-bold text-slate-900 shrink-0">Projects</h2>
          <div className="flex-1 h-px bg-slate-200" />
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`rounded-xl p-7 border transition-shadow hover:shadow-lg ${
                project.highlight
                  ? "bg-slate-900 border-slate-700"
                  : "bg-white border-slate-100 shadow-sm"
              }`}
            >
              {project.highlight && (
                <span
                  className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-4 tracking-wide"
                  style={{ backgroundColor: "#C9A96E", color: "#1e293b" }}
                >
                  Featured
                </span>
              )}
              <h3
                className={`font-semibold mb-3 ${
                  project.highlight ? "text-white" : "text-slate-900"
                }`}
              >
                {project.title}
              </h3>
              <p
                className={`text-sm leading-relaxed mb-5 ${
                  project.highlight ? "text-slate-400" : "text-slate-600"
                }`}
              >
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      project.highlight
                        ? "bg-slate-800 text-slate-300"
                        : "bg-slate-100 text-slate-600"
                    }`}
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
