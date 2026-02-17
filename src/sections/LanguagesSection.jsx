import { PROFILE } from "../content/i18n";

export default function LanguagesSection({ t }) {
  return (
    <section id="languages" className="py-8 border-t border-black/10">
      <h2 className="text-lg font-semibold">{t.sections.languages}</h2>

      <ul className="mt-3 space-y-2 text-black/70">
        {PROFILE.languages.map((l) => (
          <li key={l.name} className="flex items-center justify-between">
            <span>{l.name}</span>
            <span className="text-black/60">{l.level}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
