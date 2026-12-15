import { useLocation } from 'react-router-dom'

const SITE = 'https://theairbounce.com'
const IMAGE = `${SITE}/og-image.jpg`

const pages: Record<string, { title: string; description: string }> = {
  '/': {
    title: "Air Bounce | India's Largest Bouncy Castle in Gandhidham, Gujarat",
    description:
      'Air Bounce is India\'s largest bouncy castle and inflatable park in Gandhidham, Gujarat. Giant slides, obstacle courses and non-stop fun for kids, teens and adults. Book your tickets today.',
  },
  '/about': {
    title: 'About Us | Air Bounce',
    description:
      'Learn the story behind Air Bounce, India\'s largest bouncy castle, and how we keep every jump safe, clean and full of joy for all ages.',
  },
  '/faq': {
    title: 'FAQs | Air Bounce',
    description:
      'Answers to common questions about Air Bounce tickets, timings, safety, age groups and what to bring before you bounce.',
  },
  '/contact': {
    title: 'Contact Us | Air Bounce',
    description:
      'Get in touch with Air Bounce in Gandhidham, Gujarat for bookings, birthday parties, group events and general enquiries.',
  },
  '/cancellation-refund-policy': {
    title: 'Cancellation & Refund Policy | Air Bounce',
    description: 'Read the Air Bounce ticket cancellation and refund policy.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Air Bounce',
    description: 'How Air Bounce collects, uses and protects your personal information.',
  },
  '/terms-conditions': {
    title: 'Terms & Conditions | Air Bounce',
    description: 'Terms and conditions for visiting and booking tickets at Air Bounce.',
  },
}

// React 19 hoists <title>, <meta> and <link> into <head> automatically.
export default function Seo() {
  const { pathname } = useLocation()
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const page = pages[path]
  if (!page) {
    return (
      <>
        <title>Page Not Found | Air Bounce</title>
        <meta name="robots" content="noindex, follow" />
      </>
    )
  }
  const url = `${SITE}${path === '/' ? '/' : path}`
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={IMAGE} />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={IMAGE} />
    </>
  )
}
