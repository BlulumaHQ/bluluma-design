// Insight article (approved by Sony Dec 31 2026). English + Traditional Chinese; /zh-cn is generated.
import type { Article } from "./articles";
import type { ArticleZh } from "./articlesZh";

/** Cut with small English lines under the Chinese captions. The Chinese page uses "/video/bluluma-ai-product-film" (no English lines). */
const V = "/video/bluluma-ai-product-film-en";

export const productFilmArticle: Article = {
  title: "AI made this ad. Taste decided what stayed.",
  slug: "ai-product-video-without-a-camera",
  date: "2026-12-31",
  category: "Video",
  industry: "General",
  tags: ["AI Video", "Product Video", "Small Business"],
  imageAlt: { en: "Black Bluluma business card with foil logo, gold edge and hexagon window, from an AI-made product film", zh: "AI 產品影片裡的 Bluluma 黑色名片，燙金側邊、六角形穿孔" },
  video: {
    src: V,
    label: "32-second AI-made product film of the Bluluma business card",
    note: "32 seconds, made with AI. English voice, Chinese and English captions.",
    uploadDate: "2026-12-31T12:50:00-08:00",
    duration: "PT32S",
  },
  excerpt: "No camera, no crew, no editor. Which AI did which job on a 32-second product film, and what a person still had to decide.",
  seoTitle: "AI Product Video: An Ad Made Without a Camera | Bluluma",
  metaDescription: "How ChatGPT, Muse, Claude and ElevenLabs shared the work on a 32-second product film, and what a person still had to decide.",
  content: [
    "Nobody filmed this ad. There was no camera, no studio and no editor.",
    "The product is our own business card. One person gave the direction. Our AI team did the rest.",
    "Which AI did what",
    "No single AI made this film. Four of them did, each with its own job, and a person checked every round.",
    "1. **ChatGPT drew the stills.** It made the first frames: the card, the light, the background colour. We settled the look here, because a still is much easier to change than a finished shot.\n2. **Muse made the first cut.** It turned those frames into moving shots and gave us a rough film to react to.\n3. **Claude did the 3D and the final edit.** It built the card as a 3D model for the shots where proportions had to be exact, replaced the shots that were wrong, added the captions and cut everything to 32 seconds.\n4. **ElevenLabs made the sound.** The voice, the music and the effects. Claude then timed them to the picture.\n5. **A person said what was wrong.** Every round ended with plain notes, such as \"the card is too fat\". Each note went back to whichever AI could fix it.",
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

export const productFilmZh: Record<string, ArticleZh> = {
  [productFilmArticle.slug]: {
    title: "這支廣告是 AI 做的，留下什麼是人決定的",
    heroTitle: "這支廣告是\u00a0AI\u00a0做的，\u200b留下什麼\u200b是人決定的",
    excerpt: "沒有相機，沒有劇組，沒有剪接師。32 秒的產品影片，哪個 AI 負責什麼，還有哪些事一定要人來決定。",
    seoTitle: "AI 產品影片：一支沒有相機的廣告｜Bluluma",
    metaDescription: "ChatGPT、Muse、Claude、ElevenLabs 怎麼分工做出一支 32 秒的產品影片，還有哪些事一定要人來決定。想拍你的產品，看看我們需要什麼。",
    video: {
      src: "/video/bluluma-ai-product-film",
      label: "用 AI 製作的 32 秒 Bluluma 名片產品影片",
      note: "32 秒，AI 製作。英文旁白，中文字幕。",
    },
    content: [
      "這支廣告，沒有人拍。沒有相機，沒有攝影棚，也沒有剪接師。",
      "片裡的產品是我們自己的名片。一個人出主意，其他的交給 AI 團隊。",
      "哪個 AI 負責什麼",
      "很多人以為是一個 AI 從頭做到完。其實是四個 AI 分工，每一輪都有人檢查。",
      "1. **ChatGPT 畫圖。** 名片長什麼樣、光從哪裡來、背景什麼顏色，都先在圖上決定。改一張圖，比改一段拍好的影片容易多了。\n2. **Muse 做初稿影片。** 它讓圖動起來，先給我們一支可以挑毛病的初稿。\n3. **Claude 做 3D 和最後剪輯。** 比例不能錯的鏡頭，它用 3D 模型重做；不對的畫面換掉，再加上字幕，剪成 32 秒。\n4. **ElevenLabs 做聲音。** 旁白、音樂、音效都是它。Claude 再把聲音對到畫面上。\n5. **人負責說哪裡不對。** 每一輪都會有很直接的意見，例如「名片太胖」，再交給能改的那個 AI 去改。",
      "做出來很容易，會選才難",
      "AI 一個上午就能給你一百張，每一張看起來都不錯。難的是知道哪九十九張不要。",
      "我們丟掉很多。名片的比例不對。同一張桌上的兩張名片，一張大一張小。有一個鏡頭，紙突然厚了一倍。還有一個鏡頭，logo 應該凹進紙裡，結果是凸出來的。有一整段放進來不對味，剪掉。旁白的聲音不喜歡，換掉。",
      "這些全是 AI 做的，說不要的是人。",
      "大家用的工具都一樣，差別就在品味。我們的創辦人 Sony Lin 做了二十幾年設計，很大一部分時間，都在學什麼該拿掉。",
      "換成你的產品，會怎麼樣",
      "不用租攝影棚，也不用寄樣品，就能看到你的產品出現在影片裡。它可以在半空中一層層拆開，也可以放在一個根本不存在的地方。氣氛不喜歡，改就好，不用重拍。",
      "有些東西還是要拍真的：客人的見證、你的團隊，還有你答應客人的成果。哪些該拍、哪些可以用 AI，我們會直接跟你說。",
      "我們需要你給什麼",
      "- 幾張清楚的產品照，不同角度\n- 你的 logo 檔案\n- 正確的尺寸、顏色和材質\n- 一句話：你希望別人看到它的時候，有什麼感覺",
      "同一個團隊，也能做別的事",
      "拍片只是其中一件。回覆詢問、寄報價、跟進客人，[這些流程我們也幫你架好](/services/ai-automation)。",
    ],
    cta: { title: "你想拍什麼？", body: "告訴我們你賣什麼，我們跟你說可以怎麼拍。", href: "/proposal", label: "索取報價" },
  },
};
