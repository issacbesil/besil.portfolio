const projects = [
  {
    title: "Toqan — AI Analytics Agent",
    description:
      "Built an AI-powered self-serve analytics tool on BigQuery for Skip's re-engagement team. Defined adoption KPIs, monitored usage, and embedded query-driven insights into daily workflows. Eliminated 90+ JIRA analyst tickets per year by replacing manual data pulls with a natural-language query interface.",
    tags: ["BigQuery", "AI Agent", "Python", "SQL", "Claude API"],
    highlight: true,
  },
  {
    title: "Reengagement Universe Analysis",
    description:
      "Segmented Skip's full customer base into 4 behavioral cohorts by churn risk and engagement depth. Built targeted lifecycle re-engagement strategies per cohort, including holdout testing and campaign lift analysis, linking outcomes directly to reactivation metrics.",
    tags: ["Cohort Analysis", "SQL", "Python", "BigQuery", "A/B Testing"],
    highlight: false,
  },
  {
    title: "Global Scheduling & Workforce Analytics",
    description:
      "Built scheduling performance dashboards and demand forecasting models tracking SLA, courier volumes, and scheduling efficiency across Canada, UK, Australia, and NZ. Supported workforce planning decisions for 4 international markets.",
    tags: ["SQL", "Tableau", "Demand Forecasting", "Operations Analytics"],
    highlight: false,
  },
  {
    title: "CRM Lifecycle Measurement Framework",
    description:
      "Designed holdout testing and campaign lift measurement frameworks for Skip's CRM lifecycle programs. Linked experimental results directly to retention and reactivation KPIs, and delivered monthly performance scorecards to senior leadership with structured recommendations.",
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
