import { motion } from 'motion/react'
import { services } from '@/data/services'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Scissors,
  AlignLeft,
  Flower,
  Mountain,
  TreePine,
  Sparkles,
  Leaf,
} from 'lucide-react'

const iconMap = {
  Scissors,
  AlignLeft,
  Flower,
  Mountain,
  TreePine,
  Sparkles,
  Leaf,
} as const

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 px-4 bg-muted">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-poppins">
            Our Services
          </h2>
          <p className="text-lg text-foreground/80">
            Comprehensive lawn care and landscaping solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap]
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      {IconComponent && <IconComponent className="w-6 h-6 text-accent" />}
                      <CardTitle className="text-xl font-poppins">{service.name}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80 mb-4">{service.description}</p>
                    <p className="text-accent font-semibold">{service.placeholderPrice}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}