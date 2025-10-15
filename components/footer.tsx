import Link from "next/link"
import { Instagram, Facebook, Mail } from "lucide-react"

const socialLinks = [
  { name: "Instagram", href: "#", icon: Instagram },
  { name: "Facebook", href: "#", icon: Facebook },
  { name: "Email", href: "mailto:totemart@example.com", icon: Mail },
]

export function Footer() {
  return (
    <footer className="bg-[#111111] text-[#EAEAEA]">
      <div className="container-custom py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-light mb-4 text-[#D4AF37]">TotemART</h3>
            <p className="text-sm font-light leading-relaxed text-[#EAEAEA]/80">
              Я говорю с миром через холст. Если ты услышал — значит, это не зря.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-[#D4AF37]">Навигация</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm font-light hover:text-[#FDFD96] transition-colors">
                  Главная
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-sm font-light hover:text-[#FDFD96] transition-colors">
                  Галерея
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm font-light hover:text-[#FDFD96] transition-colors">
                  Обо мне
                </Link>
              </li>
              <li>
                <Link href="/order" className="text-sm font-light hover:text-[#FDFD96] transition-colors">
                  Заказать
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm font-light hover:text-[#FDFD96] transition-colors">
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-sm font-medium mb-4 text-[#D4AF37]">Связаться</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="p-2 rounded-full bg-[#EAEAEA]/10 hover:bg-[#FF3CAC] transition-all duration-300 group"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5 text-[#EAEAEA] group-hover:text-white transition-colors" />
                  </a>
                )
              })}
            </div>
            <p className="mt-4 text-sm font-light text-[#EAEAEA]/80">totemart@example.com</p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#EAEAEA]/20">
          <p className="text-sm font-light text-center text-[#EAEAEA]/60">
            © {new Date().getFullYear()} TotemART. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  )
}


