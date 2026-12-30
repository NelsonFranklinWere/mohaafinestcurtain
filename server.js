const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

const siteData = require('./data/site');
const posts = require('./data/posts').map(post => ({
    ...post,
    categoryLabel: {
        'buying-guides': 'Buying Guide',
        blackout: 'Blackout Curtains',
        'decor-tips': 'Home Décor Tips',
        office: 'Office & Hotel Curtains',
        installation: 'Measurement'
    }[post.category],
    readMinutes: Math.max(1, Math.round(post.body.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200))
}));

// The one public address of the site. It must be the host that actually answers:
// www redirects here, so canonicals, sitemap and feed links never use www.
const BASE_URL = (process.env.BASE_URL || 'https://mohaafinestcurtains.co.ke')
    .replace('://www.', '://')
    .replace(/\/+$/, '');

// These two styles already have a full landing page, which is the one that should rank.
const LANDING_PAGES = {
    'blackout-curtains': '/blackout-curtains',
    'sheer-curtains': '/sheer-curtains'
};

const products = require('./data/products').map(p => ({
    ...p,
    id: p.slug, // catalog ID, also sent with pixel events
    path: `/collections/${p.slug}`,
    url: `${BASE_URL}/collections/${p.slug}`,
    image: `${BASE_URL}/images/${p.slug}.jpg`,
    price: p.price || siteData.defaultPrice,
    // Feeds only: never pass this to a page
    feedPrice: p.price || siteData.defaultPrice || p.catalogPrice || siteData.defaultCatalogPrice
}));

const GROUP_TEXT = {
    fabric: 'We cut and sew to your window size, so you choose the colour, lining and heading. Come and feel the fabric at our Eastleigh showroom, or ask us to send photos of what is in stock.',
    heading: 'This is a heading style, meaning the way the top of the curtain is made, so it can be sewn in most of the fabrics we stock. Tell us whether you have a rod or a track and we will advise if it fits.',
    style: 'This is a look, not a single fabric. We help you match colour, texture and heading to your room, then make the curtains to your window size.'
};

const escapeXml = value => String(value).replace(/[<>&'"]/g, c => (
    { '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]
));

app.disable('x-powered-by');
app.locals.site = siteData;
app.locals.products = products;
app.locals.posts = posts;
// Safe to print inside a <script> tag
app.locals.jsonLd = data => JSON.stringify(data).replace(/</g, '\\u003c');

const breadcrumbs = items => ({
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
        '@type': 'ListItem', position: i + 1, name, item: `${BASE_URL}${path}`
    }))
});

function renderPage(res, view, opts) {
    const urlPath = opts.canonicalPath || (view === 'index' ? '/' : `/${view}`);
    res.render(view, {
        ...opts,
        currentPage: opts.currentPage || (view === 'index' ? 'home' : view),
        phone: siteData.phone,
        phoneIntl: siteData.phoneIntl,
        baseUrl: BASE_URL,
        canonicalUrl: urlPath === '/' ? BASE_URL : `${BASE_URL}${urlPath}`,
        ogType: opts.ogType || 'website',
        ogImage: opts.ogImage || `${BASE_URL}/images/logo.jpeg`
    });
}

// Set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ----- SEO: Sitemap & Robots (before static so dynamic routes take precedence)
app.get('/sitemap.xml', (req, res) => {
    const pages = [
        { path: '', priority: '1.0', changefreq: 'weekly' },
        { path: '/blackout-curtains', priority: '0.95', changefreq: 'monthly' },
        { path: '/sheer-curtains', priority: '0.95', changefreq: 'monthly' },
        { path: '/office-blinds', priority: '0.95', changefreq: 'monthly' },
        { path: '/faq', priority: '0.95', changefreq: 'monthly' },
        { path: '/collections', priority: '0.95', changefreq: 'weekly' },
        { path: '/services', priority: '0.95', changefreq: 'monthly' },
        { path: '/about', priority: '0.8', changefreq: 'monthly' },
        { path: '/blog', priority: '0.8', changefreq: 'weekly' },
        { path: '/how-it-works', priority: '0.8', changefreq: 'monthly' },
        { path: '/gallery', priority: '0.9', changefreq: 'weekly' },
        { path: '/contact', priority: '0.9', changefreq: 'monthly' },
        ...products.filter(p => !LANDING_PAGES[p.slug]).map(p => ({ path: p.path, priority: '0.7', changefreq: 'monthly' })),
        ...posts.map(p => ({ path: `/blog/${p.slug}`, priority: '0.7', changefreq: 'monthly', lastmod: p.date }))
    ];
    res.type('application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${BASE_URL}${p.path}</loc>${p.lastmod ? `
    <lastmod>${p.lastmod}</lastmod>` : ''}
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`);
});

