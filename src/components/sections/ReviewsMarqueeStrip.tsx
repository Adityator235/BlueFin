import { motion } from 'motion/react'
import { reviews } from '@/data/reviews'
import { Card, CardContent } from '@/components/ui/card'
import { Star } from 'lucide-react'

export function ReviewsMarqueeStrip() {
  return (
    <section id="reviews" className="py-16 md:py-24 px-4 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 font-poppins">
            What Our Customers Say
          </h2>
          <p className="text-lg text-foreground/80">
            5.0 stars on Google from 17 reviews
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            className="flex gap-6"
            animate={{
              x: [0, -100 * reviews.length],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear',
              },
            }}
          >
            {[...reviews, ...reviews].map((review, index) => (
              <Card key={`${review.id}-${index}`} className="min-w-[300px] flex-shrink-0">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-foreground/80 mb-4 italic">"{review.text}"</p>
                  <p className="text-sm font-semibold text-primary">— {review.reviewerName}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}