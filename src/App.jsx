import { useEffect, useMemo, useState } from "react";
import { DOMAIN_DEFAULT_LANG, LANG_LABELS_EN, TEXT } from "./content/i18n.js";


import HeaderSection from "./sections/HeaderSection";
import AboutSection from "./sections/AboutSection";
import ExperienceSection from "./sections/ExperienceSection";
import ProjectsSection from "./sections/ProjectsSection";
import ContactSection from "./sections/ContactSection";
import LanguagesSection from "./sections/LanguagesSection";

//UTILITY 
const ChevronDown = () => (
  <svg className="w-4 h-4 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

function normalizeHost(hostnameRaw) {
  const host = (hostnameRaw || "").toLowerCase().replace(/\.$/, "");
  return host.startsWith("www.") ? host.slice(4) : host;
}

export default function App() {
  const host = useMemo(() => normalizeHost(window.location.hostname), []);
  const defaultLang = useMemo(() => DOMAIN_DEFAULT_LANG(host), [host]);
  const [lang, setLang] = useState(defaultLang);
  const t = useMemo(() => TEXT[lang] ?? TEXT.en, [lang]);

  useEffect(() => {
    document.title = `${t.header.name} — ${LANG_LABELS_EN[lang] || "English"}`;
  }, [t, lang]);


  const emailParts = useMemo(() => {
    if (host === "felipe.bechan.cl") return { user: "felipe", domain: "bechan.cl" };
    return { user: "felipe", domain: "bechan.de" };
  }, [host]);

  const website = useMemo(() => {
    if (host === "felipe.bechan.cl") return "https://felipe.bechan.cl";
    if (host === "bechan.de") return "https://bechan.de";
    if (host === "becken.cl") return "https://becken.cl";
    return "https://bechan.de";
  }, [host]);

  return (
    
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-neutral-200 selection:text-black">
      
        {/* HEADER */}
      <header className="sticky top-0 z-50 bg-neutral-50/95 backdrop-blur-sm border-b border-neutral-200">
        <div className="mx-auto max-w-3xl px-6 h-14 flex items-center justify-between">
          
            {/* NAV */}
          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-neutral-500">
            <a className="hover:text-neutral-900 transition-colors" href="#about">
              {t.nav.about}
            </a>
            <a className="hover:text-neutral-900 transition-colors" href="#experience">
              {t.nav.exp}
            </a>
            <a className="hover:text-neutral-900 transition-colors" href="#projects">
              {t.nav.projects}
            </a>
            <a className="hover:text-neutral-900 transition-colors" href="#contact">
              {t.nav.contact}
            </a>
          </nav>

           {/* PLACEHODLER TELEFONO */}
          <div className="sm:hidden text-sm font-semibold text-neutral-900">
            {t.header.name}
          </div>

           {/* IDIOMA */}
          <div className="relative flex items-center group">
            <select
              className="appearance-none bg-transparent pl-2 pr-8 py-1 text-sm font-medium text-neutral-600 hover:text-neutral-900 focus:outline-none cursor-pointer"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
            >
              <option value="es">Español</option>
              <option value="en">English</option>
              <option value="de">Deutsch</option>
              <option value="zh">中文</option>
            </select>
            
            <div className="absolute right-2 pointer-events-none">
              <ChevronDown />
            </div>
          </div>
        </div>
      </header>

       {/* MAIN */}
      <main className="mx-auto max-w-3xl px-6 py-12 space-y-16">
       
        <div className="space-y-16">
            <HeaderSection t={t} />
            <AboutSection t={t} />
            <LanguagesSection t={t} />
            <ExperienceSection t={t} />
            <ProjectsSection t={t} />
            <ContactSection t={t} emailParts={emailParts} website={website} />
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 mt-20 bg-white">
        <div className="mx-auto max-w-3xl px-6 py-8 flex justify-between items-center text-xs text-neutral-400">
          <span>© {new Date().getFullYear()} Felipe Bechan</span>
          <span>{host}</span>
        </div>
      </footer>
    </div>
  );
}