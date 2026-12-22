// CMS endpoint: `testimonial` - guest reviews.
import { fetchAPI } from "@/lib/api";
import { Testimonial } from "@/types/content";
import { Raw, str, num, stripHtml } from "./helpers";

export async function getTestimonials(): Promise<Testimonial[]> {
  const data = await fetchAPI<Raw[]>("testimonial");
  return (Array.isArray(data) ? data : []).map((raw) => ({
    name: str(raw.name),
    rating: num(raw.rating, 5),
    content: stripHtml(str(raw.content)),
    via: str(raw.via) || undefined,
  }));
}
