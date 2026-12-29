// Sends site events to the Meta Pixel and Google tag (both optional; see data/site.js).
//   Product page view        -> Meta ViewContent, Google view_item
//   WhatsApp or phone click  -> Meta Contact, Google generate_lead + Ads conversion
// Product IDs match the <g:id> values in /feeds/meta-catalog.xml.
(function () {
    const adsConversion = document.currentScript && document.currentScript.dataset.adsConversion;
    const meta = function () { if (window.fbq) window.fbq.apply(null, arguments); };
    const google = function () { if (window.gtag) window.gtag.apply(null, arguments); };

    // A product is any element carrying data-product-id: the product page's <main> or a card.
    function details(el) {
        if (!el) return { meta: {}, google: {} };
        const id = el.dataset.productId;
        const name = el.dataset.productName;
        const price = Number(el.dataset.productPrice) || 0;
        const money = price ? { value: price, currency: 'KES' } : {};
        return {
            meta: Object.assign({ content_ids: [id], content_type: 'product', content_name: name }, money),
            google: Object.assign({ items: [Object.assign({ item_id: id, item_name: name }, price ? { price: price } : {})] }, money)
        };
    }

    const page = document.querySelector('main[data-product-id]');
    if (page) {
        const d = details(page);
        meta('track', 'ViewContent', d.meta);
        google('event', 'view_item', d.google);
    }

    document.addEventListener('click', function (e) {
        const link = e.target.closest('a[href*="wa.me/"], a[href^="tel:"]');
        if (!link) return;
        const method = link.protocol === 'tel:' ? 'phone' : 'whatsapp';
        const d = details(link.closest('[data-product-id]'));
        meta('track', 'Contact', Object.assign({ contact_method: method }, d.meta));
        google('event', 'generate_lead', Object.assign({ method: method }, d.google));
        if (adsConversion) google('event', 'conversion', { send_to: adsConversion });
    });
})();
