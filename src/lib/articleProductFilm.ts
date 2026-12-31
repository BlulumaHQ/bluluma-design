// Insight article (approved by Sony Dec 31 2026). English only for now: the Chinese version comes later,
// so it stays off /zh and /zh-cn (enOnly) until then.
import type { Article } from "./articles";

/** Cut with small English lines under the Chinese captions. The Chinese page will use "/video/bluluma-ai-product-film" (no English lines). */
const V = "/video/bluluma-ai-product-film-en";

export const productFilmArticle: Article = {
  title: "AI made this ad. Taste decided what stayed.",
  slug: "ai-product-video-without-a-camera",
  date: "2026-12-31",
  category: "Video",
  industry: "General",
  tags: ["AI Video", "Product Video", "Small Business"],
  enOnly: true,
  imageAlt: { en: "Black Bluluma business card with foil logo, gold edge and hexagon window, from an AI-made product film", zh: "" },
  video: {
    src: V,
    label: "32-second AI-made product film of the Bluluma business card",
    note: "32 seconds, made with AI. English voice, Chinese and English captions.",
    uploadDate: "2026-12-31T12:50:00-08:00",
    duration: "PT32S",
  },
  excerpt: "No camera, no crew, no editor. How our AI team made a 32-second product film, and what a person still had to decide.",
  seoTitle: "AI Product Video: An Ad Made Without a Camera | Bluluma",
  metaDescription: "No camera, no crew, no editor. See how our AI team made a 32-second product film, what a person still had to decide, and what we need to film yours.",
  content: [
    "Nobody filmed this ad. There was no camera, no studio and no editor.",
    "The product is our own business card. One person gave the direction. Our AI team did the rest.",
    "How it was made",
    "1. **The look.** Most shots started as a single still image, so we could approve the style before anything moved.\n2. **The 3D.** We built the card as a 3D model for the shots where proportions had to be exact.\n3. **The motion and light.** AI turned the stills into moving shots, with light travelling across the foil and the gold edge.\n4. **The sound.** Voice, music and effects were generated, then timed to the picture.\n5. **The check.** We reviewed the cut, sent back what was wrong, and fixed it.",
    "Making it is easy now. Choosing is the work",
    "AI can give you a hundred versions before lunch. Most of them look fine. The hard part is knowing which ninety-nine to throw away.",
    "We threw away a lot. The card's proportions were wrong. In one shot, the paper suddenly looked twice as thick. In another, the logo stood up from the card when it should have been pressed in. We cut a whole sequence because it didn't belong, and replaced the voice because it felt wrong.",
    "AI made all of those. A person said no.",
    "When everyone has the same tools, taste is what separates the results. Our founder, Sony Lin, has been a designer for more than 20 years. Much of that time went into learning what to leave out.",
    "What this means for your product",
    "You don't have to book a studio or ship samples to see your product in a film. It can come apart in mid-air, or sit in a place that doesn't exist. If you don't like the mood, we change it without a reshoot.",
    "Some things should still be filmed for real: customer testimonials, your actual team, and results you are promising. We will tell you which is which.",
    "What we need from you",
    "- Clear photos of the product from several angles\n- Your logo file\n- Exact sizes, colours and materials\n- One sentence on how people should feel when they see it",
    "The same team can run other work",
    "A film is one job. Replying to enquiries, sending quotes and following up are others. We [set up those systems](/services/ai-automation) too.",
  ].join("\n\n"),
  cta: { title: "What do you want to film?", body: "Tell us what you sell, and we'll tell you how we would film it.", href: "/proposal", label: "Get a Quote" },
};
