import { company } from '../content'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="on-dark border-t border-white/20 bg-ink py-10 text-white">
      <div className="wrap flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <Logo className="h-12 w-auto self-start" />
        <p className="text-white/85">
          © {new Date().getFullYear()} {company.name}
        </p>
        <a href={company.facebook} className="font-medium underline underline-offset-4 hover:text-accent">
          Facebook
        </a>
      </div>
    </footer>
  )
}
