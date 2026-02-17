export default function ProjectsSection({ t }) {
  return (
    <section id="projects" className="py-8 border-t border-black/10">
      <h2 className="text-lg font-semibold">{t.projects.title}</h2>

      <div className="mt-4 space-y-5">
        {t.projects.items.map((p) => (
          <div key={p.title} className="border border-black/10 p-5">
            <div className="font-semibold">
              {p.href ? (
                <a className="underline" href={p.href} target="_blank" rel="noreferrer">
                  {p.title}
                </a>
              ) : (
                p.title
              )}
            </div>

            {p.href && p.linkLabel ? (
              <div className="text-sm text-black/60 mt-1">{p.linkLabel}</div>
            ) : null}

            {p.body ? (
              <p className="mt-2 text-black/70 leading-relaxed">{p.body}</p>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
