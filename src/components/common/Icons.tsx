import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi"

type IconProps = {
  className?: string
};

export function FacebookIcon({ className }: IconProps) {
  return <FaFacebookF className={className} />
}

export function InstagramIcon({ className }: IconProps) {
  return <FaInstagram className={className} />
}

export function YoutubeIcon({ className }: IconProps) {
  return <FaYoutube className={className} />
}

export function ArrowIcon({ className }: IconProps) {
  return <FiArrowRight className={className} />
}

export function PhoneIcon({ className }: IconProps) {
  return <FaPhoneAlt className={className} />
}