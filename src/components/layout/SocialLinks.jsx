import { ArrowUpRight } from 'lucide-react'

export default function SocialLinks({ links = [], showArrow = false, onClick }) {
  return links.map(({ label, href }) => (
    <a key={href} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
      <span>{label}</span>
      {showArrow && <ArrowUpRight size={15} aria-hidden="true" />}
    </a>
  ))
}
