import type { FormEvent } from 'react'
import { motion } from 'motion/react'
import { footer } from '../../data/footer'
import { contact } from '../../data/contact'
import WordReveal from '../common/WordReveal'

// Shared look for every input so the code below stays short.
const inputClass =
  'mt-2 w-full rounded-2xl border-2 border-transparent bg-white px-4 py-3 font-medium outline-none transition-colors focus:border-sky'

type Props = {
  showTitle?: boolean // false on the Contact page (InnerHero already has the title)
}

function ContactSection({ showTitle = true }: Props) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // TODO: send the form data to your backend / email service here.
    const data = Object.fromEntries(new FormData(event.currentTarget))
    console.log('Contact form:', data)
  }

  return (
    <section id="contact" className="px-5 py-28">
      {showTitle && (
        <>
          <WordReveal text={contact.title} className="text-center font-display text-5xl font-bold sm:text-7xl" />
          <h3 className="mt-4 text-center font-display text-2xl font-semibold text-sky">{contact.subtitle}</h3>
        </>
      )}

      <div className={`mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.5fr_1fr] ${showTitle ? 'mt-14' : ''}`}>
        <motion.form
          onSubmit={handleSubmit}
          className="grid gap-5 rounded-[2.5rem] bg-sun/40 p-6 sm:grid-cols-2 sm:p-10"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {contact.fields.map((field) => (
            <label key={field.name} className="block text-sm font-bold">
              {field.label}
              <input name={field.name} type={field.type} required={field.required} className={inputClass} />
            </label>
          ))}

          <label className="block text-sm font-bold sm:col-span-2">
            {contact.messageLabel}
            <textarea name="message" rows={4} className={inputClass} />
          </label>

          <label className="block text-sm font-bold sm:col-span-2">
            {contact.addressLabel}
            <input name="address" type="text" className={inputClass} />
          </label>

          <motion.button
            type="submit"
            className="rounded-full bg-coral px-8 py-4 font-bold text-white sm:col-span-2"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
          >
            {contact.submitLabel}
          </motion.button>
        </motion.form>

        <div>
          <h3 className="font-display text-3xl font-bold">{contact.reachTitle}</h3>
          <div className="mt-6 space-y-5">
            {footer.addresses.map((a, i) => (
              <motion.div
                key={a.city}
                className="rounded-4xl bg-white p-6 shadow-xl shadow-sky/20"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
              >
                <h4 className="font-display text-2xl font-semibold">{a.city}</h4>
                <div className="mt-3 space-y-1 font-medium">
                  <a href={a.mapUrl} target="_blank" rel="noreferrer" className="block hover:text-sky">
                    {a.place}
                  </a>
                  <a href={`mailto:${a.email}`} className="block hover:text-sky">
                    {a.email}
                  </a>
                  <a href={a.phoneHref} className="block hover:text-sky">
                    {a.phone}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
export default ContactSection