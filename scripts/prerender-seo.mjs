import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');
const srcDir = path.join(root, 'src', 'react-app');

const site = 'https://www.tejasdesai.realtor';
const siteName = 'Tejas Desai | Pittsburgh REALTOR®';
const defaultImage = `${site}/tejas-headshot.jpg`;

function read(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function write(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content);
}

function evalLiteral(raw) {
  return Function(`"use strict"; return (${raw});`)();
}

function parseBlogPosts() {
  const source = read(path.join(srcDir, 'data', 'blogPosts.ts'));
  const regex = /slug:\s*'([^']+)'[\s\S]*?title:\s*([^\n]+?),(?:\r?\n)[\s\S]*?excerpt:\s*([^\n]+?),(?:\r?\n)[\s\S]*?date:\s*([^\n]+?),(?:\r?\n)[\s\S]*?readTime:\s*([^\n]+?),(?:\r?\n)[\s\S]*?image:\s*([^\n]+?),(?:\r?\n)/g;
  const posts = [];
  let match;
  while ((match = regex.exec(source)) !== null) {
    posts.push({
      slug: match[1],
      title: evalLiteral(match[2].trim().replace(/,$/, '')),
      excerpt: evalLiteral(match[3].trim().replace(/,$/, '')),
      date: evalLiteral(match[4].trim().replace(/,$/, '')),
      readTime: evalLiteral(match[5].trim().replace(/,$/, '')),
      image: evalLiteral(match[6].trim().replace(/,$/, '')),
    });
  }
  return posts;
}

function parseNeighborhoods() {
  const source = read(path.join(srcDir, 'data', 'neighborhoods.ts'));
  const match = source.match(/export const neighborhoods: Neighborhood\[] = (\[[\s\S]*?\]);/);
  if (!match) {
    return [];
  }
  return evalLiteral(match[1]);
}

