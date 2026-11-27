// Testimonials shown on the home page.
// To change one, edit the fields below. Photos live in public/images/testimonials/
// (square images work best). Optional: `source` (e.g. "Upwork") shows a small tag.
export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company?: string;
  quote: string;
  rating: number; // 1-5
  photo?: string;
  source?: string;
  placeholder?: boolean;
};

// Hidden for now. Set to true only when these are real quotes from real clients
// who agreed to be shown.
export const showTestimonials: boolean = false;

export const testimonials: Testimonial[] = [
  {
    id: "olivia-bennett",
    name: "Olivia Bennett",
    role: "Business Owner",
    quote:
      "Zunaiba helped simplify our repetitive tasks through smart AI automation. Her approach to workflow optimization made our daily processes much more efficient.",
    rating: 5,
    photo: "/images/testimonials/olivia-bennett.webp",
  },
  {
    id: "james-anderson",
    name: "James Anderson",
    role: "Startup Founder",
    quote:
      "The chatbot solution was well-structured and easy to use. It helped create a smoother experience for handling customer inquiries and improving communication.",
    rating: 5,
    photo: "/images/testimonials/james-anderson.webp",
  },
  {
    id: "emily-carter",
    name: "Emily Carter",
    role: "Digital Business Owner",
    quote:
      "Zunaiba delivered a clean, modern website with great attention to detail. The overall design and user experience made a strong impression.",
    rating: 5,
    photo: "/images/testimonials/emily-carter.webp",
  },
];
