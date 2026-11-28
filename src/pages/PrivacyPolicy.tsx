import ScrollReveal from "@/components/ScrollReveal";
import { useT } from "@/i18n";

const PrivacyPolicy = () => {
  const t = useT().privacy;
  return (
  <main className="container py-12 md:py-16 max-w-3xl">
    <ScrollReveal direction="up">
      <h1 className="font-display text-4xl md:text-5xl text-foreground mb-2">{t.title}</h1>
      <p className="text-sm text-muted-foreground mb-10">{t.updated}</p>
    </ScrollReveal>

    <ScrollReveal direction="up" delay={100}>
      <div className="space-y-8 text-muted-foreground leading-relaxed">
        <p>{t.intro}</p>

        <section>
          <h2  className="text-2xl text-foreground mb-3">
            {t.formTitle}
          </h2>
          <p>
            {t.form}{" "}
            <a
              href="https://formspree.io/legal/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              https://formspree.io/legal/privacy-policy/
            </a>
          </p>
        </section>

        <section>
          <h2  className="text-2xl text-foreground mb-3">{t.analyticsTitle}</h2>
          <p>{t.analytics}</p>
        </section>

        <section>
          <h2  className="text-2xl text-foreground mb-3">{t.useTitle}</h2>
          <p>{t.use}</p>
        </section>

        <section>
          <h2  className="text-2xl text-foreground mb-3">{t.rightsTitle}</h2>
          <p>
            {t.rights}{" "}
            <a
              href="mailto:hello@kilninit.com"
              className="underline hover:text-foreground transition-colors"
            >
              hello@kilninit.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2  className="text-2xl text-foreground mb-3">{t.changesTitle}</h2>
          <p>{t.changes}</p>
        </section>
      </div>
    </ScrollReveal>
  </main>
  );
};

export default PrivacyPolicy;
