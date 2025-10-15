import { OrderForm } from "@/components/order-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Заказать картину | Художник",
  description: "Закажите уникальную картину, созданную специально для вас.",
}

export default function OrderPage() {
  return (
    <div className="py-16 lg:py-24">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12 lg:mb-16 text-center">
            <h1 className="text-4xl lg:text-6xl font-light mb-6 text-balance">Заказать картину</h1>
            <p className="text-lg lg:text-xl font-light text-muted-foreground leading-relaxed">
              Расскажите мне о своей мечте, и я воплощу её в жизнь на холсте
            </p>
          </div>

          {/* Form */}
          <OrderForm />

          {/* Additional info */}
          <div className="mt-16 lg:mt-20 space-y-8">
            <div className="bg-card rounded-lg p-8 lg:p-10 shadow-md">
              <h2 className="text-2xl font-light mb-4 text-secondary">Как это работает</h2>
              <ol className="space-y-4 text-base font-light leading-relaxed text-foreground/90">
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-medium">
                    1
                  </span>
                  <span>Заполните форму, рассказав о своих пожеланиях и ощущениях</span>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-medium">
                    2
                  </span>
                  <span>Я свяжусь с вами в течение 24 часов для обсуждения деталей</span>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-medium">
                    3
                  </span>
                  <span>Мы согласуем концепцию, размер, цветовую гамму и сроки</span>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-medium">
                    4
                  </span>
                  <span>Я создам эскиз для вашего утверждения</span>
                </li>
                <li className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-medium">
                    5
                  </span>
                  <span>После утверждения начинается работа над картиной (обычно 2-4 недели)</span>
                </li>
              </ol>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card rounded-lg p-6 lg:p-8 shadow-md">
                <h3 className="text-xl font-light mb-3 text-secondary">Стоимость</h3>
                <p className="text-sm font-light leading-relaxed text-foreground/90">
                  Цена зависит от размера, сложности и техники. Минимальная стоимость — от 80 000 ₽. Точную цену я
                  назову после обсуждения вашего проекта.
                </p>
              </div>
              <div className="bg-card rounded-lg p-6 lg:p-8 shadow-md">
                <h3 className="text-xl font-light mb-3 text-secondary">Сроки</h3>
                <p className="text-sm font-light leading-relaxed text-foreground/90">
                  Обычно работа занимает 2-4 недели с момента утверждения эскиза. Срочные заказы возможны за
                  дополнительную плату.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
