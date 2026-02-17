export default function ExperienceSection({ t }) {
  return (
    <section id="experience" className="py-8 border-t border-black/10">
      <h2 className="text-lg font-semibold">{t.exp.title}</h2>

      <div className="mt-4 space-y-5">
        {t.exp.items.map((item) => (
          <div key={item.title} className="border border-black/10 p-5">
            <div className="font-semibold">{item.title}</div>
            {item.meta ? (
              <div className="text-sm text-black/60 mt-1">{item.meta}</div>
            ) : null}
            {item.body ? (
              <p className="mt-2 text-black/70 leading-relaxed">{item.body}</p>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
