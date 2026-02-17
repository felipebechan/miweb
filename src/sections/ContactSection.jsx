import { useState, useCallback } from "react";


const S_USER = [102, 101, 108, 105, 112, 101]; // 
const S_DOMAIN = [98, 101, 99, 104, 97, 110, 46, 100, 101]; // 
const AT = 64; //

export default function ContactSection({ t, website }) {
  const [displayEmail, setDisplayEmail] = useState(null);
  const [copied, setCopied] = useState(false);
  const [isBot, setIsBot] = useState(false);


  const decode = useCallback(() => {
    const u = String.fromCharCode(...S_USER);
    const d = String.fromCharCode(...S_DOMAIN);
    return `${u}${String.fromCharCode(AT)}${d}`;
  }, []);

  const handleReveal = (e) => {
    // 1.
    if (!e.isTrusted) {
      console.warn("Bot detectado.");
      return;
    }

    // 2.
    if (isBot) return;

    // 3.
    setDisplayEmail(decode());
  };

  const handleCopy = async (e) => {
    if (!e.isTrusted) return;
    const email = decode();
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
     
    }
  };

  return (
    <section id="contact" className="py-8 border-t border-black/10 relative">
      <h2 className="text-lg font-semibold">{t.contact.title}</h2>

      {/* trampa para bots XD
      */}
      <a 
        href="mailto:dont-scrape-me@example.com" 
        className="absolute opacity-0 -z-10 w-0 h-0 overflow-hidden"
        aria-hidden="true"
        onClick={() => setIsBot(true)}
      >
        contact@example.com
      </a>

      <div className="mt-3 text-black/70 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-black">{t.contact.emailLabel}:</span>

          {!displayEmail ? (
            <button
              className="border border-black/20 rounded px-2 py-1 hover:bg-black hover:text-white transition select-none"
              onClick={handleReveal}
              type="button"
              onContextMenu={(e) => e.preventDefault()} // anti click derecho
            >
              Reveal
            </button>
          ) : (
            <div className="flex items-center gap-2 animate-fadeIn">
             
              <a 
                className="underline decoration-black/30 hover:decoration-black transition" 
                href={`mailto:${displayEmail}`}
              >
                {displayEmail}
              </a>
              
              <button
                className="ml-2 text-xs border border-black/10 rounded px-2 py-1 hover:bg-black hover:text-white transition"
                onClick={handleCopy}
                type="button"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          )}
        </div>

        <div>
          <span className="text-black">{t.contact.websiteLabel}:</span>{" "}
          <a className="underline" href={website} target="_blank" rel="noreferrer">
            {website}
          </a>
        </div>

        {t.contact.notes && (
          <p className="text-black/60 text-sm">{t.contact.notes}</p>
        )}
      </div>
    </section>
  );
}