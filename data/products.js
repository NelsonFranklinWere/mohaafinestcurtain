// One entry per curtain style. This list drives /collections, each product page,
// the sitemap and the Meta/Google catalog feed (/feeds/meta-catalog.csv and .xml).
//
// price: starting price in KES as a plain number (e.g. 1200). While it is null the
//        product uses defaultPrice from data/site.js. Meta strongly recommends a price on every item.
// The photo is public/images/<slug>.jpg, with small copies in public/images/compressed
// (<slug>_medium.webp and <slug>_web.webp, made by compress-images.js).
module.exports = [
    {
        slug: 'turkish-curtains',
        name: 'Turkish Curtains',
        group: 'fabric',
        description: "Premium quality Turkish fabrics with elegant patterns and superior drape. Perfect for modern and traditional interiors.",
        price: null
    },
    {
        slug: 'chinese-curtains',
        name: 'Chinese Curtains',
        group: 'fabric',
        description: "Luxurious silk-like fabrics with intricate designs. Ideal for creating a sophisticated and elegant atmosphere.",
        price: null
    },
    {
        slug: 'sheer-curtains',
        name: 'Sheer Curtains',
        group: 'fabric',
        description: "Light and airy fabrics that allow natural light while providing privacy. Perfect for bright, spacious rooms.",
        price: null
    },
    {
        slug: 'thermal-curtains',
        name: 'Thermal Curtains',
        group: 'fabric',
        description: "Energy-efficient curtains that insulate your home and reduce energy costs. Available in various colors and patterns.",
        price: null
    },
    {
        slug: 'velvet-curtains',
        name: 'Velvet Curtains',
        group: 'fabric',
        description: "Luxurious velvet fabrics for a sophisticated look. Excellent light blocking and sound dampening properties.",
        price: null
    },
    {
        slug: 'motorized-curtains',
        name: 'Motorized Curtains',
        group: 'fabric',
        description: "Smart curtains with remote control operation. Perfect for modern homes seeking convenience and automation.",
        price: null
    },
    {
        slug: 'blackout-curtains',
        name: 'Blackout Curtains',
        group: 'fabric',
        description: "Complete light blocking curtains ideal for bedrooms and media rooms. Ensures total darkness for better sleep.",
        price: null
    },
    {
        slug: 'custom-curtains',
        name: 'Custom Curtains',
        group: 'fabric',
        description: "Tailor-made curtains designed specifically for your space. Choose your own fabrics, colors, and dimensions.",
        price: null
    },
    {
        slug: 'linen-curtains',
        name: 'Linen Curtains',
        group: 'fabric',
        description: "Natural linen fabrics that add texture and elegance to any room. Breathable and naturally antimicrobial.",
        price: null
    },
    {
        slug: 'voile-curtains',
        name: 'Voile Curtains',
        group: 'fabric',
        description: "Ultra-light and translucent fabrics that create a soft, romantic atmosphere. Perfect for layered window treatments.",
        price: null
    },
    {
        slug: 'jacquard-curtains',
        name: 'Jacquard Curtains',
        group: 'fabric',
        description: "Intricate woven patterns that add depth and luxury to your windows. Available in various design motifs.",
        price: null
    },
    {
        slug: 'eyelet-curtains',
        name: 'Eyelet Curtains',
        group: 'heading',
        description: "Modern curtain heading with metal eyelets for smooth gliding. Creates contemporary pleats and fullness.",
        price: null
    },
    {
        slug: 'tab-top-curtains',
        name: 'Tab Top Curtains',
        group: 'heading',
        description: "Casual and relaxed look with fabric tabs that slide easily over curtain rods. Perfect for informal settings.",
        price: null
    },
    {
        slug: 'grommet-curtains',
        name: 'Grommet Curtains',
        group: 'heading',
        description: "Stylish metal grommets create even pleats and allow smooth movement. Modern and sleek appearance.",
        price: null
    },
    {
        slug: 'pencil-pleat-curtains',
        name: 'Pencil Pleat Curtains',
        group: 'heading',
        description: "Classic curtain heading with narrow, evenly spaced pleats. Traditional and versatile style.",
        price: null
    },
    {
        slug: 'french-pleat-curtains',
        name: 'French Pleat Curtains',
        group: 'heading',
        description: "Elegant three-finger pleats that create a sophisticated, tailored look. Perfect for formal rooms.",
        price: null
    },
    {
        slug: 'austrian-curtains',
        name: 'Austrian Curtains',
        group: 'heading',
        description: "Romantic style with deep scallops that create elegant folds. Adds a touch of vintage charm.",
        price: null
    },
    {
        slug: 'cafe-curtains',
        name: 'Cafe Curtains',
        group: 'heading',
        description: "Short curtains that cover only the bottom half of windows. Perfect for kitchens and casual spaces.",
        price: null
    },
    {
        slug: 'tier-curtains',
        name: 'Tier Curtains',
        group: 'heading',
        description: "Short curtains that hang from the middle of the window. Often used with valances for layered look.",
        price: null
    },
    {
        slug: 'swag-curtains',
        name: 'Swag Curtains',
        group: 'heading',
        description: "Dramatic arched fabric that drapes elegantly across windows. Creates a formal, theatrical appearance.",
        price: null
    },
    {
        slug: 'balloon-curtains',
        name: 'Balloon Curtains',
        group: 'heading',
        description: "Full, rounded pleats that create a soft, cloud-like effect. Adds volume and movement to windows.",
        price: null
    },
    {
        slug: 'hobbled-curtains',
        name: 'Hobbled Curtains',
        group: 'heading',
        description: "Curtains with fabric bands that create soft, bloused sections. Adds texture and dimension.",
        price: null
    },
    {
        slug: 'ripple-fold-curtains',
        name: 'Ripple Fold Curtains',
        group: 'heading',
        description: "Contemporary S-fold pleats that create smooth, waterfall-like cascades. Modern and sleek design.",
        price: null
    },
    {
        slug: 'box-pleat-curtains',
        name: 'Box Pleat Curtains',
        group: 'heading',
        description: "Clean, structured pleats that create a tailored, formal appearance. Perfect for office and dining spaces.",
        price: null
    },
    {
        slug: 'pinch-pleat-curtains',
        name: 'Pinch Pleat Curtains',
        group: 'heading',
        description: "Classic pleating style with fabric pinched at the top for elegant, uniform folds. Timeless and sophisticated.",
        price: null
    },
    {
        slug: 'goblet-pleat-curtains',
        name: 'Goblet Pleat Curtains',
        group: 'heading',
        description: "Elegant pleats that resemble wine goblets when drawn. Creates a luxurious, formal atmosphere.",
        price: null
    },
    {
        slug: 'cartridge-pleat-curtains',
        name: 'Cartridge Pleat Curtains',
        group: 'heading',
        description: "Wide, deep pleats that create a substantial, gathered look. Ideal for heavier fabrics and formal settings.",
        price: null
    },
    {
        slug: 'smocked-curtains',
        name: 'Smocked Curtains',
        group: 'heading',
        description: "Decorative gathering technique that creates textured, gathered sections. Adds dimension and elegance.",
        price: null
    },
    {
        slug: 'cottage-curtains',
        name: 'Cottage Curtains',
        group: 'style',
        description: "Charming, casual style perfect for country homes. Light fabrics with simple, relaxed gathers.",
        price: null
    },
    {
        slug: 'country-curtains',
        name: 'Country Curtains',
        group: 'style',
        description: "Rustic charm with natural fabrics and simple designs. Perfect for farmhouse and countryside aesthetics.",
        price: null
    },
    {
        slug: 'modern-curtains',
        name: 'Modern Curtains',
        group: 'style',
        description: "Clean lines and contemporary designs for minimalist interiors. Geometric patterns and solid colors.",
        price: null
    },
    {
        slug: 'traditional-curtains',
        name: 'Traditional Curtains',
        group: 'style',
        description: "Classic patterns and rich fabrics for timeless elegance. Perfect for formal living spaces.",
        price: null
    },
    {
        slug: 'contemporary-curtains',
        name: 'Contemporary Curtains',
        group: 'style',
        description: "Current trends with innovative designs and materials. Bold colors and unique patterns.",
        price: null
    },
    {
        slug: 'minimalist-curtains',
        name: 'Minimalist Curtains',
        group: 'style',
        description: "Simple, uncluttered designs with clean lines. Neutral colors and subtle patterns for modern spaces.",
        price: null
    },
    {
        slug: 'bohemian-curtains',
        name: 'Bohemian Curtains',
        group: 'style',
        description: "Free-spirited designs with eclectic patterns and textures. Perfect for artistic and eclectic interiors.",
        price: null
    },
    {
        slug: 'rustic-curtains',
        name: 'Rustic Curtains',
        group: 'style',
        description: "Natural textures and earthy colors for a warm, inviting atmosphere. Burlap, linen, and natural fibers.",
        price: null
    },
    {
        slug: 'industrial-curtains',
        name: 'Industrial Curtains',
        group: 'style',
        description: "Urban style with metal accents and durable fabrics. Perfect for loft spaces and modern industrial aesthetics.",
        price: null
    },
    {
        slug: 'scandinavian-curtains',
        name: 'Scandinavian Curtains',
        group: 'style',
        description: "Clean, simple designs with light colors and natural materials. Hygge-inspired comfort and simplicity.",
        price: null
    },
    {
        slug: 'mediterranean-curtains',
        name: 'Mediterranean Curtains',
        group: 'style',
        description: "Bright colors and breezy fabrics inspired by coastal living. Light and airy for warm climates.",
        price: null
    },
    {
        slug: 'tropical-curtains',
        name: 'Tropical Curtains',
        group: 'style',
        description: "Vibrant patterns and palm-inspired designs. Perfect for adding exotic flair to any room.",
        price: null
    },
    {
        slug: 'floral-curtains',
        name: 'Floral Curtains',
        group: 'style',
        description: "Beautiful flower patterns in various sizes and styles. From subtle prints to bold floral displays.",
        price: null
    },
    {
        slug: 'geometric-curtains',
        name: 'Geometric Curtains',
        group: 'style',
        description: "Modern geometric patterns and shapes. Perfect for contemporary spaces seeking visual interest.",
        price: null
    },
    {
        slug: 'striped-curtains',
        name: 'Striped Curtains',
        group: 'style',
        description: "Classic stripe patterns in various widths and colors. Timeless design that never goes out of style.",
        price: null
    },
    {
        slug: 'solid-color-curtains',
        name: 'Solid Color Curtains',
        group: 'style',
        description: "Clean, versatile solid colors in every shade imaginable. Perfect canvas for any decor style.",
        price: null
    }
];
