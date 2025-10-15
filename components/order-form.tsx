// "use client"

// import type React from "react"

// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Textarea } from "@/components/ui/textarea"
// import { Label } from "@/components/ui/label"
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
// import { motion, AnimatePresence } from "framer-motion"
// import { Loader2, CheckCircle2 } from "lucide-react"

// export function OrderForm() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     artworkType: "series",
//     preferences: "",
//     feeling: "",
//   })
//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [isSubmitted, setIsSubmitted] = useState(false)

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setIsSubmitting(true)

//     try {
//       const response = await fetch("/api/order", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       })

//       if (response.ok) {
//         setIsSubmitted(true)
//         setFormData({
//           name: "",
//           email: "",
//           phone: "",
//           artworkType: "series",
//           preferences: "",
//           feeling: "",
//         })
//       }
//     } catch (error) {
//       console.error("Error submitting form:", error)
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }))
//   }

//   return (
//     <div className="bg-card rounded-lg p-8 lg:p-10 shadow-lg">
//       <AnimatePresence mode="wait">
//         {!isSubmitted ? (
//           <motion.form
//             key="form"
//             initial={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onSubmit={handleSubmit}
//             className="space-y-8"
//           >
//             {/* Contact Information */}
//             <div className="space-y-6">
//               <h2 className="text-2xl font-light text-secondary">Контактная информация</h2>

//               <div className="space-y-2">
//                 <Label htmlFor="name" className="text-sm font-light">
//                   Ваше имя *
//                 </Label>
//                 <Input
//                   id="name"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                   className="bg-background border-border focus:border-secondary"
//                   placeholder="Как к вам обращаться?"
//                 />
//               </div>

//               <div className="grid md:grid-cols-2 gap-6">
//                 <div className="space-y-2">
//                   <Label htmlFor="email" className="text-sm font-light">
//                     Email *
//                   </Label>
//                   <Input
//                     id="email"
//                     name="email"
//                     type="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                     className="bg-background border-border focus:border-secondary"
//                     placeholder="your@email.com"
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="phone" className="text-sm font-light">
//                     Телефон
//                   </Label>
//                   <Input
//                     id="phone"
//                     name="phone"
//                     type="tel"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     className="bg-background border-border focus:border-secondary"
//                     placeholder="+7 (___) ___-__-__"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Artwork Preferences */}
//             <div className="space-y-6">
//               <h2 className="text-2xl font-light text-secondary">О картине</h2>

//               <div className="space-y-4">
//                 <Label className="text-sm font-light">Хочешь работу из серии или индивидуальную? *</Label>
//                 <RadioGroup
//                   value={formData.artworkType}
//                   onValueChange={(value) => setFormData((prev) => ({ ...prev, artworkType: value }))}
//                   className="space-y-3"
//                 >
//                   <div className="flex items-center space-x-3">
//                     <RadioGroupItem value="series" id="series" className="border-border text-secondary" />
//                     <Label htmlFor="series" className="font-light cursor-pointer">
//                       Из существующей серии
//                     </Label>
//                   </div>
//                   <div className="flex items-center space-x-3">
//                     <RadioGroupItem value="custom" id="custom" className="border-border text-secondary" />
//                     <Label htmlFor="custom" className="font-light cursor-pointer">
//                       Индивидуальную работу
//                     </Label>
//                   </div>
//                 </RadioGroup>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="preferences" className="text-sm font-light">
//                   Есть ли место, цвет, размер?
//                 </Label>
//                 <Textarea
//                   id="preferences"
//                   name="preferences"
//                   value={formData.preferences}
//                   onChange={handleChange}
//                   className="bg-background border-border focus:border-secondary min-h-[120px] resize-none"
//                   placeholder="Например: для гостиной, 100x120 см, в теплых тонах..."
//                 />
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="feeling" className="text-sm font-light">
//                   Что ты хочешь чувствовать, глядя на неё? *
//                 </Label>
//                 <Textarea
//                   id="feeling"
//                   name="feeling"
//                   value={formData.feeling}
//                   onChange={handleChange}
//                   required
//                   className="bg-background border-border focus:border-secondary min-h-[120px] resize-none"
//                   placeholder="Расскажите о своих ощущениях, эмоциях, ассоциациях..."
//                 />
//               </div>
//             </div>

//             {/* Submit Button */}
//             <Button
//               type="submit"
//               disabled={isSubmitting}
//               className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 text-base"
//             >
//               {isSubmitting ? (
//                 <>
//                   <Loader2 className="mr-2 h-5 w-5 animate-spin" />
//                   Отправка...
//                 </>
//               ) : (
//                 "Отправить заявку"
//               )}
//             </Button>
//           </motion.form>
//         ) : (
//           <motion.div
//             key="success"
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             className="text-center py-12 space-y-6"
//           >
//             <motion.div
//               initial={{ scale: 0 }}
//               animate={{ scale: 1 }}
//               transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
//             >
//               <CheckCircle2 className="h-20 w-20 text-secondary mx-auto" />
//             </motion.div>
//             <div className="space-y-3">
//               <h3 className="text-3xl font-light text-secondary">Спасибо!</h3>
//               <p className="text-lg font-light text-foreground/80 max-w-md mx-auto leading-relaxed">
//                 Я получил вашу заявку и скоро свяжусь с вами для обсуждения деталей.
//               </p>
//             </div>
//             <Button
//               onClick={() => setIsSubmitted(false)}
//               variant="outline"
//               className="mt-8 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
//             >
//               Отправить ещё одну заявку
//             </Button>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   )
// }



