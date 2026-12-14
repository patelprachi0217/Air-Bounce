import WordReveal from './WordReveal'

// Small heading block used inside inner pages: big title + optional line below.
type Props = {
  title: string
  text?: string
}

function SectionTitle({ title, text }: Props) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <WordReveal text={title} className="font-display text-4xl font-bold sm:text-6xl" />
      {text && <p className="mt-5 text-lg font-medium leading-relaxed text-ink/70">{text}</p>}
    </div>
  )
}
export default SectionTitle
