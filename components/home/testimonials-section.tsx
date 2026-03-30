"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    quote: "The quality is exceptional. Every piece I own from ZAIRA has become a staple in my wardrobe. True investment pieces.",
    author: "Isabella M.",
    location: "New York"
  },
  {
    id: 2,
    quote: "Finally, a brand that understands timeless elegance. The cashmere coat I purchased three years ago still looks brand new.",
    author: "Charlotte R.",
    location: "London"
  },
  {
    id: 3,
    quote: "The attention to detail is remarkable. From the stitching to the fabric selection, everything speaks of craftsmanship.",
    author: "Sofia L.",
    location: "Paris"
  }
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const current = testimonials[currentIndex]

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl md:text-4xl tracking-tight">
            What Our Clients Say
          </h2>
        </div>

        {/* Testimonial */}
        <div className="text-center">
          <Quote className="w-10 h-10 mx-auto mb-8 text-accent" />
          <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl leading-relaxed text-foreground mb-8 text-pretty">
            &quot;{current.quote}&quot;
          </blockquote>
          <div className="text-sm">
            <p className="font-medium">{current.author}</p>
            <p className="text-muted-foreground">{current.location}</p>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prevTestimonial}
              className="p-2 border border-border hover:border-foreground transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 transition-colors ${
                    index === currentIndex ? "bg-foreground" : "bg-border"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextTestimonial}
              className="p-2 border border-border hover:border-foreground transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
