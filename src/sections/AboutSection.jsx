export default function AboutSection({ t }) {
  return (
    <section id="about" className="py-8 border-t border-black/10">
      <h2 className="text-lg font-semibold">{t.about.title}</h2>
      <p className="mt-2 text-black/70 leading-relaxed">{t.about.body}</p>
    </section>
  );
}
