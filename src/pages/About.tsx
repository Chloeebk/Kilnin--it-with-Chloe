import method2 from "@/assets/method-2.jpg";
import ScrollReveal from "@/components/ScrollReveal";
import { useT } from "@/i18n";

const About = () => {
  const t = useT();
  return (
  <main className="container py-12 md:py-16 max-w-4xl">
    <ScrollReveal direction="up">
      <h1 className="font-display text-4xl md:text-5xl text-foreground mb-10">{t.about.title}</h1>
    </ScrollReveal>

    <div className="grid md:grid-cols-2 gap-10 items-start">
      <div className="flex flex-col gap-4">
        <ScrollReveal direction="left">
          <div className="rounded-lg overflow-hidden">
            <img
              src={method2}
              alt={t.about.photoAlt}
              className="w-full object-cover"
            />
          </div>
        </ScrollReveal>
      </div>

      <div className="space-y-5 text-muted-foreground leading-relaxed">
        {t.about.paragraphs.map((para, i) => (
          <ScrollReveal key={i} direction="right" delay={i * 100}>
            <p>{para}</p>
          </ScrollReveal>
        ))}
        <ScrollReveal direction="right" delay={300}>
          <section className="pt-2">
            <h2  className="text-2xl text-foreground mb-4">{t.about.statementTitle}</h2>
            <blockquote className="border-l-2 border-primary pl-6 text-muted-foreground italic leading-relaxed">
              {t.about.statement}
            </blockquote>
          </section>
        </ScrollReveal>
      </div>
    </div>

    <ScrollReveal direction="up" delay={100}>
      <section className="mt-12">
        <h2  className="text-2xl text-foreground mb-4">{t.about.connect}</h2>
        <div className="flex gap-6">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors underline"
          >
            Instagram
          </a>
          <a
            href="https://pinterest.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors underline"
          >
            Pinterest
          </a>
        </div>
      </section>
    </ScrollReveal>
  </main>
  );
};

export default About;
