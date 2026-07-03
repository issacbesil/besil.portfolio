export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-16 bg-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-24">
        <p className="text-gold font-medium mb-5 tracking-widest text-xs uppercase">
          Analytics &amp; Insights Professional
        </p>
        <h1 className="text-6xl sm:text-7xl font-bold text-white mb-6 tracking-tight leading-none">
          Besil Issac
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mb-12 leading-relaxed">
          6 years building analytics at Skip (SkipTheDishes) — from customer lifecycle
          experimentation and cohort analysis to AI-powered analytics tools that embed
          insights directly into stakeholder workflows.
        </p>

        <div className="flex flex-wrap gap-3 mb-16">
          <a
            href="#projects"
            className="btn-gold px-6 py-3 rounded-lg"
          >
            View Projects
          </a>
          <a
            href="#resume"
            className="border border-slate-600 text-slate-300 px-6 py-3 rounded-lg font-medium hover:border-gold hover:text-gold transition-colors"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="border border-slate-600 text-slate-300 px-6 py-3 rounded-lg font-medium hover:border-gold hover:text-gold transition-colors"
          >
            Contact
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-8 pt-8 border-t border-slate-800">
          {[
            { label: "LinkedIn", href: "https://linkedin.com/in/besil-issac" },
            { label: "GitHub", href: "https://github.com/issacbesil" },
            { label: "Tableau Public", href: "https://public.tableau.com/app/profile/besil5892" },
            { label: "Email", href: "mailto:issacbesil@gmail.com" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("mailto") ? undefined : "_blank"}
              rel={l.href.startsWith("mailto") ? undefined : "noreferrer"}
              className="text-sm text-slate-500 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
