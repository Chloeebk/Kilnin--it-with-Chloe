import { languages, useLang, useT } from "@/i18n";
import { cn } from "@/lib/utils";

/** EN · ES · CA switcher. The choice is remembered on this device. */
const LanguageToggle = ({ className }: { className?: string }) => {
  const { lang, setLang } = useLang();
  const t = useT();
  return (
    <div role="group" aria-label={t.langLabel} className={cn("flex items-center gap-1 text-xs font-medium tracking-wide", className)}>
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          title={l.name}
          aria-label={l.name}
          aria-pressed={lang === l.code}
          onClick={() => setLang(l.code)}
          className={cn(
            "min-h-9 min-w-9 rounded-full px-2 transition-colors",
            lang === l.code ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
};

export default LanguageToggle;