app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.send(`User-agent: *
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`);
});

// ----- Product catalog feed for Meta Commerce Manager (also valid for Google Merchant Center)
app.get('/feeds/meta-catalog.xml', (req, res) => {
    const items = products.map(p => `    <item>
      <g:id>${escapeXml(p.id)}</g:id>
      <g:title>${escapeXml(p.name)}</g:title>
      <g:description>${escapeXml(p.description)}</g:description>
      <g:link>${escapeXml(p.url)}</g:link>
      <g:image_link>${escapeXml(p.image)}</g:image_link>
      <g:availability>in stock</g:availability>
      <g:condition>new</g:condition>${p.feedPrice ? `
      <g:price>${p.feedPrice.toFixed(2)} KES</g:price>` : ''}
      <g:brand>Mohaa Finest Curtains</g:brand>
      <g:product_type>Curtains &gt; ${escapeXml(p.name)}</g:product_type>
      <g:google_product_category>Home &amp; Garden &gt; Decor &gt; Window Treatments &gt; Curtains &amp; Drapes</g:google_product_category>
      <g:custom_label_0>${escapeXml(p.group)}</g:custom_label_0>
    </item>`).join('\n');
    res.type('application/xml');
    res.set('Cache-Control', 'public, max-age=3600');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>Mohaa Finest Curtains</title>
    <link>${BASE_URL}</link>
    <description>Curtains made to measure in Eastleigh, Nairobi</description>
${items}
  </channel>
</rss>`);
});

// Same catalog as a CSV file, using Meta's column names
app.get('/feeds/meta-catalog.csv', (req, res) => {
    const columns = {
        id: p => p.id,
        title: p => p.name,
        description: p => p.description,
        availability: () => 'in stock',
        condition: () => 'new',
        price: p => (p.feedPrice ? `${p.feedPrice.toFixed(2)} KES` : ''),
        link: p => p.url,
        image_link: p => p.image,
        brand: () => 'Mohaa Finest Curtains',
        google_product_category: () => 'Home & Garden > Decor > Window Treatments > Curtains & Drapes',
        product_type: p => `Curtains > ${p.name}`,
        custom_label_0: p => p.group
    };
    const cell = value => `"${String(value).replace(/"/g, '""')}"`;
    const rows = products.map(p => Object.values(columns).map(get => cell(get(p))).join(','));
    res.type('text/csv');
    res.set('Content-Disposition', 'inline; filename="meta-catalog.csv"');
    res.set('Cache-Control', 'public, max-age=3600');
    res.send([Object.keys(columns).join(','), ...rows].join('\r\n') + '\r\n');
});

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ----- Nairobi-based SEO: page meta (titles, descriptions, keywords)
// Target: "curtains Nairobi", "curtain shop Eastleigh", "best curtains Nairobi Kenya", local intent

// Routes
app.get('/', (req, res) => {
    renderPage(res, 'index', {
        title: 'Curtains in Nairobi | Curtain Shop Eastleigh | Mohaa Finest',
        description: 'Custom curtains & luxury drapery in Nairobi from Eastleigh\'s trusted showroom. Free measurement, expert fitting & premium fabrics at Moyale Mall. WhatsApp today.',
        keywords: 'custom curtains Nairobi, luxury drapery Kenya, best curtains Nairobi, curtain shop Eastleigh, Mohaa Finest Curtains, premium window treatments Nairobi'
    });
});

app.get('/services', (req, res) => {
    renderPage(res, 'services', {
        title: 'Curtain Services Nairobi — Sales, Measurement & Installation | Mohaa Finest Curtains Eastleigh',
        description: 'Curtain services in Nairobi & Eastleigh: sheer, blackout & luxury curtains, free measurement & site visits, professional installation. Trusted by homes and businesses across Nairobi and Kenya.',
        keywords: 'curtain services Nairobi, curtain measurement Nairobi, curtain installation Nairobi, curtain sales Eastleigh, office curtains Nairobi, hotel curtains Kenya, wholesale curtains Nairobi, free curtain measurement Eastleigh'
    });
});

app.get('/gallery', (req, res) => {
    renderPage(res, 'gallery', {
        title: 'Curtain Gallery Nairobi — Our Work & Installations | Mohaa Finest Curtains Eastleigh',
        description: 'See curtain installations by Nairobi\'s trusted experts. Homes, offices & hotels. Custom designs and quality work from Mohaa Finest Curtains, Eastleigh.',
        keywords: 'curtain gallery Nairobi, curtain installations Nairobi, curtain portfolio Eastleigh, luxury curtains Nairobi, curtain showroom Eastleigh, curtain designs Kenya'
    });
});

