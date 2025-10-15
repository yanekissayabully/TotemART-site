"use client"

import { QuoteBlock } from "@/components/quote-block"

export default function AboutPageClient() {
  return (
    <div className="py-16 lg:py-24">
      <div className="container-custom">
        {/* Hero section */}
        <div className="mb-16 lg:mb-24">
          <h1 className="text-4xl lg:text-6xl font-light mb-6 text-balance">Обо мне</h1>
          <p className="text-xl lg:text-2xl font-light text-muted-foreground leading-relaxed max-w-3xl">
            Художник, который говорит правду через цвет и форму
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16 lg:mb-24">
          {/* Left column - Image */}
          <div className="relative">
            <div className="sticky top-24">
              <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-2xl">
                <img
                  src="/totemart-portrait-in-studio.jpg"
                  alt="Художник в студии"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-6 text-center">
                <p className="text-sm font-light text-muted-foreground">В мастерской, 2024</p>
              </div>
            </div>
          </div>

          {/* Right column - Story */}
          <div className="space-y-8 lg:space-y-12">
            <section>
              <h2 className="text-2xl lg:text-3xl font-light mb-6 text-secondary">Моя история</h2>
              <div className="space-y-4 text-base lg:text-lg font-light leading-relaxed text-foreground/90">
                <p>
                  Я начал рисовать не потому, что хотел быть художником. Я начал, потому что не мог молчать. Каждая
                  линия, каждый мазок — это слова, которые я не могу произнести вслух.
                </p>
                <p>
                  Мое искусство родилось из противоречий: между тем, что мы видим, и тем, что чувствуем; между комфортом
                  лжи и болью правды. Я не создаю картины для украшения интерьеров. Я создаю зеркала, в которых мы можем
                  увидеть себя настоящими.
                </p>
                <p>
                  Годы учебы в академии научили меня технике. Но жизнь научила меня смелости — смелости быть честным,
                  даже когда это неудобно. Особенно когда это неудобно.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-light mb-6 text-secondary">Мой подход</h2>
              <div className="space-y-4 text-base lg:text-lg font-light leading-relaxed text-foreground/90">
                <p>
                  Я работаю интуитивно, позволяя эмоциям направлять кисть. Каждая работа начинается с вопроса: "Что я
                  чувствую прямо сейчас?" И заканчивается ответом, который часто удивляет даже меня.
                </p>
                <p>
                  Мои любимые материалы — масло и акрил. Они позволяют создавать текстуры, которые можно не только
                  видеть, но и почти чувствовать. Я люблю контрасты: яркие цвета против приглушенных, хаос против
                  порядка, свет против тени.
                </p>
                <p>
                  Для меня искусство — это не про красоту. Это про истину. А истина не всегда красива. Но она всегда
                  необходима.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl lg:text-3xl font-light mb-6 text-secondary">Вдохновение</h2>
              <div className="space-y-4 text-base lg:text-lg font-light leading-relaxed text-foreground/90">
                <p>
                  Меня вдохновляет все, что заставляет чувствовать: музыка, которая пробирает до костей; разговоры,
                  которые длятся до рассвета; тишина, которая говорит громче слов.
                </p>
                <p>
                  Я нахожу красоту в несовершенстве, силу в уязвимости, надежду в отчаянии. Мои работы — это попытка
                  поймать эти мимолетные моменты осознания и сохранить их на холсте.
                </p>
                <p>
                  Каждый день я просыпаюсь с одним желанием: создать что-то, что заставит хотя бы одного человека
                  остановиться и подумать. Если моя работа вызывает у вас эмоции — любые эмоции — значит, я сделал свое
                  дело.
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Final quote */}
        <div className="max-w-4xl mx-auto py-16 lg:py-24">
          <QuoteBlock quote="Я говорю с миром через холст. Если ты услышал — значит, это не зря." />
        </div>

        {/* Stats or achievements */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 py-16 lg:py-24 border-t border-border">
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
        </div>
      </div>
    </div>
  )
}
