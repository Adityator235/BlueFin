export interface Service {
  id: number
  name: string
  description: string
  icon: string
  placeholderPrice: string
  category?: string
}

// PLACEHOLDER — Awaiting owner input: Jonathan will provide real service details and pricing
export const services: Service[] = [
  {
    id: 1,
    name: 'Lawn Mowing',
    description: 'Regular lawn mowing service to keep your grass healthy and looking great.',
    icon: 'Scissors',
    placeholderPrice: 'Contact for Pricing',
    category: 'Lawn Care',
  },
  {
    id: 2,
    name: 'Edging',
    description: 'Precise edging along walkways and driveways for a clean, polished look.',
    icon: 'AlignLeft',
    placeholderPrice: 'Contact for Pricing',
    category: 'Lawn Care',
  },
  {
    id: 3,
    name: 'Flower Bed Installation',
    description: 'Beautiful flower bed design and installation to enhance your outdoor space.',
    icon: 'Flower',
    placeholderPrice: 'Contact for Pricing',
    category: 'Landscaping',
  },
  {
    id: 4,
    name: 'Rock and Mulch Installation',
    description: 'Decorative rock and mulch installation for low-maintenance, attractive landscaping.',
    icon: 'Mountain',
    placeholderPrice: 'Contact for Pricing',
    category: 'Landscaping',
  },
  {
    id: 5,
    name: 'Tree Services',
    description: 'Professional tree trimming, pruning, and removal services.',
    icon: 'TreePine',
    placeholderPrice: 'Contact for Pricing',
    category: 'Tree Care',
  },
  {
    id: 6,
    name: 'Property Cleanup',
    description: 'Thorough property cleanup service for seasonal maintenance or one-time projects.',
    icon: 'Sparkles',
    placeholderPrice: 'Contact for Pricing',
    category: 'Maintenance',
  },
  {
    id: 7,
    name: 'Garden Consultation',
    description: 'Expert garden consultation to help you plan and design your ideal outdoor space.',
    icon: 'Leaf',
    placeholderPrice: 'Contact for Pricing',
    category: 'Consultation',
  },
]