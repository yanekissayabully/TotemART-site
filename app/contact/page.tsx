import type { Metadata } from "next"
import { Mail, Phone, MapPin, Instagram, Facebook, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Контакты | Художник",
  description: "Свяжитесь со мной для обсуждения проектов, покупки работ или сотрудничества.",
}

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "totemart@example.com",
    href: "mailto:totemart@example.com",
  },
  {
    icon: Phone,
    label: "Телефон",
    value: "+7 (999) 123-45-67",
    href: "tel:+79991234567",
  },
  {
    icon: MapPin,
    label: "Местоположение",
    value: "Алматы, Казахстан",
    href: null,
  },
]

const socialLinks = [
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://instagram.com",
    username: "@totemart",
    color: "hover:text-[#E4405F]",
  },
  {
    name: "Facebook",
    icon: Facebook,
    href: "https://facebook.com",
    username: "totemart Page",
    color: "hover:text-[#1877F2]",
  },
  {
    name: "Telegram",
    icon: Send,
    href: "https://t.me/totemart",
    username: "@totemart",
    color: "hover:text-[#0088cc]",
  },
]

export default function ContactPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-12 lg:mb-16 text-center">
            <h1 className="text-4xl lg:text-6xl font-light mb-6 text-balance">Связаться со мной</h1>
            <p className="text-lg lg:text-xl font-light text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Открыт для новых проектов, сотрудничества и интересных разговоров об искусстве
            </p>
          </div>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-3 gap-6 mb-16 lg:mb-20">
            {contactMethods.map((method, index) => {
              const Icon = method.icon
              const content = (
                <div
                  key={index}
                  className="bg-card rounded-lg p-8 shadow-md hover:shadow-xl transition-all duration-300 h-full group"
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-8 w-8 text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm font-light text-muted-foreground mb-2">{method.label}</p>
                      <p className="text-base font-light text-foreground group-hover:text-secondary transition-colors">
                        {method.value}
                      </p>
                    </div>
                  </div>
                </div>
              )

              return method.href ? (
                <a key={index} href={method.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={index}>{content}</div>
              )
            })}
          </div>

          {/* Social Media */}
          <div className="bg-card rounded-lg p-8 lg:p-10 shadow-lg mb-16 lg:mb-20">
            <h2 className="text-2xl lg:text-3xl font-light mb-8 text-center text-secondary">Социальные сети</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <a key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="group">
                    <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg hover:bg-background transition-all duration-300">
                      <div className="w-14 h-14 rounded-full bg-background flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className={`h-7 w-7 text-foreground transition-colors ${social.color}`} />
                      </div>
                      <div>
                        <p className="text-base font-light text-foreground mb-1">{social.name}</p>
                        <p className="text-sm font-light text-muted-foreground">{social.username}</p>
                      </div>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-lg p-8 lg:p-12 text-center">
            <h2 className="text-2xl lg:text-3xl font-light mb-4 text-balance">Готовы начать проект?</h2>
            <p className="text-base lg:text-lg font-light text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              Если у вас есть идея, вопрос или просто желание поговорить об искусстве — напишите мне. Я всегда рад новым
              знакомствам и интересным проектам.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/order">Заказать картину</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
              >
                <a href="mailto:totemart@example.com">Написать письмо</a>
              </Button>
            </div>
          </div>

          {/* Working Hours */}
          <div className="mt-16 lg:mt-20 text-center">
            <h3 className="text-xl font-light mb-4 text-secondary">Время работы</h3>
            <p className="text-base font-light text-muted-foreground leading-relaxed">
              Понедельник — Пятница: 10:00 — 19:00
              <br />
              Суббота: 11:00 — 16:00
              <br />
              Воскресенье: Выходной
            </p>
            <p className="mt-4 text-sm font-light text-muted-foreground/80">
              Отвечаю на сообщения обычно в течение 24 часов
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
