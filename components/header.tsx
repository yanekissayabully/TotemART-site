"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Главная", href: "/" },
  { name: "Обо мне", href: "/#about" },
  { name: "Галерея", href: "/gallery" },
  { name: "Заказать", href: "/#order" },
  { name: "Контакты", href: "/#contact" },
]

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault()
      const id = href.substring(2)
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
        setMobileMenuOpen(false)
      }
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container-custom py-4 lg:py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl lg:text-2xl font-light tracking-tight text-foreground hover:text-secondary transition-colors"
          >
            TotemART
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className={cn(
                  "text-sm font-light tracking-wide transition-colors relative group",
                  pathname === item.href ? "text-secondary" : "text-foreground hover:text-secondary",
                )}
              >
                {item.name}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px bg-secondary transition-all",
                    pathname === item.href ? "w-full" : "w-0 group-hover:w-full",
                  )}
                />
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-foreground hover:text-secondary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className={cn(
                    "text-base font-light tracking-wide transition-colors",
                    pathname === item.href ? "text-secondary" : "text-foreground hover:text-secondary",
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}


// "use client"

// import type React from "react"

// import Link from "next/link"
// import { usePathname } from "next/navigation"
// import { useState } from "react"
// import { Menu, X } from "lucide-react"
// import { cn } from "@/lib/utils"
// import Image from "next/image"

// const navigation = [
//   { name: "Главная", href: "/" },
//   { name: "Обо мне", href: "/#about" },
//   { name: "Галерея", href: "/gallery" },
//   { name: "Заказать", href: "/#order" },
//   { name: "Контакты", href: "/#contact" },
// ]

// export function Header() {
//   const pathname = usePathname()
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

//   const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
//     if (href.startsWith("/#")) {
//       e.preventDefault()
//       const id = href.substring(2)
//       const element = document.getElementById(id)
//       if (element) {
//         element.scrollIntoView({ behavior: "smooth" })
//         setMobileMenuOpen(false)
//       }
//     }
//   }

//   return (
//     <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
//       <nav className="container-custom py-4 lg:py-6">
//         <div className="flex items-center justify-between">
//           {/* Logo */}
//           <Link
//             href="/"
//             className="hover:opacity-80 transition-opacity"
//           >
//             <Image
//               src="/logo.jpg" // Путь к вашему логотипу в public папке
//               alt="Художник"
//               width={120} // Настройте под размер вашего логотипа
//               height={40} // Настройте под размер вашего логотипа
//               className="h-8 w-auto lg:h-10" // Настройте высоту под ваш логотип
//               priority
//             />
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center gap-8">
//             {navigation.map((item) => (
//               <Link
//                 key={item.name}
//                 href={item.href}
//                 onClick={(e) => handleClick(e, item.href)}
//                 className={cn(
//                   "text-sm font-light tracking-wide transition-colors relative group",
//                   pathname === item.href ? "text-secondary" : "text-foreground hover:text-secondary",
//                 )}
//               >
//                 {item.name}
//                 <span
//                   className={cn(
//                     "absolute -bottom-1 left-0 h-px bg-secondary transition-all",
//                     pathname === item.href ? "w-full" : "w-0 group-hover:w-full",
//                   )}
//                 />
//               </Link>
//             ))}
//           </div>

//           {/* Mobile menu button */}
//           <button
//             type="button"
//             className="md:hidden p-2 text-foreground hover:text-secondary transition-colors"
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           >
//             {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         {mobileMenuOpen && (
//           <div className="md:hidden mt-4 pt-4 border-t border-border">
//             <div className="flex flex-col gap-4">
//               {navigation.map((item) => (
//                 <Link
//                   key={item.name}
//                   href={item.href}
//                   onClick={(e) => handleClick(e, item.href)}
//                   className={cn(
//                     "text-base font-light tracking-wide transition-colors",
//                     pathname === item.href ? "text-secondary" : "text-foreground hover:text-secondary",
//                   )}
//                 >
//                   {item.name}
//                 </Link>
//               ))}
//             </div>
//           </div>
//         )}
//       </nav>
//     </header>
//   )
// }