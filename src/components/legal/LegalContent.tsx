import InnerHero from '../common/InnerHero'
import PageCTA from '../common/PageCTA'
import Reveal from '../common/Reveal'
import type { IconType } from 'react-icons'

export type LegalSection = {
  heading: string
  paragraphs?: string[]
  list?: string[]
}

export type LegalPageData = {
  title: string
  subtitle: string
  color: 'sky' | 'sun' | 'coral' | 'mint'
  intro?: string[]
  sections: LegalSection[]
}

// Shared look for the footer pages. Each page file passes its own text.
function LegalContent({ data, icon }: { data: LegalPageData; icon: IconType }) {
  return (
    <main>
      <InnerHero title={data.title} subtitle={data.subtitle} icon={icon} color={data.color} />

      <section className="px-5 pt-16">
        <div className="mx-auto max-w-4xl space-y-6">
          {data.intro?.map((text) => (
            <p key={text} className="text-lg font-medium leading-relaxed">
              {text}
            </p>
          ))}
          {data.sections.map((section) => (
            <Reveal key={section.heading}>
              <div className="rounded-4xl bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">{section.heading}</h2>
                {section.paragraphs?.map((text) => (
                  <p key={text} className="mt-3 text-base leading-relaxed text-ink/80">
                    {text}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-3 list-disc space-y-2 pl-6 text-ink/80 marker:text-coral">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <PageCTA
        title="Still have questions?"
        text="Send us a message and our team will get back to you."
        label="Contact Us"
        to="/contact"
      />
    </main>
  )
}
export default LegalContent
