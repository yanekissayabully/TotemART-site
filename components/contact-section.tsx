// "use client"

// import { motion, useInView } from "framer-motion"
// import { useRef } from "react"
// import { Mail, Phone, MapPin, Instagram, Facebook, Send } from "lucide-react"

// const contactMethods = [
//   {
//     icon: Mail,
//     label: "Email",
//     value: "totemart@example.com",
//     href: "mailto:totemart@example.com",
//   },
//   {
//     icon: Phone,
//     label: "Телефон",
//     value: "+7 (999) 123-45-67",
//     href: "tel:+79991234567",
//   },
//   {
//     icon: MapPin,
//     label: "Местоположение",
//     value: "Москва, Россия",
//     href: null,
//   },
// ]

// const socialLinks = [
//   {
//     name: "Instagram",
//     icon: Instagram,
//     href: "https://instagram.com",
//     username: "@totemart",
//     color: "hover:text-[#E4405F]",
//   },
//   {
//     name: "Facebook",
//     icon: Facebook,
//     href: "https://facebook.com",
//     username: "totemart Page",
//     color: "hover:text-[#1877F2]",
//   },
//   {
//     name: "Telegram",
//     icon: Send,
//     href: "https://t.me/totemart",
//     username: "@totemart",
//     color: "hover:text-[#0088cc]",
//   },
// ]

// export function ContactSection() {
//   const ref = useRef(null)
//   const isInView = useInView(ref, { once: true, margin: "-100px" })

//   return (
//     <section id="contact" ref={ref} className="py-16 lg:py-24 bg-background">
//       <div className="container-custom">
//         <div className="max-w-5xl mx-auto">
//           {/* Header */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={isInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.6 }}
//             className="mb-12 lg:mb-16 text-center"
//           >
//             <h2 className="text-3xl lg:text-5xl font-light mb-6 text-balance">Контакты</h2>
//             <p className="text-lg lg:text-xl font-light text-muted-foreground leading-relaxed max-w-2xl mx-auto">
//               Открыта для новых проектов, сотрудничества и интересных разговоров об искусстве
//             </p>
//           </motion.div>

//           {/* Contact Methods */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={isInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="grid md:grid-cols-3 gap-6 mb-12 lg:mb-16"
//           >
//             {contactMethods.map((method, index) => {
//               const Icon = method.icon
//               const content = (
//                 <div
//                   key={index}
//                   className="bg-card rounded-lg p-8 shadow-md hover:shadow-xl transition-all duration-300 h-full group"
//                 >
//                   <div className="flex flex-col items-center text-center space-y-4">
//                     <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
//                       <Icon className="h-8 w-8 text-secondary" />
//                     </div>
//                     <div>
//                       <p className="text-sm font-light text-muted-foreground mb-2">{method.label}</p>
//                       <p className="text-base font-light text-foreground group-hover:text-secondary transition-colors">
//                         {method.value}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               )

//               return method.href ? (
//                 <a key={index} href={method.href} className="block">
//                   {content}
//                 </a>
//               ) : (
//                 <div key={index}>{content}</div>
//               )
//             })}
//           </motion.div>

//           {/* Social Media */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={isInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.6, delay: 0.3 }}
//             className="bg-card rounded-lg p-8 lg:p-10 shadow-lg mb-12 lg:mb-16"
//           >
//             <h3 className="text-2xl lg:text-3xl font-light mb-8 text-center text-secondary">Социальные сети</h3>
//             <div className="grid md:grid-cols-3 gap-6">
//               {socialLinks.map((social, index) => {
//                 const Icon = social.icon
//                 return (
//                   <a key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="group">
//                     <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-lg hover:bg-background transition-all duration-300">
//                       <div className="w-14 h-14 rounded-full bg-background flex items-center justify-center group-hover:scale-110 transition-transform">
//                         <Icon className={`h-7 w-7 text-foreground transition-colors ${social.color}`} />
//                       </div>
//                       <div>
//                         <p className="text-base font-light text-foreground mb-1">{social.name}</p>
//                         <p className="text-sm font-light text-muted-foreground">{social.username}</p>
//                       </div>
//                     </div>
//                   </a>
//                 )
//               })}
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   )
// }



"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, Phone, MapPin, Instagram, MessageCircle, Send } from "lucide-react"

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
    name: "WhatsApp",
    icon: MessageCircle,
    href: "https://wa.me/79991234567",
    username: "Написать",
    color: "hover:text-[#25D366]",
  },
  {
    name: "Telegram",
    icon: Send,
    href: "https://t.me/totemart",
    username: "@totemart",
    color: "hover:text-[#0088cc]",
  },
]

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <section id="contact" ref={ref} className="py-12 lg:py-16 bg-background">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-8 lg:mb-12 text-center"
          >
            <h2 className="text-2xl lg:text-4xl font-light mb-4 text-balance">Контакты</h2>
            <p className="text-base lg:text-lg font-light text-muted-foreground leading-relaxed max-w-xl mx-auto">
              Готова к новым проектам и творческим обсуждениям
            </p>
          </motion.div>

          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid md:grid-cols-3 gap-4 mb-8 lg:mb-12"
          >
            {contactMethods.map((method, index) => {
              const Icon = method.icon
              const content = (
                <div
                  key={index}
                  className="bg-card/50 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 h-full group border border-border/50"
                >
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs font-light text-muted-foreground mb-1">{method.label}</p>
                      <p className="text-sm font-light text-foreground group-hover:text-secondary transition-colors">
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
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card/30 rounded-xl p-6 lg:p-8 shadow-sm border border-border/50"
          >
            <h3 className="text-xl lg:text-2xl font-light mb-6 text-center text-secondary">Социальные сети</h3>
            <div className="grid md:grid-cols-3 gap-4 max-w-md mx-auto">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <a key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="group">
                    <div className="flex flex-col items-center text-center space-y-3 p-4 rounded-lg hover:bg-background/50 transition-all duration-300">
                      <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center group-hover:scale-105 transition-transform border border-border/50">
                        <Icon className={`h-6 w-6 text-foreground transition-colors ${social.color}`} />
                      </div>
                      <div>
                        <p className="text-sm font-light text-foreground mb-1">{social.name}</p>
                        <p className="text-xs font-light text-muted-foreground">{social.username}</p>
                      </div>
                    </div>
                  </a>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}