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
  excerpt: "No camera, no crew, no editor. Which AI did which job on a 32-second product film, and what a person still had to decide.",
  seoTitle: "AI Product Video: An Ad Made Without a Camera | Bluluma",
  metaDescription: "How ChatGPT, Muse, Claude and ElevenLabs shared the work on a 32-second product film, what a person still had to decide, and tips to try it yourself.",
  content: [
    "Nobody filmed this ad. There was no camera, no studio and no editor.",
    "The product is our own business card. One person gave the direction. Our AI team did the rest.",
    "Which AI did what",
    "No single AI made this film. Four of them did, each with its own job, and a person checked every round.",
    "1. **ChatGPT drew the stills.** It made the first frames: the card, the light, the background colour. We settled the look here, because a still is much easier to change than a finished shot.\n2. **Muse made the first cut.** It turned those frames into moving shots and gave us a rough film to react to.\n3. **Claude did the 3D and the final edit.** It built the card as a 3D model for the shots where proportions had to be exact, replaced the shots that were wrong, added the captions and cut everything to 32 seconds.\n4. **ElevenLabs made the sound.** The voice, the music and the effects. Claude then timed them to the picture.\n5. **A person said what was wrong.** Every round ended with plain notes, such as \"the card is too fat\". Each note went back to whichever AI could fix it.",
    "If you want to try it yourself",
    "- **Start with a still, not a video.** Get one image right before you ask anything to move.\n- **Give every AI the same reference.** Use one clear photo of your product and its real measurements. Without them, each tool invents its own version.\n- **Put the real logo in at the end.** AI often redraws small lettering slightly wrong.\n- **Give notes about what you see.** \"The paper is too thick in this shot\" gets fixed. \"Make it better\" doesn't.",
    "Making it is easy now. Choosing is the work",
    "AI can give you a hundred versions before lunch. Most of them look fine. The hard part is knowing which ninety-nine to throw away.",
    "We threw away a lot. The card's proportions were wrong. Two cards on the same desk came out different sizes. In one shot, the paper suddenly looked twice as thick. In another, the logo stood up from the card when it should have been pressed in. We cut a whole sequence because it didn't belong, and replaced the voice because it felt wrong.",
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