const staticRoutes = [
  {
    route: '/',
    title: 'Tejas Desai | Pittsburgh REALTOR® | Wexford, Cranberry, North Hills',
    description: 'Tejas Desai is a Compass REALTOR® serving Wexford, Cranberry Township, Gibsonia, Marshall Township, Warrendale, and North Hills PA. Expert guidance for buyers, sellers, and relocators in the Pittsburgh north suburbs. Call 412-608-3981.',
    type: 'WebSite',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: siteName,
        url: `${site}/`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'RealEstateAgent',
        name: 'Tejas Desai',
        url: site,
        telephone: '+1-412-608-3981',
        email: 'tejas.desai@compass.com',
        image: defaultImage,
        description: 'Compass REALTOR® serving Pittsburgh northern suburbs including Wexford, Cranberry Township, Sewickley, Mars, Gibsonia, and North Hills communities.',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Wexford',
          addressRegion: 'PA',
          postalCode: '15090',
          addressCountry: 'US'
        },
        areaServed: ['Wexford PA', 'Cranberry Township PA', 'Sewickley PA', 'North Hills PA', 'Mars PA', 'Gibsonia PA', 'Pittsburgh PA'],
        worksFor: {
          '@type': 'RealEstateAgent',
          name: 'Compass Real Estate'
        },
        sameAs: ['https://www.linkedin.com/company/tejasdesai-realtor/']
      }
    ]
  },
  {
    route: '/about',
    title: 'About Tejas Desai | Compass REALTOR® | Wexford PA',
    description: 'Meet Tejas Desai, a Compass REALTOR® in Wexford PA. 25+ years of professional experience, relocation perspective, and practical guidance for Pittsburgh North buyers and sellers.',
    type: 'AboutPage'
  },
  {
    route: '/buy',
    title: 'Buying a Home in Pittsburgh | Tejas Desai REALTOR®',
    description: 'Looking for your dream home in Pittsburgh? Browse current listings, use my mortgage calculator, and get my free first-time homebuyer checklist. Tejas Desai makes home buying simple.',
    type: 'WebPage'
  },
  {
    route: '/sell',
    title: 'Selling Your Pittsburgh Home | Tejas Desai REALTOR®',
    description: 'Ready to sell your Pittsburgh home? Get a free home valuation, professional marketing plan, and strategic pricing advice from Tejas Desai. Sell faster and for more with Compass.',
    type: 'WebPage'
  },
  {
    route: '/home-valuation',
    title: 'Home Value in Pittsburgh Northern Suburbs | Tejas Desai REALTOR',
    description: 'Get a free home valuation for your Wexford, Cranberry Township, or North Hills home. Tejas Desai provides a comprehensive market analysis with comparable sales and pricing strategy.',
    type: 'WebPage',
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How is my home value determined?',
            acceptedAnswer: { '@type': 'Answer', text: 'Tejas prepares a Comparative Market Analysis using recent comparable sales, active competition, neighborhood demand, and your home\'s condition, upgrades, and lot features.' }
          },
          {
            '@type': 'Question',
            name: 'How long does the valuation process take?',
            acceptedAnswer: { '@type': 'Answer', text: 'A preliminary estimate can be provided within 24 to 48 hours. A detailed CMA usually takes 3 to 5 business days depending on property complexity and available comparables.' }
          },
          {
            '@type': 'Question',
            name: 'Is there any cost or obligation?',
            acceptedAnswer: { '@type': 'Answer', text: 'No. The home valuation is complimentary and comes with no obligation.' }
          }
        ]
      }
    ]
  },
  {
    route: '/relocation',
    title: 'Relocating to Pittsburgh Northern Suburbs | Tejas Desai REALTOR',
    description: 'Relocating to Pittsburgh? Get local guidance on Wexford, Cranberry Township, Sewickley, schools, commute patterns, and finding the right northern suburb for your move.',
    type: 'WebPage'
  },
  {
    route: '/neighborhoods',
    title: 'Pittsburgh Northern Suburbs Neighborhood Guides | Tejas Desai REALTOR®',
    description: 'Explore neighborhood guides for Wexford, Cranberry Township, Warrendale, Gibsonia, Marshall Township, North Hills, and other north-of-Pittsburgh communities with Tejas Desai.',
    type: 'CollectionPage'
  },
  {
    route: '/listings',
    title: 'Pittsburgh Real Estate Listings | Wexford & Cranberry Homes | Tejas Desai',
    description: 'Search active listings and view past transactions across Wexford, Cranberry, and Sewickley. Get access to off-market Pittsburgh properties with Tejas Desai.',
    type: 'SearchResultsPage'
  },
  {
    route: '/resources',
    title: 'Pittsburgh Real Estate Calculators & Home Guides | Tejas Desai',
    description: 'Use my free interactive tools including a Home Affordability Calculator and Rent vs. Buy Calculator. Download expert Pittsburgh real estate guides for buyers and sellers.',
    type: 'WebPage'
  },
  {
    route: '/blog',
    title: 'Pittsburgh Real Estate News & Market Reports | Tejas Desai',
    description: 'Stay updated with the latest Pittsburgh real estate market reports, neighborhood insights, and home buying and selling tips from Tejas Desai, REALTOR®.',
    type: 'Blog'
  },
  {
    route: '/testimonials',
    title: 'Client Testimonials & Reviews | Tejas Desai Pittsburgh REALTOR®',
    description: 'Read real client success stories from families who bought and sold homes in Wexford, Cranberry, and Sewickley with Tejas Desai. Trusted guidance with Compass support.',
    type: 'CollectionPage'
  },
  {
    route: '/contact',
    title: 'Contact Tejas Desai | Pittsburgh North Real Estate Expert',
    description: 'Reach out to Tejas Desai for expert real estate guidance in Wexford, Cranberry, and Sewickley. Call 412-608-3981 or message directly to discuss your goals.',
    type: 'ContactPage'
  },
];

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function routeToOutputPath(route) {
  if (route === '/') return path.join(distDir, 'index.html');
  return path.join(distDir, route.replace(/^\//, ''), 'index.html');
}

function cleanHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[\s\S]*?>/gi, '')
    .replace(/<meta\s+name="robots"[\s\S]*?>/gi, '')
    .replace(/<link\s+rel="canonical"[\s\S]*?>/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[\s\S]*?>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[\s\S]*?>/gi, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');
}

function breadcrumbSchema(route, label) {
  const items = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` }];
  const parts = route.split('/').filter(Boolean);
  let current = site;
  parts.forEach((part, index) => {
    current += `/${part}`;
    items.push({ '@type': 'ListItem', position: index + 2, name: index === parts.length - 1 ? label : part.replace(/-/g, ' '), item: current });
  });
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
}

function webPageSchema(route, title, description, type = 'WebPage') {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: title,
    description,
    url: `${site}${route === '/' ? '/' : route}`,
    isPartOf: { '@type': 'WebSite', name: siteName, url: `${site}/` },
    primaryImageOfPage: defaultImage,
  };
}

function articleSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { '@type': 'Person', name: 'Tejas Desai' },
    publisher: {
      '@type': 'Organization',
      name: 'Tejas Desai REALTOR®',
      url: `${site}/`,
      logo: { '@type': 'ImageObject', url: defaultImage }
    },
    image: post.image.startsWith('http') ? post.image : `${site}${post.image}`,
    mainEntityOfPage: `${site}/blog/${post.slug}`
  };
}

function neighborhoodSchema(neighborhood) {
  return {
    '@context': 'https://schema.org',
    '@type': neighborhood.placeType || 'Place',
    name: neighborhood.name,
    description: neighborhood.metaDescription || neighborhood.description,
    url: `${site}/neighborhoods/${neighborhood.id}`,
    image: neighborhood.image.startsWith('http') ? neighborhood.image : `${site}${neighborhood.image}`,
    containedInPlace: { '@type': 'AdministrativeArea', name: neighborhood.county || 'Allegheny County' },
    subjectOf: `${site}/neighborhoods/${neighborhood.id}`
  };
}

function buildMeta(routeDef) {
  const route = routeDef.route;
  const canonical = `${site}${route === '/' ? '/' : route}`;
  const robots = routeDef.robots || 'index, follow';
  const schema = [
    webPageSchema(route, routeDef.title, routeDef.description, routeDef.type || 'WebPage'),
    ...(route !== '/' ? [breadcrumbSchema(route, routeDef.breadcrumbLabel || routeDef.title)] : []),
    ...(routeDef.schema || []),
  ];

  return `
    <title>${escapeHtml(routeDef.title)}</title>
    <meta name="description" content="${escapeHtml(routeDef.description)}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:site_name" content="${escapeHtml(siteName)}" />
    <meta property="og:type" content="${routeDef.ogType || 'website'}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${escapeHtml(routeDef.title)}" />
    <meta property="og:description" content="${escapeHtml(routeDef.description)}" />
    <meta property="og:image" content="${routeDef.image || defaultImage}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(routeDef.title)}" />
    <meta name="twitter:description" content="${escapeHtml(routeDef.description)}" />
    <meta name="twitter:image" content="${routeDef.image || defaultImage}" />
    ${schema.map((item) => `<script type="application/ld+json">${JSON.stringify(item)}</script>`).join('\n    ')}
  `;
}

function renderRoute(templateHtml, routeDef) {
  const meta = buildMeta(routeDef);
  const cleaned = cleanHead(templateHtml);
  return cleaned.replace('</head>', `${meta}\n  </head>`);
}

function buildAll() {
  if (!fs.existsSync(distDir)) {
    throw new Error('dist/ does not exist. Run vite build first.');
  }

  const template = read(path.join(distDir, 'index.html'));
  const blogPosts = parseBlogPosts();
  const neighborhoods = parseNeighborhoods();

  const routes = [...staticRoutes];

  for (const post of blogPosts) {
    routes.push({
      route: `/blog/${post.slug}`,
      title: `${post.title} | Tejas Desai Pittsburgh REALTOR®`,
      description: post.excerpt,
      type: 'Article',
      ogType: 'article',
      image: post.image.startsWith('http') ? post.image : `${site}${post.image}`,
      breadcrumbLabel: post.title,
      schema: [articleSchema(post)]
    });
  }

  for (const neighborhood of neighborhoods) {
    const faqSchema = neighborhood.faqs?.length
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: neighborhood.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }
      : null;

    routes.push({
      route: `/neighborhoods/${neighborhood.id}`,
      title: `${neighborhood.name} Real Estate Guide | Tejas Desai REALTOR®`,
      description: neighborhood.metaDescription,
      type: 'ProfilePage',
      image: neighborhood.image.startsWith('http') ? neighborhood.image : `${site}${neighborhood.image}`,
      breadcrumbLabel: neighborhood.name,
      schema: [
        neighborhoodSchema(neighborhood),
        ...(faqSchema ? [faqSchema] : []),
      ]
    });
  }

  for (const routeDef of routes) {
    const html = renderRoute(template, routeDef);
    write(routeToOutputPath(routeDef.route), html);
  }

  const notFoundHtml = renderRoute(template, {
    route: '/404',
    title: 'Page Not Found | Tejas Desai Pittsburgh REALTOR®',
    description: 'The page you are looking for does not exist. Browse Pittsburgh real estate listings, neighborhood guides, or contact Tejas Desai for help.',
    type: 'WebPage',
    robots: 'noindex, nofollow',
    breadcrumbLabel: '404'
  });
  write(path.join(distDir, '404.html'), notFoundHtml);

  console.log(`Generated SEO HTML for ${routes.length} routes plus 404 page.`);
}

buildAll();
