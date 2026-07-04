const projects = [
  {
    title: "Toqan: AI Analytics Agent",
    description:
      "Skip's re-engagement team was filing 90+ analyst tickets a year just to get basic customer data. I built Toqan, an AI agent on BigQuery, so they could query it themselves. Set up the adoption KPIs, tracked usage, and wired it into their daily workflow. The ticket queue dropped to near zero.",
    tags: ["BigQuery", "AI Agent", "Python", "SQL", "Claude API"],
    highlight: true,
    github: null,
  },
  {
    title: "Reengagement Universe Analysis",
    description:
      "Split Skip's full customer base into 4 cohorts by churn risk and engagement depth, then built a targeted re-engagement strategy for each one. Used holdout groups and campaign lift analysis to measure what actually brought customers back.",
    tags: ["Cohort Analysis", "SQL", "Python", "BigQuery", "A/B Testing"],
    highlight: false,
    github: null,
  },
  {
    title: "Customer Cohort Retention Analysis",
    description:
      "End-to-end cohort retention analysis in SQL on BigQuery's thelook_ecommerce dataset. Tracks monthly cohort size, retention rates by period, and produces a heatmap-ready output. Built to demonstrate the same cohort methodology used in production at Skip.",
    tags: ["SQL", "BigQuery", "Cohort Analysis", "Retention"],
    highlight: false,
    github: "https://github.com/issacbesil/customer-cohort-analysis",
  },
  {
    title: "A/B Test Analysis in SQL",
    description:
      "Full A/B test pipeline in BigQuery: hash-based user assignment, SRM check, conversion rate analysis, and a two-proportion z-test for statistical significance. Outputs a plain-English verdict — ship, hold, or extend the test.",
    tags: ["SQL", "BigQuery", "A/B Testing", "Statistics"],
    highlight: false,
    github: "https://github.com/issacbesil/ab-test-analysis",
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
              <div className="flex flex-wrap gap-2 mb-4">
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
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-gold hover:underline"
                >
                  View on GitHub →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
