// Site-wide settings. Each tracking ID can be pasted here or set as an environment
// variable in Vercel (the variable wins). These IDs are public, not secrets.
// Nothing is loaded for an ID that is empty or malformed.
const clean = (value, pattern) => {
    const v = String(value || '').trim();
    return pattern.test(v) ? v : '';
};

module.exports = {
    phone: '0705155727',
    phoneIntl: '254705155727',

    tracking: {
        // Meta Events Manager > Data sources > dataset (pixel) ID, digits only
        metaPixelId: clean(process.env.META_PIXEL_ID || '3599650136884304', /^\d{10,20}$/),
        // Google Analytics 4 measurement ID, e.g. G-ABC123DEF4
        ga4Id: clean(process.env.GA4_ID || '', /^G-[A-Z0-9]+$/),
        // Google Ads tag ID, e.g. AW-123456789
        googleAdsId: clean(process.env.GOOGLE_ADS_ID || '', /^AW-\d+$/),
        // Google Ads conversion for WhatsApp/phone clicks, e.g. AW-123456789/AbCdEfGh
        googleAdsContactConversion: clean(process.env.GOOGLE_ADS_CONTACT_CONVERSION || '', /^AW-\d+\/[\w-]+$/)
    },

    // Meta Business Settings > Brand safety > Domains > "meta tag" code
    metaDomainVerification: clean(process.env.META_DOMAIN_VERIFICATION || '', /^[a-z0-9]+$/i),

    // Starting price in KES used for every product without its own price in data/products.js.
    // It is shown on the product page and sent in the catalog feed, so it must be real.
    defaultPrice: null,

    // Real starting price in KES sent only in the Meta catalog feeds, not shown on the website.
    // Meta may still show it to shoppers in catalog ads or a shop. A product can have its
    // own catalogPrice in data/products.js. Leave null to send no price.
    defaultCatalogPrice: null,
    priceUnit: 'per metre'
};
