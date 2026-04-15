# KARIO

Astro + Tailwind CSS website for KARIO — clean everyday menswear.

## Tech Stack

- [Astro](https://astro.build) (latest, static output)
- [Tailwind CSS v4](https://tailwindcss.com)
- Deployed via [Cloudflare Pages](https://pages.cloudflare.com)

## Project Structure

```
/
├── public/               # Static assets (favicon, etc.)
├── src/
│   ├── components/       # Reusable Astro components
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── ProductCard.astro
│   │   └── BlogCard.astro
│   ├── data/             # Content/mock data
│   │   ├── products.ts
│   │   └── blog.ts
│   ├── layouts/
│   │   └── Layout.astro  # Base HTML layout
│   ├── pages/
│   │   ├── index.astro   # Homepage
│   │   ├── about.astro   # About page
│   │   ├── blog.astro    # Blog listing
│   │   ├── blog/
│   │   │   └── [slug].astro  # Blog post pages
│   │   └── shop.astro    # Shop page
│   └── styles/
│       └── global.css    # Tailwind + base styles
├── astro.config.mjs
├── wrangler.toml         # Cloudflare Pages config
└── package.json
```

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:4321)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Deployment — Cloudflare Pages

### Option 1: Git Integration (recommended)

1. Push this repo to GitHub or GitLab
2. Go to [Cloudflare Pages dashboard](https://dash.cloudflare.com) → Pages → Create a project
3. Connect your repository
4. Set the build configuration:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** 22 (set in environment variables: `NODE_VERSION = 22`)
5. Click **Save and Deploy**

### Option 2: Direct upload via Wrangler CLI

```bash
# Install Wrangler globally if not already installed
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Build the site
npm run build

# Deploy (first time — creates the project)
wrangler pages deploy dist --project-name kario

# Subsequent deploys
wrangler pages deploy dist --project-name kario
```

## Content Editing

- **Products:** Edit `src/data/products.ts` to add, remove, or update products
- **Blog posts:** Edit `src/data/blog.ts` to manage blog content
- **Contact details:** Update `src/components/Footer.astro` and the contact sections in `src/pages/index.astro` and `src/pages/about.astro`
- **Site domain:** Update the `site` field in `astro.config.mjs` when you have your final Cloudflare Pages URL

## Adding Product Images

Currently product cards show placeholder initials. To add real images:

1. Place image files in `public/images/products/`
2. Add an `image` field to each product in `src/data/products.ts`
3. Update `src/components/ProductCard.astro` to use `<img src={product.image} />` instead of the placeholder
