import { motion } from 'motion/react'

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-4xl mx-auto"
      >
        {/* PLACEHOLDER — Awaiting owner input: Jonathan will provide hero image and final copy */}
        <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 font-poppins">
          Bluefin Lawn and Outdoor Solutions
        </h1>
        <p className="text-xl md:text-2xl text-foreground/80 mb-8">
          Professional lawn care and landscaping services for your home
        </p>
        <button
          onClick={() => {
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
          }}
          className="bg-accent text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity cursor-pointer"
        >
          Get a Free Quote
        </button>
      </motion.div>
    </section>
  )
}