app.get('/how-it-works', (req, res) => {
    renderPage(res, 'how-it-works', {
        title: 'How It Works — Free Measurement & Curtain Installation Nairobi | Mohaa Finest Curtains',
        description: 'How we deliver curtains in Nairobi: contact us, free site visit & measurement, choose designs, professional installation. Trusted process from Eastleigh to all Nairobi.',
        keywords: 'how curtain service works Nairobi, free curtain measurement Eastleigh, curtain installation process Nairobi, curtain order process Kenya'
    });
});

app.get('/about', (req, res) => {
    renderPage(res, 'about', {
        title: 'About Mohaa Finest Curtains — Eastleigh & Nairobi\'s Curtain Dealer | Quality Curtains',
        description: 'Mohaa Finest Curtains is the curtain dealer in Eastleigh, Nairobi, known for quality curtains, free measurement and professional installation. Think Curtains. Think Mohaa.',
        keywords: 'about Mohaa curtains, curtain dealer Eastleigh, curtain dealer Nairobi, quality curtains Nairobi, Mohaa Finest Curtains Kenya'
    });
});

app.get('/blog', (req, res) => {
    renderPage(res, 'blog', {
        title: 'Curtain Tips & Ideas Nairobi — Expert Advice | Mohaa Finest Curtains',
        description: 'Curtain tips, ideas and expert advice from Nairobi\'s trusted curtain experts. Styles, care and design ideas for your home or business in Kenya.',
        keywords: 'curtain tips Nairobi, curtain ideas Kenya, curtain styles Eastleigh, curtain care, curtain expert advice Nairobi, Mohaa curtain blog'
    });
});

app.get('/contact', (req, res) => {
    renderPage(res, 'contact', {
        title: 'Curtain Installation Nairobi | Free Measurement',
        description: 'Book professional curtain installation in Nairobi. Free on-site measurement, expert fitting & fast turnaround. Visit Moyale Mall or WhatsApp Mohaa Finest Curtains.',
        keywords: 'curtain installation Nairobi, free curtain measurement, curtain fitting Nairobi, book curtain measurement Eastleigh, Mohaa Finest Curtains contact'
    });
});

app.get('/collections', (req, res) => {
    renderPage(res, 'collections', {
        title: 'Curtain Collections & Designs in Nairobi | Mohaa Finest',
        description: 'Browse 44 curtain designs at Mohaa Finest Curtains, Eastleigh: Turkish, velvet, jacquard, linen, sheer and more. Free measurement & installation across Nairobi.',
        keywords: 'sheer curtains Nairobi, blackout drapes Eastleigh, curtain collections Nairobi, custom curtains Kenya, Mohaa Finest Curtains'
    });
});

app.get('/collections/:slug', (req, res, next) => {
    const product = products.find(p => p.slug === req.params.slug);
    if (!product) return next();
    const i = products.indexOf(product);
    const sameGroup = [...products.slice(i + 1), ...products.slice(0, i)].filter(p => p.group === product.group);
    const graph = [breadcrumbs([['Home', ''], ['Collections', '/collections'], [product.name, product.path]])];
    // Google only accepts Product markup that carries an offer, so it waits for a price.
    if (product.price) {
        graph.push({
            '@type': 'Product',
            name: product.name,
            sku: product.id,
            description: product.description,
            image: product.image,
            brand: { '@type': 'Brand', name: 'Mohaa Finest Curtains' },
            offers: {
                '@type': 'Offer',
                url: product.url,
                price: product.price,
                priceCurrency: 'KES',
                availability: 'https://schema.org/InStock',
                itemCondition: 'https://schema.org/NewCondition'
            }
        });
    }
    renderPage(res, 'product', {
        title: `${product.name} Nairobi | Mohaa Finest Curtains`,
        description: `${product.description} Made to measure in Eastleigh, Nairobi.`,
        currentPage: 'collections',
        canonicalPath: LANDING_PAGES[product.slug] || product.path,
        ogImage: product.image,
        product,
        groupText: GROUP_TEXT[product.group],
        related: sameGroup.slice(0, 5),
        structuredData: { '@context': 'https://schema.org', '@graph': graph }
    });
});

