import { Link } from 'react-router-dom'
import { footer } from '../../data/footer'
import footerLogo from '../../assets/air-bounce-1.svg'
import Wave from './Wave'
import { FacebookIcon, InstagramIcon, YoutubeIcon } from './Icons'
import AnimatedButton from './AnimatedButton'

const socialIcons = { YouTube: YoutubeIcon, Facebook: FacebookIcon, Instagram: InstagramIcon }

function Footer() {
  return (
    <footer className="relative mt-24 bg-ink px-5 pb-10 pt-20 text-white">
      <Wave color="text-ink" />

      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.5fr_0.9fr_1fr]">

        <div>
          <img src={footerLogo} alt="Air Bounce" className="h-14 w-auto" />
          <p className="mt-6 font-bold">{footer.phone}</p>
          <p className="mt-1 font-medium">{footer.email}</p>
          <div className="mt-6 flex gap-3">
            {footer.socials.map((social) => {
              const Icon = socialIcons[social.name as keyof typeof socialIcons]
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-coral"
                >
                  <Icon className="h-5 w-5" />
                </a>
              )
            })}
          </div>
        </div>

        {/* Event updates */}
        <div>
          <h3 className="font-display text-2xl font-semibold text-sun">{footer.updatesTitle}</h3>

          {/* Email box: white pill with the red button inside it */}
          <form
            onSubmit={(event) => {
              event.preventDefault()
              const email = new FormData(event.currentTarget).get('email')
              console.log('Event updates email:', email)
              event.currentTarget.reset()
            }}
            className="mt-5 flex overflow-hidden rounded-full bg-white p-1"
          >
            <input
              name="email"
              type="email"
              required
              placeholder={footer.emailPlaceholder}
              className="min-w-0 flex-1 bg-transparent px-4 text-sm font-medium text-ink outline-none placeholder:text-ink/50"
            />
            <AnimatedButton>
              <button type="submit" className="rounded-full bg-coral px-5 py-3 text-sm font-bold text-white">
                {footer.followLabel}
              </button>
            </AnimatedButton>
          </form>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-display text-2xl font-semibold text-sun">{footer.linksTitle}</h3>
          <ul className="mt-5 space-y-2 font-medium">
            {footer.links.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="transition-colors hover:text-sun">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Branch addresses */}
        <div className="space-y-6">
          {footer.addresses.map((a) => (
            <div key={a.city}>
              <p className="font-bold">{a.city}</p>
              <p>{a.place}</p>
              <a
                href={a.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-bold text-sun underline-offset-4 hover:underline"
              >
                View on Google Maps
              </a>
              <p>{a.email}</p>
              <p>{a.phone}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row">
        <p>{footer.copyright}</p>
        <p>
          {footer.credit}{' '}
          <a
            href={footer.creditUrl}
            target="_blank"
            rel="noopener"
            className="font-bold text-white transition-colors hover:text-sun"
          >
            {footer.creditName}
          </a>
        </p>
      </div>
    </footer>
  )
}
export default Footer