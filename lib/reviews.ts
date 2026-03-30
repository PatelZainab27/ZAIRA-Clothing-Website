export interface Review {
  id: string
  productId: string
  userName: string
  rating: number
  title: string
  comment: string
  date: string
  verified: boolean
}

export const reviews: Review[] = [
  {
    id: "r1",
    productId: "1",
    userName: "Alexandra M.",
    rating: 5,
    title: "Absolutely stunning",
    comment: "This coat exceeded my expectations. The cashmere is incredibly soft and the fit is perfect. Worth every penny!",
    date: "2024-02-15",
    verified: true
  },
  {
    id: "r2",
    productId: "1",
    userName: "James L.",
    rating: 4,
    title: "Great quality, runs slightly large",
    comment: "Beautiful coat with excellent craftsmanship. Consider sizing down if you prefer a more fitted look.",
    date: "2024-02-10",
    verified: true
  },
  {
    id: "r3",
    productId: "2",
    userName: "Sophie K.",
    rating: 5,
    title: "My new favorite dress",
    comment: "The silk drapes beautifully and the color is exactly as shown. I've received so many compliments!",
    date: "2024-02-08",
    verified: true
  },
  {
    id: "r4",
    productId: "2",
    userName: "Emma R.",
    rating: 5,
    title: "Elegant and timeless",
    comment: "Perfect for both casual and formal occasions. The quality is exceptional.",
    date: "2024-01-28",
    verified: true
  },
  {
    id: "r5",
    productId: "3",
    userName: "Michael T.",
    rating: 4,
    title: "Versatile piece",
    comment: "Great blazer for summer. Lightweight yet structured. Just what I was looking for.",
    date: "2024-02-01",
    verified: true
  },
  {
    id: "r6",
    productId: "4",
    userName: "Isabella F.",
    rating: 5,
    title: "Perfect fit",
    comment: "These trousers are incredibly well-made. The high waist is flattering and the fabric is comfortable all day.",
    date: "2024-02-12",
    verified: true
  },
  {
    id: "r7",
    productId: "5",
    userName: "David W.",
    rating: 5,
    title: "Luxuriously soft",
    comment: "The merino wool is top quality. This sweater has become a staple in my wardrobe.",
    date: "2024-02-05",
    verified: true
  },
  {
    id: "r8",
    productId: "6",
    userName: "Sarah C.",
    rating: 4,
    title: "Great everyday shirt",
    comment: "Crisp and well-made. The oversized fit is trendy without being too baggy.",
    date: "2024-01-30",
    verified: true
  },
  {
    id: "r9",
    productId: "9",
    userName: "Charlotte H.",
    rating: 5,
    title: "Investment piece",
    comment: "This tote is worth the investment. The leather is beautiful and it holds everything I need.",
    date: "2024-02-14",
    verified: true
  },
  {
    id: "r10",
    productId: "12",
    userName: "Oliver P.",
    rating: 5,
    title: "Stunning timepiece",
    comment: "Minimalist design with impeccable quality. The gold accents add a touch of elegance.",
    date: "2024-02-11",
    verified: true
  },
  {
    id: "r11",
    productId: "1",
    userName: "Victoria N.",
    rating: 5,
    title: "Perfect winter investment",
    comment: "I've been searching for the perfect coat for years and finally found it. The attention to detail is remarkable.",
    date: "2024-01-25",
    verified: true
  },
  {
    id: "r12",
    productId: "5",
    userName: "Thomas B.",
    rating: 4,
    title: "Excellent quality",
    comment: "Very comfortable and warm. The color is beautiful and versatile.",
    date: "2024-02-03",
    verified: false
  }
]

export function getReviewsByProductId(productId: string): Review[] {
  return reviews.filter(r => r.productId === productId)
}

export function getAverageRating(productId: string): number {
  const productReviews = getReviewsByProductId(productId)
  if (productReviews.length === 0) return 0
  const total = productReviews.reduce((sum, r) => sum + r.rating, 0)
  return Math.round((total / productReviews.length) * 10) / 10
}

export function getReviewCount(productId: string): number {
  return getReviewsByProductId(productId).length
}