app.get('/blog/:slug', (req, res, next) => {
    const post = posts.find(p => p.slug === req.params.slug);
    if (!post) return next();
    renderPage(res, 'blog-post', {
        title: post.title,
        description: post.description,
        currentPage: 'blog',
        canonicalPath: `/blog/${post.slug}`,
        ogType: 'article',
        ogImage: `${BASE_URL}${post.image}`,
        post,
        morePosts: posts.filter(p => p !== post).slice(0, 4),
        structuredData: {
            '@context': 'https://schema.org',
            '@graph': [
                breadcrumbs([['Home', ''], ['Curtain Tips', '/blog'], [post.title, `/blog/${post.slug}`]]),
                {
                    '@type': 'BlogPosting',
                    headline: post.title,
                    description: post.description,
                    image: `${BASE_URL}${post.image}`,
                    datePublished: post.date,
                    mainEntityOfPage: `${BASE_URL}/blog/${post.slug}`,
                    author: { '@id': `${BASE_URL}/#organization` },
                    publisher: { '@id': `${BASE_URL}/#organization` }
                }
            ]
        }
    });
});

app.get('/blackout-curtains', (req, res) => {
    renderPage(res, 'blackout-curtains', {
        currentPage: 'blackout-curtains',
        title: 'Blackout Curtains Nairobi | Custom Light-Blocking Drapes',
        description: 'Custom blackout curtains for bedrooms & home theaters in Nairobi. Velvet weights, overlapping tracks & professional installation from Eastleigh\'s curtain experts.',
        keywords: 'blackout curtains Nairobi, custom blackout curtains Kenya, bedroom curtains Nairobi, home theater curtains, velvet blackout drapes Eastleigh'
    });
});

app.get('/sheer-curtains', (req, res) => {
    renderPage(res, 'sheer-curtains', {
        currentPage: 'sheer-curtains',
        title: 'Sheer Curtains Nairobi | Light Filtering Drapes Eastleigh',
        description: 'Elegant sheer curtains for living rooms & bedrooms in Nairobi. Linen blends, daytime privacy & light-filtering drapes with free measurement at Moyale Mall.',
        keywords: 'sheer curtains Nairobi, light filtering curtains Kenya, linen sheer drapes Eastleigh, living room curtains Nairobi, voile curtains Kenya'
    });
});

app.get('/office-blinds', (req, res) => {
    renderPage(res, 'office-blinds', {
        currentPage: 'office-blinds',
        title: 'Office Blinds Nairobi | Commercial Roller & Vertical Blinds',
        description: 'Professional office blinds for Nairobi businesses. Vertical & roller blinds, corporate styling & expert commercial installation. Free site visit & bulk pricing.',
        keywords: 'office blinds Nairobi, commercial blinds Kenya, roller blinds Nairobi, vertical blinds Eastleigh, corporate window treatments Kenya'
    });
});

app.get('/faq', (req, res) => {
    renderPage(res, 'faq', {
        title: 'FAQ — Curtains Nairobi, Eastleigh | Quality Curtains & Installation | Mohaa Finest Curtains',
        description: 'Frequently asked questions about quality curtains, measurement, installation and pricing. Mohaa Finest Curtains — the curtain dealer in Eastleigh, Nairobi.',
        keywords: 'curtains Nairobi FAQ, curtain shop Eastleigh, quality curtains Kenya, curtain installation Nairobi, Mohaa Finest Curtains'
    });
});

// API endpoint for contact form (future feature)
app.post('/api/contact', (req, res) => {
    const { name, phone, message, service } = req.body;

    // For now, just log the contact (in production, you'd save to database or send email)
    console.log('New contact inquiry:', {
        name,
        phone,
        message,
        service,
        timestamp: new Date()
    });

    // Redirect to WhatsApp with pre-filled message
    const whatsappMessage = `Hi Mohaa Finest Curtains, I need help with ${service}. Name: ${name}, Phone: ${phone}, Message: ${message}`;
    const whatsappUrl = `https://wa.me/${siteData.phoneIntl}?text=${encodeURIComponent(whatsappMessage)}`;

    res.json({
        success: true,
        whatsappUrl: whatsappUrl,
        message: 'Redirecting to WhatsApp...'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', {
        title: 'Page Not Found - Mohaa Finest Curtains',
        currentPage: '',
        phone: siteData.phone,
        phoneIntl: siteData.phoneIntl,
        baseUrl: BASE_URL,
        canonicalUrl: BASE_URL + req.path
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('500', {
        title: 'Server Error - Mohaa Finest Curtains',
        currentPage: '',
        error: process.env.NODE_ENV === 'development' ? err : {},
        phone: siteData.phone,
        phoneIntl: siteData.phoneIntl,
        baseUrl: BASE_URL,
        canonicalUrl: BASE_URL
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Mohaa Finest Curtains website running on http://localhost:${PORT}`);
    console.log(`📱 Mobile-first design with conversion focus`);
    console.log(`💬 WhatsApp integration ready`);
});

module.exports = app;
