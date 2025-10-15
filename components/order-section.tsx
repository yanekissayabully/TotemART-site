"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { OrderForm } from "@/components/order-form"

export function OrderSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="order" ref={ref} className="py-16 lg:py-24 bg-card">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12 lg:mb-16 text-center"
          >
            <h2 className="text-3xl lg:text-5xl font-light mb-6 text-balance">Заказать картину</h2>
            <p className="text-lg lg:text-xl font-light text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Расскажите мне о своих чувствах, и я создам для вас уникальное произведение искусства
            </p>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <OrderForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