"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { motion, AnimatePresence } from "framer-motion"
import { Loader2, CheckCircle2, ArrowRight } from "lucide-react"

export function OrderForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    artworkType: "series",
    preferences: "",
    feeling: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsSubmitted(true)
        setFormData({
          name: "",
          email: "",
          phone: "",
          artworkType: "series",
          preferences: "",
          feeling: "",
        })
      }
    } catch (error) {
      console.error("Error submitting form:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-8 lg:p-12 shadow-xl border border-border/50">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleSubmit}
            className="space-y-10"
          >
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="space-y-8"
            >
              <div className="text-center mb-6">
                <h2 className="text-3xl font-light text-foreground mb-3">Начнем создавать</h2>
                <p className="text-muted-foreground font-light">Заполните форму, и я свяжусь с вами в течение 24 часов</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium text-foreground/80">
                  Ваше имя *
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-background/50 border-border/50 focus:border-primary transition-all duration-300 h-12 rounded-lg"
                  placeholder="Как к вам обращаться?"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-foreground/80">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-background/50 border-border/50 focus:border-primary transition-all duration-300 h-12 rounded-lg"
                    placeholder="your@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium text-foreground/80">
                    Телефон
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="bg-background/50 border-border/50 focus:border-primary transition-all duration-300 h-12 rounded-lg"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>
              </div>
            </motion.div>

            {/* Artwork Preferences */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-8 pt-6 border-t border-border/30"
            >
              <h3 className="text-xl font-light text-foreground">О картине</h3>

              <div className="space-y-4">
                <Label className="text-sm font-medium text-foreground/80">Хочешь работу из серии или индивидуальную? *</Label>
                <RadioGroup
                  value={formData.artworkType}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, artworkType: value }))}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="relative">
                    <RadioGroupItem value="series" id="series" className="sr-only" />
                    <Label
                      htmlFor="series"
                      className={`flex flex-col p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                        formData.artworkType === "series"
                          ? "border-primary bg-primary/5 "
                          : "border-border/50 bg-background/30 hover:border-primary/30"
                      }`}
                    >
                      <span className="font-medium">Из серии</span>
                      <span className="text-xs text-muted-foreground mt-1">Готовая работа</span>
                    </Label>
                  </div>
                  <div className="relative">
                    <RadioGroupItem value="custom" id="custom" className="sr-only" />
                    <Label
                      htmlFor="custom"
                      className={`flex flex-col p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 ${
                        formData.artworkType === "custom"
                          ? "border-primary bg-primary/5 "
                          : "border-border/50 bg-background/30 hover:border-primary/30"
                      }`}
                    >
                      <span className="font-medium">Индивидуальная</span>
                      <span className="text-xs text-muted-foreground mt-1">Под заказ</span>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferences" className="text-sm font-medium text-foreground/80">
                  Есть ли предпочтения по месту, цвету, размеру?
                </Label>
                <Textarea
                  id="preferences"
                  name="preferences"
                  value={formData.preferences}
                  onChange={handleChange}
                  className="bg-background/50 border-border/50 focus:border-primary transition-all duration-300 min-h-[100px] resize-none rounded-lg"
                  placeholder="Например: для гостиной, 100x120 см, в теплых тонах..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="feeling" className="text-sm font-medium text-foreground/80">
                  Что ты хочешь чувствовать, глядя на неё? *
                </Label>
                <Textarea
                  id="feeling"
                  name="feeling"
                  value={formData.feeling}
                  onChange={handleChange}
                  required
                  className="bg-background/50 border-border/50 focus:border-primary transition-all duration-300 min-h-[120px] resize-none rounded-lg"
                  placeholder="Расскажите о своих ощущениях, эмоциях, ассоциациях..."
                />
              </div>
            </motion.div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="pt-6"
            >
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-base font-medium rounded-lg transition-all duration-300 group"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                    Отправка...
                  </>
                ) : (
                  <>
                    Отправить заявку
                    <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-4 font-light">
                Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
              </p>
            </motion.div>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 space-y-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="relative"
            >
              <CheckCircle2 className="h-24 w-24 text-primary mx-auto" />
              <motion.div
                className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            
            <div className="space-y-4">
              <h3 className="text-4xl font-light text-foreground">Отлично!</h3>
              <p className="text-lg font-light text-muted-foreground max-w-md mx-auto leading-relaxed">
                Заявка получена. Я свяжусь с вами в течение 24 часов для обсуждения деталей.
              </p>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Button
                onClick={() => setIsSubmitted(false)}
                variant="outline"
                className="border-primary  hover:bg-primary hover:text-primary-foreground h-12 px-8 rounded-lg transition-all duration-300"
              >
                Создать еще одну заявку
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}