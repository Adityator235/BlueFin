export interface Review {
  id: number
  reviewerName: string
  rating: number
  text: string
  date?: string
  source: 'Google'
}

// PLACEHOLDER — Awaiting owner input: Jonathan will provide real Google reviews
export const reviews: Review[] = [
  {
    id: 1,
    reviewerName: 'John D.',
    rating: 5,
    text: 'Great service, very professional. My lawn looks amazing!',
    source: 'Google',
  },
  {
    id: 2,
    reviewerName: 'Sarah M.',
    rating: 5,
    text: 'Excellent work on our landscaping project. Highly recommend!',
    source: 'Google',
  },
  {
    id: 3,
    reviewerName: 'Mike R.',
    rating: 5,
    text: 'Fast, reliable, and affordable. Will use again!',
    source: 'Google',
  },
  {
    id: 4,
    reviewerName: 'Emily L.',
    rating: 5,
    text: 'Transformed our backyard. The team was fantastic!',
    source: 'Google',
  },
  {
    id: 5,
    reviewerName: 'David K.',
    rating: 5,
    text: 'Professional service and great communication throughout.',
    source: 'Google',
  },
  {
    id: 6,
    reviewerName: 'Lisa P.',
    rating: 5,
    text: 'Our lawn has never looked better. Thank you!',
    source: 'Google',
  },
  {
    id: 7,
    reviewerName: 'James T.',
    rating: 5,
    text: 'Great attention to detail and fair pricing.',
    source: 'Google',
  },
  {
    id: 8,
    reviewerName: 'Amanda B.',
    rating: 5,
    text: 'They did an amazing job on our garden consultation.',
    source: 'Google',
  },
  {
    id: 9,
    reviewerName: 'Robert C.',
    rating: 5,
    text: 'Reliable service, always on time. Very impressed!',
    source: 'Google',
  },
  {
    id: 10,
    reviewerName: 'Jennifer W.',
    rating: 5,
    text: 'Professional tree services. They handled everything!',
    source: 'Google',
  },
  {
    id: 11,
    reviewerName: 'Kevin H.',
    rating: 5,
    text: 'Property cleanup was thorough and efficient.',
    source: 'Google',
  },
  {
    id: 12,
    reviewerName: 'Michelle S.',
    rating: 5,
    text: 'Beautiful flower bed installation. Love the result!',
    source: 'Google',
  },
  {
    id: 13,
    reviewerName: 'Daniel F.',
    rating: 5,
    text: 'Rock and mulch installation looks incredible.',
    source: 'Google',
  },
  {
    id: 14,
    reviewerName: 'Rachel G.',
    rating: 5,
    text: 'Edging service is precise and well-done.',
    source: 'Google',
  },
  {
    id: 15,
    reviewerName: 'Christopher N.',
    rating: 5,
    text: 'Lawn mowing service is consistent and reliable.',
    source: 'Google',
  },
  {
    id: 16,
    reviewerName: 'Ashley V.',
    rating: 5,
    text: 'Great value for money. Highly satisfied!',
    source: 'Google',
  },
  {
    id: 17,
    reviewerName: 'Brian Z.',
    rating: 5,
    text: 'Bluefin is our go-to for all lawn care needs.',
    source: 'Google',
  },
]