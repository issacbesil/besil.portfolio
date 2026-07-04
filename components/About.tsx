const stats = [
  { value: "6", label: "Years at Skip" },
  { value: "90+", label: "Analyst tickets killed per year by Toqan" },
  { value: "473", label: "Ad-hoc requests resolved in one year" },
  { value: "4", label: "Countries in global scheduling analytics" },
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
              Based in Toronto. I&apos;ve spent 6 years at Skip (SkipTheDishes), Canada&apos;s largest
              food delivery marketplace, working across 4 roles building the analytics behind how
              customers are acquired, kept, and won back.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Most of my time is in SQL, Python, and BigQuery, turning messy data into something
              a marketing lead or product team can act on. My most recent build is Toqan, an AI
              analytics agent that gave Skip&apos;s re-engagement team direct access to customer
              behaviour data. Before I built it, they were filing 90+ tickets a year to get basic
              answers. After, they just asked.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Strong in BigQuery, SQL, Python, Tableau, A/B testing, cohort analysis, and building
              AI analytics workflows with Claude Code and MCP.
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
