export interface Product {
  id: string
  name: string
  price: number
  category: string
  description: string
  sizes: string[]
  images: string[]
  featured?: boolean
  newArrival?: boolean
}

export const products: Product[] = [
  {
    id: "1",
    name: "Cashmere Wool Coat",
    price: 349,
    category: "Outerwear",
    description: "Luxurious cashmere blend coat with a timeless silhouette. Features a classic notch lapel and double-breasted closure for an elegant look that transcends seasons.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80"
    ],
    featured: true,
    newArrival: true
  },
  {
    id: "2",
    name: "Silk Midi Dress",
    price: 229,
    category: "Dresses",
    description: "Effortlessly elegant silk midi dress with a fluid drape. The minimalist design features delicate pleating and a flattering bias cut.",
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80"
    ],
    featured: true
  },
  {
    id: "3",
    name: "Tailored Linen Blazer",
    price: 189,
    category: "Outerwear",
    description: "Impeccably tailored linen blazer with a relaxed fit. Perfect for creating sophisticated layered looks throughout the warmer months.",
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
    ],
    featured: true
  },
  {
    id: "4",
    name: "High-Waisted Trousers",
    price: 129,
    category: "Bottoms",
    description: "Classic high-waisted trousers with a straight leg silhouette. Crafted from premium wool blend for comfort and durability.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80"
    ],
    newArrival: true
  },
  {
    id: "5",
    name: "Merino Wool Sweater",
    price: 149,
    category: "Knitwear",
    description: "Luxuriously soft merino wool sweater with a relaxed fit. The perfect layering piece for effortless everyday elegance.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80"
    ],
    featured: true
  },
  {
    id: "6",
    name: "Cotton Poplin Shirt",
    price: 89,
    category: "Tops",
    description: "Crisp cotton poplin shirt with a refined oversized fit. A wardrobe essential that transitions seamlessly from day to evening.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80"
    ]
  },
  {
    id: "7",
    name: "Leather Belt",
    price: 79,
    category: "Accessories",
    description: "Premium Italian leather belt with a sleek gold-tone buckle. A timeless accessory that elevates any ensemble.",
    sizes: ["S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80"
    ]
  },
  {
    id: "8",
    name: "Cashmere Scarf",
    price: 119,
    category: "Accessories",
    description: "Ultra-soft cashmere scarf in a versatile neutral tone. Adds a touch of luxury to any outfit.",
    sizes: ["One Size"],
    images: [
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&q=80",
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&q=80"
    ],
    newArrival: true
  },
  {
    id: "9",
    name: "Structured Tote Bag",
    price: 259,
    category: "Accessories",
    description: "Sophisticated structured tote in premium leather. Features clean lines and ample space for everyday essentials.",
    sizes: ["One Size"],
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80"
    ],
    featured: true
  },
  {
    id: "10",
    name: "Wide-Leg Jeans",
    price: 139,
    category: "Bottoms",
    description: "Contemporary wide-leg jeans crafted from premium Japanese denim. Features a high rise and relaxed silhouette.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80",
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=800&q=80"
    ]
  },
  {
    id: "11",
    name: "Draped Blouse",
    price: 109,
    category: "Tops",
    description: "Elegant draped blouse with subtle volume and movement. The sophisticated silhouette flatters every figure.",
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=800&q=80",
      "https://images.unsplash.com/photo-1551489186-cf8726f514f8?w=800&q=80"
    ],
    newArrival: true
  },
  {
    id: "12",
    name: "Minimalist Watch",
    price: 299,
    category: "Accessories",
    description: "Refined minimalist watch with a premium leather strap and gold-tone accents. A statement piece for the modern individual.",
    sizes: ["One Size"],
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80",
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80"
    ],
    featured: true
  }
]

export const categories = [
  { name: "All", slug: "all" },
  { name: "Outerwear", slug: "outerwear" },
  { name: "Dresses", slug: "dresses" },
  { name: "Tops", slug: "tops" },
  { name: "Bottoms", slug: "bottoms" },
  { name: "Knitwear", slug: "knitwear" },
  { name: "Accessories", slug: "accessories" }
]

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return products
  return products.filter(p => p.category.toLowerCase() === category.toLowerCase())
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured)
}

export function getNewArrivals(): Product[] {
  return products.filter(p => p.newArrival)
}
