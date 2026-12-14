import { footer } from '../../data/footer'
import footerLogo from '../../assets/air-bounce-1.svg'
import Wave from './Wave'
import { FacebookIcon, InstagramIcon, YoutubeIcon } from './Icons'

const socials = [YoutubeIcon, FacebookIcon, InstagramIcon]

function Footer() {
  return (
    <footer className="relative mt-24 bg-ink px-5 pb-10 pt-20 text-white">
      <Wave color="text-ink" />

      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-4">

        <div>
          <img src={footerLogo} alt="Air Bounce" className="h-14 w-auto" />
          <p className="mt-6 font-bold">{footer.phone}</p>
          <p className="mt-1 font-medium">{footer.email}</p>
          <div className="mt-6 flex gap-3">
            {socials.map((Icon, i) => (
              <span key={i} className="grid h-11 w-11 place-items-center rounded-full bg-white/10">
                <Icon className="h-5 w-5" />
              </span>
            ))}
          </div>
        </div>

        {/* Event updates */}
        <div>
          <h3 className="font-display text-2xl font-semibold text-sun">{footer.updatesTitle}</h3>
        </div>

        {/* Links (plain text) */}
        <div>
          <h3 className="font-display text-2xl font-semibold text-sun">{footer.linksTitle}</h3>
          <ul className="mt-5 space-y-2 font-medium">
            {footer.links.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>

        {/* Branch addresses */}
        <div className="space-y-6">
          {footer.addresses.map((a) => (
            <div key={a.city}>
              <p className="font-bold">{a.city}</p>
              <p>{a.place}</p>
              <p>{a.email}</p>
              <p>{a.phone}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row">
        <p>{footer.copyright}</p>
      </div>
    </footer>
  )
}
export default Footer