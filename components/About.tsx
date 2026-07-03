const stats = [
  { value: "6", label: "Years at Skip" },
  { value: "90+", label: "Analyst tickets eliminated/yr via Toqan" },
  { value: "473", label: "Ad-hoc requests resolved in one year" },
  { value: "4", label: "Countries — global scheduling analytics" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-5 mb-14">
          <h2 className="text-3xl font-bold text-slate-900 shrink-0">About</h2>
          <div className="flex-1 h-px bg-slate-100" />
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-start">
          <div className="space-y-5">
            <p className="text-slate-600 leading-relaxed">
              I&apos;m an analytics and insights professional based in Toronto, ON. For the past 6
              years I&apos;ve been at Skip (SkipTheDishes), Canada&apos;s largest food delivery marketplace,
              progressing through 4 roles and building the analytics infrastructure behind customer
              lifecycle, re-engagement, and operational performance.
            </p>
            <p className="text-slate-600 leading-relaxed">
              My work sits at the intersection of SQL, Python, and business strategy. I translate
              complex data into decisions that marketing, product, and operations teams can act on.
              I also build AI-powered analytics tools: Toqan, my most recent project, is an AI
              agent on BigQuery that gives non-technical stakeholders direct self-serve access to
              customer behavior data.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Core skills: BigQuery, SQL, Python (pandas, NumPy, matplotlib), Tableau, A/B
              experimentation, cohort analysis, and AI workflow automation via Claude Code and MCP.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-slate-900 rounded-xl p-6"
              >
                <p className="text-4xl font-bold mb-2" style={{ color: "#C9A96E" }}>{s.value}</p>
                <p className="text-sm text-slate-400 leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
