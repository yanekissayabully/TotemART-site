"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { QuoteBlock } from "@/components/quote-block"

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="py-16 lg:py-24 bg-card">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 lg:mb-16 text-center"
        >
          <h2 className="text-3xl lg:text-5xl font-light mb-6 text-balance">Обо мне</h2>
          <p className="text-lg lg:text-xl font-light text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Художник, который говорит правду через цвет и форму
          </p>
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-12 lg:mb-16">
          {/* Left column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/about.jpg"
                alt="Художник в студии"
                className="w-full h-full object-cover"
              />
            </div>
            {/* <div className="mt-6 text-center">
              <p className="text-sm font-light text-muted-foreground">В мастерской, 2024</p>
            </div> */}
          </motion.div>

          {/* Right column - Story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6 lg:space-y-8"
          >
            <div>
              <h3 className="text-xl lg:text-2xl font-light mb-4 text-secondary">Моя история</h3>
              <div className="space-y-4 text-base lg:text-lg font-light leading-relaxed text-foreground/90">
                <p>
                  Я начала рисовать не потому, что хотела быть художником. Я начала, потому что не могла молчать. Каждая
                  линия, каждый мазок — это слова, которые я не могу произнести вслух.
                </p>
                <p>
                  Мое искусство родилось из противоречий: между тем, что мы видим, и тем, что чувствуем; между комфортом
                  лжи и болью правды. Я не создаю картины для украшения интерьеров. Я создаю зеркала, в которых мы можем
                  увидеть себя настоящими.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl lg:text-2xl font-light mb-4 text-secondary">Мой подход</h3>
              <div className="space-y-4 text-base lg:text-lg font-light leading-relaxed text-foreground/90">
                <p>
                  Я работаю интуитивно, позволяя эмоциям направлять кисть. Мои любимые материалы — масло и акрил. Они
                  позволяют создавать текстуры, которые можно не только видеть, но и почти чувствовать.
                </p>
                <p>
                  Для меня искусство — это не про красоту. Это про истину. А истина не всегда красива. Но она всегда
                  необходима.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-4xl mx-auto py-8 lg:py-12"
        >
          <QuoteBlock quote="Я говорю с миром через холст. Если ты услышал — значит, это не зря." />
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 py-12 lg:py-16 border-t border-border"
        >
          <div className="text-center">
            <p className="text-4xl lg:text-5xl font-light text-secondary mb-2">10+</p>
            <p className="text-sm lg:text-base font-light text-muted-foreground">Лет творчества</p>
          </div>
          <div className="text-center">
            <p className="text-4xl lg:text-5xl font-light text-secondary mb-2">150+</p>
            <p className="text-sm lg:text-base font-light text-muted-foreground">Работ создано</p>
          </div>
          <div className="text-center">
            <p className="text-4xl lg:text-5xl font-light text-secondary mb-2">25+</p>
            <p className="text-sm lg:text-base font-light text-muted-foreground">Выставок</p>
          </div>
          <div className="text-center">
            <p className="text-4xl lg:text-5xl font-light text-secondary mb-2">8</p>
            <p className="text-sm lg:text-base font-light text-muted-foreground">Стран</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
