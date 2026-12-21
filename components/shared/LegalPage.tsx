interface LegalSection {
  heading: string
  paragraphs: string[]
}

interface LegalPageProps {
  title: string
  updated: string
  intro: string
  sections: LegalSection[]
}

export function LegalPage({ title, updated, intro, sections }: LegalPageProps) {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <h1 className="font-headline font-extrabold text-4xl md:text-5xl text-on-surface">{title}</h1>
      <p className="mt-4 font-body text-sm text-on-surface-variant">Last updated: {updated}</p>
      <p className="mt-8 font-body text-lg text-on-surface-variant leading-relaxed">{intro}</p>
      {sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="font-headline font-bold text-2xl text-on-surface">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 font-body text-on-surface-variant leading-relaxed">{paragraph}</p>
          ))}
        </section>
      ))}
    </article>
  )
}
