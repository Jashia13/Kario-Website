export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  readTime: string;
  image: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "How to Build a Strong Everyday Wardrobe",
    slug: "build-everyday-wardrobe",
    date: "12 April 2025",
    readTime: "4 min read",
    excerpt:
      "A solid wardrobe doesn't need to be large. It needs to be right. Here's how to get there without the noise.",
    image: "/images/blog/everyday-wardrobe.webp",
    content: `
      <p>Most people overcomplicate this. They chase trends, fill their wardrobe with things that felt right in the moment, and end up with a cluttered mess and nothing to wear.</p>
      <p>Building a strong everyday wardrobe comes down to a few simple things: fit, versatility, and quality. In that order.</p>
      <h3>Start with fit</h3>
      <p>Nothing matters more. A well-fitting basic will always look better than an expensive piece that doesn't sit right on your frame. Find cuts that work for you and stick with them.</p>
      <h3>Choose pieces that work together</h3>
      <p>Every item you bring in should be able to work with at least three things you already own. That's the test. If it can't, it's not earning its place.</p>
      <h3>Buy less, wear more</h3>
      <p>Ten pieces you actually reach for will serve you better than thirty you rotate through out of obligation. Edit regularly and be honest with yourself about what you actually wear.</p>
      <p>The goal is a wardrobe that makes getting dressed feel effortless. Not impressive. Effortless.</p>
    `,
  },
  {
    id: "2",
    title: "Smart Casual Style Without Overthinking It",
    slug: "smart-casual-without-overthinking",
    date: "28 March 2025",
    readTime: "3 min read",
    excerpt:
      "Smart casual is one of those dress codes that sounds simple but trips people up. Here's a clear way to think about it.",
    image: "/images/blog/smart-casual.webp",
    content: `
      <p>Smart casual gets overthought. People either dress too formally and feel stiff, or too casually and feel underdressed. The answer is usually somewhere obvious once you stop worrying about rules.</p>
      <h3>The formula that actually works</h3>
      <p>Clean trousers or well-fitting jeans. A shirt, knit, or structured top. Shoes that aren't trainers — or trainers that are clean and minimal. That's most of it.</p>
      <h3>Fabric is everything</h3>
      <p>Smart casual lives and dies on fabric quality. A linen shirt in summer looks considered. A crumpled polyester one doesn't. The same cut in better fabric reads completely differently.</p>
      <h3>Fit again</h3>
      <p>Yes, fit again. Smart casual especially rewards clothes that fit. Not tight. Not baggy. Just right. That's the difference between looking put-together and looking like you tried and missed.</p>
      <p>Don't overthink the category. Just wear clean, well-fitting clothes made from decent fabric. That's it.</p>
    `,
  },
  {
    id: "3",
    title: "Choosing Fit Over Trends",
    slug: "fit-over-trends",
    date: "10 March 2025",
    readTime: "3 min read",
    excerpt:
      "Trends come and go quickly. Good fit stays relevant permanently. Here's why prioritising fit is always the right call.",
    image: "/images/blog/fit-over-trends.webp",
    content: `
      <p>The fastest way to look better in what you wear is simpler than most people think: wear things that fit properly.</p>
      <p>Not the latest silhouette. Not this season's colour. Not whatever's being pushed right now. Just fit.</p>
      <h3>Why fit matters more than anything else</h3>
      <p>A well-fitting garment flatters your frame. It makes you look intentional. It signals that you care without broadcasting that you're trying too hard. It's the quiet confidence of someone who's figured it out.</p>
      <h3>Trends are designed to expire</h3>
      <p>That's the business. A trend needs to die so the next one can sell. Buying into cycles means constantly spending to stay current, and usually looking dated within eighteen months.</p>
      <h3>What actually ages well</h3>
      <p>Classic cuts. Neutral colours. Quality fabrics. Pieces that fit you well and work with what you already own. These things don't expire. They just get worn in, which is better.</p>
      <p>Build around fit first. Everything else is secondary.</p>
    `,
  },
  {
    id: "4",
    title: "The Case for a Capsule Wardrobe",
    slug: "capsule-wardrobe",
    date: "22 February 2025",
    readTime: "4 min read",
    excerpt:
      "Fewer pieces, more options. A capsule wardrobe sounds restrictive but it's actually the most freeing approach to getting dressed.",
    image: "/images/blog/capsule-wardrobe.webp",
    content: `
      <p>The idea of owning fewer clothes sounds counterintuitive when you want to look good every day. But a small, deliberate wardrobe almost always outperforms a full one.</p>
      <p>The reason is simple: when everything works together, every combination is a good one. You stop wasting time and start actually wearing things.</p>
      <h3>What a capsule actually means</h3>
      <p>It doesn't mean owning ten items total. It means owning a core set of pieces — typically fifteen to twenty — that all coordinate. A neutral colour palette helps enormously here. Navy, grey, white, black, and camel cover most combinations without needing to think.</p>
      <h3>Build around versatile pieces</h3>
      <p>A well-cut blazer that works over a t-shirt and under a coat. Straight-leg jeans that sit clean with trainers and leather shoes. A plain white Oxford shirt. A quality knit. These are the workhorses. Everything else supports them.</p>
      <h3>The real benefit</h3>
      <p>Getting dressed stops being a decision. You open the wardrobe and everything is a yes. That low-level mental load you didn't know you had — gone. That's what a capsule actually gives you.</p>
      <p>Start by removing anything you haven't worn in six months. What's left is your actual wardrobe. Work from there.</p>
    `,
  },
  {
    id: "5",
    title: "Dressing Well in Cold Weather Without Losing Your Edge",
    slug: "cold-weather-style",
    date: "5 February 2025",
    readTime: "3 min read",
    excerpt:
      "Cold weather is where most men's style falls apart. It doesn't have to. Here's how to stay sharp when the temperature drops.",
    image: "/images/blog/cold-weather-style.webp",
    content: `
      <p>Winter is the test. It's easy to look good in summer — light layers, clean fits, minimal effort. But when it's cold, most people reach for whatever is warmest and call it done.</p>
      <p>The result is bulk without intention. And bulk without intention reads as sloppy, not practical.</p>
      <h3>Invest in one great coat</h3>
      <p>If there's a single winter purchase worth committing to, it's a coat. Not a puffer. A structured overcoat — wool or wool blend — in a neutral colour. Camel, charcoal, or navy. It goes over everything and immediately elevates whatever is underneath.</p>
      <h3>Layer with purpose</h3>
      <p>A base layer, a mid layer, a top layer. Keep each one fitted. A slim rollneck under a blazer under a coat is sharper than a thick hoodie under a parka, and often just as warm. Fabric matters: merino wool, cotton, and wool blends all breathe better than synthetics.</p>
      <h3>Don't neglect the trousers</h3>
      <p>Heavy, dark trousers ground a winter outfit. Slim-fit dark jeans or charcoal chinos work well. Avoid anything too light in colour — it reads as summery and throws off the balance of the coat above.</p>
      <p>Cold weather is an opportunity, not an obstacle. More layers means more to work with. Use them deliberately.</p>
    `,
  },
  {
    id: "6",
    title: "Why Neutral Colours Always Win",
    slug: "neutral-colours",
    date: "18 January 2025",
    readTime: "3 min read",
    excerpt:
      "Neutrals aren't boring. They're the foundation that makes everything else work — and the reason some men always look put-together.",
    image: "/images/blog/neutral-colours.webp",
    content: `
      <p>When men say they don't know what to wear, the problem is usually the same: too many pieces that don't work together. The fix is almost always neutrals.</p>
      <p>Navy, grey, white, black, camel, stone. These aren't boring colours — they're the colours that work with everything else in the wardrobe. They extend your options rather than limiting them.</p>
      <h3>Why neutrals are easier</h3>
      <p>A grey knitwear over navy jeans works. Navy shirt over charcoal trousers works. White Oxford with anything works. You stop needing to think about combinations because the combinations are always good. That's not boring — that's freedom.</p>
      <h3>Texture is where neutrals get interesting</h3>
      <p>When your palette is neutral, texture does the visual work. A cable-knit beige sweater against dark denim. A wool overcoat over a cotton shirt. Jacquard knit against plain chinos. Neutrals don't clash, so you can mix textures freely and it almost always looks intentional.</p>
      <h3>Introducing colour correctly</h3>
      <p>If you want to add colour, start with one piece — usually a shirt or a knitwear — and keep everything else neutral. That one piece becomes the point. Everything around it stays quiet. It's the difference between looking considered and looking like you tried too many things at once.</p>
      <p>Build neutral first. Add from there.</p>
    `,
  },
];
