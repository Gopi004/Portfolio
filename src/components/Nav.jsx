const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-logo">GOPIKRISHNA P</div>
        <div className="nav-links">
          {LINKS.map((link) => (
            <a key={link.label} href={link.href}>{link.label}</a>
          ))}
        </div>
      </div>
    </nav>
  )
}
