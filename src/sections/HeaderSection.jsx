export default function HeaderSection({ t }) {
  return (
    <section className="py-10">
      <h1 className="text-3xl font-semibold tracking-tight">{t.header.name}</h1>
      <p className="mt-2 text-black/70">{t.header.role}</p>
      <p className="text-black/60 text-sm mt-1">{t.header.location}</p>
    </section>
  );
}
