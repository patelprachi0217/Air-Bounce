import { bookingUrl } from './booking'

export const navLinks = [
    { label: 'Home', to: "/" },
    { label: 'About Us', to: "/about" },
    {
        label: 'Booking',
        to: bookingUrl,
        external: true,
    },
    { label: 'FAQs', to: "/faq" },
    { label: 'Contact Us', to: "/contact" }
]
