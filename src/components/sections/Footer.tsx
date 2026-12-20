import { motion } from 'motion/react'

export function Footer() {
  return (
    <footer className="bg-primary text-white py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto text-center"
      >
        <h3 className="text-2xl font-bold mb-4 font-poppins">
          Bluefin Lawn and Outdoor Solutions
        </h3>
        <p className="mb-6 text-white/80">
          Professional lawn care and landscaping services
        </p>

        {/* PLACEHOLDER — Awaiting owner input: Jonathan will provide real contact info and social links */}
        <div className="flex flex-wrap justify-center gap-6 mb-6">
          <a href="#" className="hover:text-accent transition-colors cursor-pointer">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-accent transition-colors cursor-pointer">
            Terms of Service
          </a>
          <a href="#" className="hover:text-accent transition-colors cursor-pointer">
            Facebook
          </a>
          <a href="#" className="hover:text-accent transition-colors cursor-pointer">
            Instagram
          </a>
        </div>

        <p className="text-sm text-white/60">
          © {new Date().getFullYear()} Bluefin Lawn and Outdoor Solutions. All rights reserved.
        </p>
      </motion.div>
    </footer>
  )
}