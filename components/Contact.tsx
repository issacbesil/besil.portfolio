const links = [
  {
    description: "Email",
    label: "issacbesil@gmail.com",
    href: "mailto:issacbesil@gmail.com",
  },
  {
    description: "LinkedIn",
    label: "linkedin.com/in/besil-issac",
    href: "https://linkedin.com/in/besil-issac",
  },
  {
    description: "GitHub",
    label: "github.com/issacbesil",
    href: "https://github.com/issacbesil",
  },
  {
    description: "Tableau Public",
    label: "public.tableau.com/app/profile/besil5892",
    href: "https://public.tableau.com/app/profile/besil5892",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-5 mb-4">
          <h2 className="text-3xl font-bold text-slate-900 shrink-0">Contact</h2>
          <div className="flex-1 h-px bg-slate-100" />
        </div>
        <p className="text-slate-500 mb-12 max-w-lg">
          Open to analytics and insights roles in Toronto / GTA. Reach out directly or connect
          on LinkedIn.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target={l.href.startsWith("mailto") ? undefined : "_blank"}
              rel={l.href.startsWith("mailto") ? undefined : "noreferrer"}
              className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-slate-300 hover:bg-slate-50 transition-colors group"
            >
              <div>
                <p className="text-xs text-slate-400 mb-0.5">{l.description}</p>
                <p className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                  {l.label}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
