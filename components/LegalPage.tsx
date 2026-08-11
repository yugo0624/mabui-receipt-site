import type { ReactNode } from "react";

type Section = { title: string; content: ReactNode };

export function LegalPage({ title, effectiveDate, intro, sections }: { title: string; effectiveDate: string; intro: string; sections: Section[] }) {
  return (
    <div className="legal-page">
      <header className="legal-hero">
        <div className="container legal-hero-inner"><p className="kicker">Legal</p><h1>{title}</h1><p>{intro}</p><span>Effective Date: {effectiveDate}</span></div>
      </header>
      <div className="container legal-layout">
        <aside className="legal-nav" aria-label={`${title} contents`}><p>On this page</p><ol>{sections.map((section, index) => <li key={section.title}><a href={`#section-${index + 1}`}>{section.title}</a></li>)}</ol></aside>
        <article className="legal-content">
          {sections.map((section, index) => <section id={`section-${index + 1}`} key={section.title}><h2>{index + 1}. {section.title}</h2>{section.content}</section>)}
        </article>
      </div>
    </div>
  );
}
