// "use client"

// import { motion, useScroll, useTransform } from "framer-motion"
// import { Button } from "@/components/ui/button"
// import { useRef } from "react"
// import { ArrowRight } from "lucide-react"

// export function HeroSection() {
//   const containerRef = useRef<HTMLDivElement>(null)
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start start", "end start"],
//   })

//   // Parallax effects
//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
//   const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
//   const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])

//   const scrollToSection = (sectionId: string) => {
//     const element = document.getElementById(sectionId)
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" })
//     }
//   }

//   return (
//     <div ref={containerRef} className="relative min-h-screen overflow-hidden">
//       {/* Background glow effect */}
//       <motion.div
//         className="absolute inset-0 pointer-events-none"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 2 }}
//       >
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
//         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
//       </motion.div>

//       <div className="container-custom relative z-10">
//         <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen py-20">
//           {/* Left side - Text content */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             style={{ opacity }}
//             className="space-y-8 lg:space-y-12"
//           >
//             {/* Small greeting */}
//             <motion.p
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 0.8, delay: 0.4 }}
//               className="text-sm lg:text-base font-light text-muted-foreground tracking-wide uppercase"
//             >
//               Добро пожаловать
//             </motion.p>

//             {/* Main manifesto quote */}
//             <div className="space-y-6">
//               <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light leading-tight text-balance">
//                 Правда не всегда удобна.
//               </h1>
//               <p className="text-2xl sm:text-3xl lg:text-4xl font-light leading-relaxed text-balance text-foreground/80">
//                 Но я не для удобства — я для пробуждения.
//               </p>
//             </div>

//             {/* CTA Buttons */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.6 }}
//               className="flex flex-col sm:flex-row gap-4"
//             >
//               <Button
//                 onClick={() => scrollToSection("gallery")}
//                 size="lg"
//                 className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
//               >
//                 <span className="flex items-center gap-2">
//                   Посмотреть коллекцию
//                   <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
//                 </span>
//               </Button>

//               <Button
//                 onClick={() => scrollToSection("order")}
//                 size="lg"
//                 variant="outline"
//                 className="border-foreground/20 hover:border-accent hover:text-black transition-all duration-300 bg-transparent"
//               >
//                 Заказать
//               </Button>
//             </motion.div>
//           </motion.div>

//           {/* Right side - Featured artwork with parallax */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             style={{ y, scale }}
//             className="relative"
//           >
//             <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
//               {/* Artwork image */}
//               <motion.div
//                 className="absolute inset-0 bg-gradient-to-br from-secondary/20 via-primary/20 to-accent/20"
//                 animate={{
//                   opacity: [0.5, 0.8, 0.5],
//                 }}
//                 transition={{
//                   duration: 4,
//                   repeat: Number.POSITIVE_INFINITY,
//                   ease: "easeInOut",
//                 }}
//               />
//               <img
//                 src="/abstract-modern-art-painting-with-bold-colors.jpg"
//                 alt="Featured artwork"
//                 className="w-full h-full object-cover"
//               />

//               {/* Overlay gradient */}
//               <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

//               {/* Artwork info */}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: 1 }}
//                 className="absolute bottom-0 left-0 right-0 p-6 lg:p-8"
//               >
//                 <p className="text-sm font-light text-secondary mb-2">Избранная работа</p>
//                 <h3 className="text-xl lg:text-2xl font-light text-foreground">Пробуждение</h3>
//               </motion.div>
//             </div>

//             {/* Decorative elements */}
//             <motion.div
//               className="absolute -top-4 -right-4 w-24 h-24 border border-secondary/30 rounded-full"
//               animate={{
//                 scale: [1, 1.1, 1],
//                 opacity: [0.3, 0.6, 0.3],
//               }}
//               transition={{
//                 duration: 3,
//                 repeat: Number.POSITIVE_INFINITY,
//                 ease: "easeInOut",
//               }}
//             />
//             <motion.div
//               className="absolute -bottom-4 -left-4 w-32 h-32 border border-accent/30 rounded-full"
//               animate={{
//                 scale: [1, 1.15, 1],
//                 opacity: [0.3, 0.6, 0.3],
//               }}
//               transition={{
//                 duration: 4,
//                 repeat: Number.POSITIVE_INFINITY,
//                 ease: "easeInOut",
//                 delay: 0.5,
//               }}
//             />
//           </motion.div>
//         </div>
//       </div>

//       {/* Scroll indicator */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 1, delay: 1.2 }}
//         style={{ opacity }}
//         className="absolute bottom-8 left-1/2 -translate-x-1/2"
//       >
//         <motion.div
//           animate={{ y: [0, 10, 0] }}
//           transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
//           className="w-6 h-10 border-2 border-foreground/20 rounded-full flex items-start justify-center p-2"
//         >
//           <motion.div className="w-1 h-2 bg-secondary rounded-full" />
//         </motion.div>
//       </motion.div>
//     </div>
//   )
// }






"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useRef } from "react"
import { ArrowRight, ChevronDown } from "lucide-react"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  // Parallax effects
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden">
      {/* Enhanced background glow effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-slow delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-secondary/3 rounded-full blur-2xl" />
      </motion.div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen py-16 lg:py-16">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ opacity }}
            className="space-y-6 lg:space-y-8 pt-12 lg:pt-20"
          >
            {/* Small greeting */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-sm lg:text-base font-light text-muted-foreground tracking-widest uppercase"
            >
              Искусство, которое говорит
            </motion.p>

            {/* Main manifesto quote */}
            <div className="space-y-4 lg:space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.1] text-balance"
              >
                Правда не всегда
                <span className="block text-accent font-normal mt-2">удобна.</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed text-balance text-foreground/70"
              >
                Но я не для удобства — я для пробуждения.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-3 pt-4"
            >
              <Button
                onClick={() => scrollToSection("gallery")}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group px-8 py-6 text-base font-normal"
              >
                <span className="flex items-center gap-3">
                  Посмотреть коллекцию
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Button>

              <Button
                onClick={() => scrollToSection("order")}
                size="lg"
                variant="outline"
                className="border-border hover:border-accent hover:bg-accent/5 hover:text-accent transition-all duration-300 px-8 py-6 text-base font-normal"
              >
                Заказать работу
              </Button>
            </motion.div>
          </motion.div>

          {/* Right side - Featured artwork with parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ y, scale }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative aspect-[3/4] w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-border/50">
              {/* Artwork image */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-primary/10 to-accent/10"
                animate={{
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              
              <img
                src="/hero2.jpg"
                alt="Featured artwork"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Enhanced overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/10 to-transparent" />

              {/* Artwork info */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 bg-gradient-to-t from-background/90 to-transparent"
              >
                <p className="text-sm font-light text-muted-foreground mb-2 tracking-wide">Текущая работа</p>
                <h3 className="text-2xl lg:text-3xl font-light text-foreground mb-2">Пробуждение</h3>
                <p className="text-sm text-muted-foreground font-light">Холст, масло • 2024</p>
              </motion.div>
            </div>

            {/* Subtle decorative elements */}
            <motion.div
              className="absolute -top-3 -right-3 w-20 h-20 border border-secondary/20 rounded-full pointer-events-none"
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute -bottom-3 -left-3 w-28 h-28 border border-accent/20 rounded-full pointer-events-none"
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: 5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 1,
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <p className="text-xs text-muted-foreground font-light tracking-widest uppercase">Листайте</p>
          <div className="w-5 h-8 border border-foreground/20 rounded-full flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="w-0.5 h-2 bg-secondary rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}