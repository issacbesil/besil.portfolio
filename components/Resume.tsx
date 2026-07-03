const skills = [
  {
    category: "SQL & Databases",
    items: ["BigQuery (advanced)", "SQL (advanced)", "Data modeling", "Query optimization"],
  },
  {
    category: "Python",
    items: ["pandas", "NumPy", "matplotlib", "Statistical testing", "Power analysis"],
  },
  {
    category: "BI & Dashboards",
    items: ["Tableau (advanced)", "Power BI", "Executive scorecards", "KPI frameworks", "DAX"],
  },
  {
    category: "Analytics Methods",
    items: [
      "A/B testing",
      "Cohort analysis",
      "Churn modeling",
      "Campaign lift",
      "Holdout testing",
      "Root-cause analysis",
    ],
  },
  {
    category: "AI & Automation",
    items: [
      "Claude Code",
      "Model Context Protocol (MCP)",
      "AI agent development",
      "Workflow automation",
    ],
  },
  {
    category: "Stakeholder & Process",
    items: [
      "Cross-functional partnership",
      "Structured reporting",
      "JIRA",
      "SQL training facilitation",
      "Executive storytelling",
    ],
  },
];

export default function Resume() {
  return (
    <section id="resume" className="py-24 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-14">
          <div className="flex items-center gap-5 flex-1 mr-6">
            <h2 className="text-3xl font-bold text-slate-900 shrink-0">Resume</h2>
            <div className="flex-1 h-px bg-slate-100" />
          </div>
          <a
            href="/Besil_Issac_Resume.pdf"
            download
            className="btn-gold px-5 py-2.5 rounded-lg text-sm"
          >
            Download PDF
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group) => (
            <div
              key={group.category}
              className="bg-white rounded-xl border border-slate-100 shadow-sm p-5"
            >
              <h3 className="font-semibold text-slate-700 mb-3 text-xs uppercase tracking-widest">
                {group.category}
              </h3>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-indigo-400 mt-0.5 shrink-0">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-6">
          <a
            href="https://linkedin.com/in/besil-issac"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium hover:underline" style={{ color: "#92681E" }}
          >
            LinkedIn profile →
          </a>
          <a
            href="https://github.com/issacbesil"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium hover:underline" style={{ color: "#92681E" }}
          >
            GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
