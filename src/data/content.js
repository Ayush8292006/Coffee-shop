/**
 * Centralized content & brand constants for Coffeeshop Company® India.
 *
 * NOTE ON COUNTRY COUNT CONSISTENCY:
 * The legacy site mentioned both "9 countries" and "11 countries".
 * Update COUNTRIES_COUNT here in one place once confirmed by the client.
 */

export const BRAND_STATS_CONFIG = {
  CONTINENTS_COUNT: 2,
  COUNTRIES_COUNT: 11, // Single source of truth (replaces conflicting 9 / 11 on legacy site)
  SHOPS_COUNT: 100,
  EMPLOYEES_COUNT: 1250,
};

export const SITE_INFO = {
  brandName: 'Coffeeshop Company®',
  region: 'India',
  tagline: 'Your daily ME moment.',
  heritageLabel: 'EST. VIENNA · SINCE TWO DECADES',
  address:
    '11th Floor, Pinnacle Tower, Suraj Kund Rd, Behind The Atrium, Block C, Lal Kuan, Faridabad, Haryana 121009',
  shortAddress: '11th Floor, Pinnacle Tower, Suraj Kund Rd, Faridabad, Haryana 121009',
  phoneDisplay: '+91 70114 06140',
  phoneHref: 'tel:+917011406140',
  email: 'feedback@franchiseindia.in',
  emailHref: 'mailto:feedback@franchiseindia.in',
  hours: 'Mon – Sat, 9:30 AM – 6:30 PM',
  legalLine: 'Legal Name: RAJU KAPOOR | Trade Name: NEELKANTH FNB',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Pinnacle+Business+Tower+Suraj+Kund+Road+Faridabad+Haryana+121009&output=embed',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Stories', to: '/stories' },
  { label: 'Franchise', to: '/franchise' },
  { label: 'Contact', to: '/contact' },
];

export const HERO_CONTENT = {
  label: SITE_INFO.heritageLabel,
  headlineLines: [
    { text: 'Coffee crafted', italicWord: null },
    { text: 'with creativity', italicWord: 'creativity' },
    { text: '& precision.', italicWord: null },
  ],
  subtext:
    'Handcrafted recipes developed in-house, made with organic, natural ingredients sourced from the local region.',
  primaryCta: { label: 'Explore the Menu', to: '/menu' },
  secondaryCta: { label: 'Franchise Opportunity', to: '/franchise' },
  primaryImage: {
    src: '/images/hero-carousel3.jpg',
    alt: 'Coffeeshop Company barista preparing signature Viennese coffee',
  },
  secondaryImage: {
    src: '/images/unsplash-espresso.webp',
    alt: 'Fresh espresso extraction with velvety golden crema',
  },
  marqueeItems: [
    'Self-roasted coffee',
    'Viennese delicacies',
    'Organic lemonades',
    'Natural teas',
    'Home in Vienna',
    'Your daily ME moment',
  ],
};

export const ABOUT_STATEMENT_CONTENT = {
  label: '01 — Our Idea',
  statement:
    'Amidst the hustle and bustle of city life, a visit to our Coffeeshop offers relaxation and inspiration at the same time — a setting where you become the main character.',
  highlightWord: 'you',
  caption:
    'Two decades of Viennese coffeehouse warmth, poured slowly into every neighborhood we enter.',
  image: {
    src: '/images/coffeeshop-company-about-1-1536x960.jpg',
    alt: 'Warm interior ambiance of a Coffeeshop Company coffeehouse',
  },
};

export const WHY_US_PANELS = [
  {
    number: '01',
    tag: 'Philosophy',
    title: 'Our Ideas',
    description:
      'We offer every guest a unique ME-moment in the midst of the hustle and bustle of city life — an unhurried table, an honest cup, and space to breathe.',
    image: '/images/our-idea.jpg',
    alt: 'Guests enjoying their daily ME moment over freshly brewed coffee',
    link: { label: 'Read our philosophy', to: '/about' },
  },
  {
    number: '02',
    tag: 'Heritage',
    title: 'Home in Vienna',
    description: `Represented worldwide with approximately ${BRAND_STATS_CONFIG.SHOPS_COUNT} shops across ${BRAND_STATS_CONFIG.COUNTRIES_COUNT} countries, carrying the spirit of Vienna's coffeehouses wherever we pour.`,
    image: '/images/unsplash-vienna-cafe.webp',
    alt: 'Classic Viennese coffeehouse interior with warm wood and light',
    link: { label: 'Explore Vienna roots', to: '/about#vienna' },
  },
  {
    number: '03',
    tag: 'Partnership',
    title: 'A Franchise Partner',
    description:
      'The only brand where every franchise partner receives products, services, knowledge and technologies "under one roof" — backed by decades of hospitality leadership.',
    image: '/images/franchise-partner.jpg',
    alt: 'Coffeeshop Company franchise partner store and counter',
    link: { label: 'Franchise model', to: '/franchise' },
  },
];

export const PRODUCTS_SHOWCASE = {
  label: '03 — Craft & Menu',
  heading: 'What we pour',
  headingItalic: '& bake',
  subcopy:
    'From single-cup highland Arabica extractions to warm oven-baked Viennese pastries — every recipe is conceived in-house.',
  tiles: [
    {
      title: 'Hot & Cold Drinks',
      subtitle: 'Poured to order',
      image: '/images/shakes.jpg',
      alt: 'Handcrafted specialty coffees, shakes, and cold beverages',
      items: ['Signature coffee creations', 'Natural loose-leaf teas', 'Refreshing organic lemonades'],
      to: '/menu?category=hot-coffee',
    },
    {
      title: 'Sweets & Snacks',
      subtitle: 'Baked & curated',
      image: '/images/snacks.jpg',
      alt: 'Fresh Viennese delicacies, muffins, and savory snacks',
      items: ['Traditional Viennese delicacies', 'Artisan muffins & cakes', 'International food trends'],
      to: '/menu?category=sweets-snacks',
    },
  ],
};

export const WORLDWIDE_NETWORK = {
  label: '04 — Our Worldwide Network',
  heading: 'Rooted in Vienna, poured across borders.',
  stats: [
    { value: BRAND_STATS_CONFIG.CONTINENTS_COUNT, suffix: '', label: 'Continents' },
    { value: BRAND_STATS_CONFIG.COUNTRIES_COUNT, suffix: '', label: 'Countries' },
    { value: BRAND_STATS_CONFIG.SHOPS_COUNT, suffix: '+', label: 'Shops' },
    { value: BRAND_STATS_CONFIG.EMPLOYEES_COUNT, suffix: '+', label: 'Employees' },
  ],
  copy:
    'As a globally recognized franchise, our passion for quality spans the entire value chain — from ethically sourcing beans at farm level to the perfect brew in every cup. Cutting-edge brewing technology works hand in hand with professionally trained baristas so every guest experiences the same unhurried standard.',
  image: {
    src: '/images/coffeeshop-company-woman-plants.jpg',
    alt: 'Guest relaxing inside a greenery-filled Coffeeshop Company lounge',
  },
};

export const STORIES = [
  {
    slug: 'journey-of-flavor-dark-choco-late',
    issue: 'No. 01 · Origin & Craft',
    date: 'Recipe Journal',
    readTime: '4 min read',
    title: 'The Journey of Flavor: The Creation of our Dark Choco Late',
    excerpt:
      'Aiden, a world-travelling barista, discovered the origins of cacao in the forests of the Dominican Republic — inspiring one of our most beloved signatures.',
    image: '/images/unsplash-cacao.webp',
    alt: 'Fresh cacao pods and roasted cacao nibs from origin farms',
    secondaryImage: '/images/unsplash-latte-art.webp',
    pullQuote:
      'True richness is never hurried — it begins in shaded Dominican soil and finishes in the stillness of a porcelain cup.',
    body: [
      'Long before Dark Choco Late ever appeared on our chalkboard, it began as a field notebook carried across continents. Aiden, a world-travelling barista driven by curiosity for raw ingredients, journeyed deep into the lush forests of the Dominican Republic to trace cacao back to its earliest roots.',
      'Beneath the canopy, farmers opened ripe pods by hand, showing him how fermentation and gentle sun-drying awaken notes of roasted hazelnut, dried cherry, and warm spice. Rather than masking cacao under heavy syrups, Aiden wondered what would happen if pure dark chocolate met the velvety body of freshly pulled highland Arabica espresso.',
      'Back at our development bar, dozens of ratios were tested side by side — adjusting grind fineness, milk micro-foam temperature, and cacao melt so neither coffee nor chocolate ever overpowered the other. Each sip needed to open with silky dark cocoa and finish with the unmistakable clarity of our self-roasted espresso.',
      'Today, the Dark Choco Late stands as an invitation to slow down: a marriage of origin storytelling, disciplined roasting, and barista craft poured fresh to order.',
    ],
  },
  {
    slug: 'embracing-the-me-moment',
    issue: 'No. 02 · Philosophy',
    date: 'Coffeehouse Culture',
    readTime: '3 min read',
    title: "Embracing the 'ME moment'",
    excerpt:
      'Self-roasted coffee, regional ingredients, and a dash of love from our baristas — shared with the world for two decades.',
    image: '/images/story-1.jpg',
    alt: 'Quiet moment with coffee in a warm Viennese coffeeshop setting',
    secondaryImage: '/images/unsplash-beans.webp',
    pullQuote:
      'In a city that rarely pauses, twenty quiet minutes over a warm cup can turn an ordinary afternoon into yours again.',
    body: [
      'For two decades, Coffeeshop Company® has been built around a simple conviction: great coffee is not merely a caffeine transaction, it is a pause you gift yourself. We call it your daily ME moment.',
      'That feeling starts far before a guest sits down. It lives in our self-roasted coffee, in the careful choice of natural regional ingredients, and in the unhurried care of baristas who know how to read both an espresso extraction and a guest’s afternoon.',
      'Whether you arrive with an open book, a sketchbook, or simply the need to step away from constant notifications, the room is composed to hold your pace — warm timber, gentle light, the soft hiss of steamed milk, and no rush to clear your table.',
      'Across continents and cities, rhythms change, yet the longing for a welcoming third place stays universal. Sharing that daily ME moment with guests around the world remains the heart of everything we pour.',
    ],
  },
  {
    slug: 'a-guest-surprised-us-with-a-story',
    issue: 'No. 03 · Guest Chronicle',
    date: 'March 2023 · Parndorf',
    readTime: '3 min read',
    title: 'A guest surprised us with a story',
    excerpt:
      'March 2023, Paola at our Parndorf store, a Blueberry Burst Muffin, a Cappuccino, and a Labrador named by its owner Dominic.',
    image: '/images/unsplash-cappuccino.webp',
    alt: 'Cappuccino served on a warm marble coffeehouse table',
    secondaryImage: '/images/unsplash-pastries.webp',
    pullQuote:
      'A Blueberry Burst Muffin, a freshly poured Cappuccino, and a quiet conversation — sometimes a coffeehouse becomes part of someone’s favorite memory.',
    body: [
      'In March 2023, on an unassuming afternoon at our Parndorf store, Paola welcomed a regular guest whose visit reminded our entire team why coffeehouses matter.',
      'Dominic settled into his usual corner with two house favorites: a warm Blueberry Burst Muffin and a velvety Cappuccino. Alongside him sat his loyal Labrador — already a familiar, tail-wagging friend to the team behind the bar.',
      'As Paola set the cup down, Dominic shared the small, tender story behind how he had named his Labrador, weaving together moments from his own visits, favorite rituals, and the comfort of finding a place where both he and his companion felt genuinely known.',
      'You can engineer the finest grinders and source the finest beans, yet the true soul of a coffeehouse is written by the guests who bring their lives through the door. Stories like Paola and Dominic’s stay with us long after the last sip.',
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    src: '/images/1.jpg',
    alt: 'Coffeeshop Company espresso bar and interior detail',
    caption: 'The Counter · Craft in motion',
    speed: -24,
    aspect: 'aspect-[4/5]',
  },
  {
    src: '/images/2.jpg',
    alt: 'Handcrafted Viennese beverage presentation',
    caption: 'Signature Pours · Served warm',
    speed: 32,
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/images/unsplash-latte-art.webp',
    alt: 'Barista pouring delicate rosetta latte art into porcelain cup',
    caption: 'Barista Ritual · Velvety micro-foam',
    speed: -18,
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/images/3.jpg',
    alt: 'Coffeehouse seating and ambient lighting',
    caption: 'Living Room of the City · Slow afternoons',
    speed: 26,
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/images/4.jpg',
    alt: 'Fresh pastries paired with specialty coffee',
    caption: 'Viennese Delicacies · Freshly paired',
    speed: -28,
    aspect: 'aspect-[4/5]',
  },
  {
    src: '/images/unsplash-cafe-plants.webp',
    alt: 'Sunlit café corner framed by natural indoor greenery',
    caption: 'Natural Calm · Daylight & botanicals',
    speed: 20,
    aspect: 'aspect-[4/3]',
  },
];

export const ABOUT_PAGE_CONTENT = {
  heroLabel: '01 — Heritage & Philosophy',
  heroTitle: 'Our',
  heroItalic: 'Idea',
  heroImage: '/images/story-1.jpg',
  heroAlt: 'Coffeeshop Company warm coffeehouse experience',
  ideaSection: {
    label: 'The ME-Moment Philosophy',
    heading: 'Where the city slows down to the tempo of a single cup.',
    paragraphs: [
      'In the midst of fast-moving urban routines, we believe every guest deserves an unhurried sanctuary — a daily ME moment that offers relaxation and quiet inspiration in equal measure.',
      'Behind every cup stands the discipline of experienced baristas, our own home-roasted coffee, and thoughtfully selected regional ingredients. For two decades, we have shared this ritual with guests across the world without ever losing the intimacy of a neighborhood coffeehouse.',
    ],
    image: '/images/unsplash-beans.webp',
    alt: 'Freshly roasted 100 percent highland Arabica coffee beans',
  },
  viennaSection: {
    label: '02 — Home in Vienna',
    quote:
      'In 2011, UNESCO inscribed Viennese coffee house culture into the Intangible Cultural Heritage — celebrating a space where time and space are consumed, yet only the coffee appears on the bill.',
    heading: 'Viennese elegance, carried forward.',
    paragraphs: [
      'Vienna shaped the very grammar of the modern coffeehouse: marble-topped tables, unhurried conversation, refined hospitality, and a deep respect for the craft of roasting and baking.',
      'We honor that heritage through unique beverage recipes developed in-house and traditional Viennese delicacies — preserving timeless warmth while speaking fluently to how people gather today.',
    ],
    image: '/images/our-idea.jpg',
    alt: 'Traditional Viennese elegance at Coffeeshop Company',
  },
  trendSection: {
    label: '03 — Classic Meets Contemporary',
    heading: 'Coffeehouse Classic Meets Lifestyle Trend',
    copy:
      'Our menu bridges two worlds effortlessly. Traditional coffeehouse visitors find the balance, aroma, and comfort they love in classic espresso preparations and Viennese bakes; modern urban guests discover inventive coffee creations, natural teas, refreshing organic lemonades, and local alongside international food trends.',
    highlights: [
      {
        title: 'Classic & Modern Coffee',
        detail: '100% highland Arabica roasted in-house, poured as timeless classics or seasonal signatures.',
      },
      {
        title: 'Natural Teas & Organic Lemonades',
        detail: 'Botanical infusions and crisp, fruit-forward organic lemonades crafted for warm afternoons.',
      },
      {
        title: 'Local & International Food',
        detail: 'Viennese pastries paired with contemporary bakery favorites tailored to regional tastes.',
      },
    ],
    image: '/images/unsplash-pastries.webp',
    alt: 'Artisan pastries and baked Viennese delicacies',
  },
  timeline: [
    {
      step: 'Origin',
      title: 'Vienna',
      detail: 'Born from Austria’s centuries-old coffeehouse tradition and family hospitality roots.',
    },
    {
      step: 'Craft',
      title: 'Two Decades',
      detail: 'Twenty years of refining recipes, roasting profiles, and barista education in-house.',
    },
    {
      step: 'Reach',
      title: `${BRAND_STATS_CONFIG.SHOPS_COUNT} Shops Worldwide`,
      detail: `Approximately ${BRAND_STATS_CONFIG.SHOPS_COUNT} welcoming coffeehouses across ${BRAND_STATS_CONFIG.COUNTRIES_COUNT} countries on ${BRAND_STATS_CONFIG.CONTINENTS_COUNT} continents.`,
    },
    {
      step: 'Chapter',
      title: 'India',
      detail: 'Bringing authentic Viennese coffee culture and turnkey franchise partnerships across Indian cities.',
    },
  ],
};

/**
 * MENU DATA
 * Confirmed brand signature items: Dark Choco Late, Cappuccino, Blueberry Burst Muffin.
 * Placeholder items are explicitly marked with `placeholder: true` so the client can review & confirm.
 */
export const MENU_CATEGORIES = [
  {
    id: 'hot-coffee',
    label: 'Hot Coffee',
    intro: 'Extracted from our self-roasted 100% highland Arabica beans, prepared fresh by trained baristas.',
    image: '/images/unsplash-latte-art.webp',
    items: [
      {
        name: 'Dark Choco Late',
        description: 'Our signature creation inspired by Dominican cacao origins, layered with rich highland espresso and velvety milk.',
        signature: true,
        placeholder: false,
      },
      {
        name: 'Cappuccino',
        description: 'Balanced double-note espresso crowned with silky, hand-textured micro-foam in classic Viennese proportion.',
        signature: true,
        placeholder: false,
      },
      // Placeholder items below — client to confirm final Indian store menu
      {
        name: 'Wiener Melange',
        description: 'Traditional Viennese specialty combining gentle espresso, hot milk, and a delicate cloud of milk foam.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Verlängerter',
        description: 'Classic Austrian elongated espresso with clean aromatic depth and smooth crema.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Einspänner',
        description: 'Strong dark roast espresso served in glass and crowned with chilled whipped cream.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Caffè Latte',
        description: 'Single-origin inspired espresso folded into generous steamed milk for a mellow, lingering finish.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Flat White',
        description: 'Ristretto-forward espresso paired with fine, glossy micro-foam for fuller coffee character.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Hazelnut Crème Espresso',
        description: 'Roasted Piedmont-style hazelnut notes blended seamlessly with espresso and steamed milk.',
        signature: false,
        placeholder: true,
      },
    ],
  },
  {
    id: 'cold-shakes',
    label: 'Cold & Shakes',
    intro: 'Chilled coffee creations and creamy house-blended shakes crafted for warm afternoons.',
    image: '/images/shakes.jpg',
    items: [
      // Placeholder items below — client to confirm final Indian store menu
      {
        name: 'Iced Dark Choco Late',
        description: 'Our signature Dark Choco Late served over crystal ice with chilled milk and cocoa dust.',
        signature: true,
        placeholder: true,
      },
      {
        name: 'Vienna Iced Coffee (Eiskaffee)',
        description: 'Chilled brewed coffee poured over vanilla bean ice cream and finished with light cream.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Cold Brew Tonic',
        description: 'Slow-steeped highland Arabica cold brew brightened with crisp tonic and citrus peel.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Caramel Espresso Shake',
        description: 'Velvety blended espresso shake swirled with warm amber caramel.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Belgian Chocolate Frappé',
        description: 'Rich dark cocoa blended cold with milk and espresso for a dense, silky texture.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Iced Caffè Latte',
        description: 'Freshly pulled espresso poured over cold milk and ice for clean afternoon refreshment.',
        signature: false,
        placeholder: true,
      },
    ],
  },
  {
    id: 'teas-lemonades',
    label: 'Teas & Lemonades',
    intro: 'Natural whole-leaf teas and refreshing organic lemonades built from botanical and regional ingredients.',
    image: '/images/unsplash-cafe-plants.webp',
    items: [
      // Placeholder items below — client to confirm final Indian store menu
      {
        name: 'Organic Elderflower Lemonade',
        description: 'Sparkling house lemonade infused with fragrant Austrian elderflower and fresh lime.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Organic Ginger & Mint Spritz',
        description: 'Pressed ginger warmth balanced with garden mint and crisp organic citrus.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Berry Hibiscus Organic Lemonade',
        description: 'Ruby hibiscus infusion layered with orchard berries and sparkling water.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Alpine Herbal Natural Tea',
        description: 'Caffeine-free whole-leaf blend of lemon balm, chamomile blossoms, and mountain mint.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'First-Flush Darjeeling Tea',
        description: 'Delicate floral Indian black tea steeped to order in warmed glassware.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Spiced Viennese Chai Infusion',
        description: 'Aromatic black tea gently brewed with cardamom, cinnamon bark, and velvety milk.',
        signature: false,
        placeholder: true,
      },
    ],
  },
  {
    id: 'sweets-snacks',
    label: 'Sweets & Snacks',
    intro: 'Traditional Viennese delicacies, tender muffins, and savory counter plates designed to accompany coffee.',
    image: '/images/snacks.jpg',
    items: [
      {
        name: 'Blueberry Burst Muffin',
        description: 'Warm, golden-crusted bakery muffin generous with juicy whole blueberries — a longtime guest favorite.',
        signature: true,
        placeholder: false,
      },
      // Placeholder items below — client to confirm final Indian store menu
      {
        name: 'Viennese Apfelstrudel',
        description: 'Paper-thin pastry folded around spiced orchard apples and raisins, dusted with fine sugar.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Classic Sacher-Style Chocolate Torte',
        description: 'Dense Viennese chocolate sponge layered with tart apricot glaze and glossy dark ganache.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'All-Butter Croissant',
        description: 'Flaky, slow-laminated pastry baked until deep golden and served warm.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Artisan Grilled Panini',
        description: 'Crisp rustic bread pressed with roasted vegetables, herbs, and melted aged cheese.',
        signature: false,
        placeholder: true,
      },
      {
        name: 'Dark Chocolate & Walnut Brownie',
        description: 'Fudgy single-batch cocoa brownie studded with toasted walnuts.',
        signature: false,
        placeholder: true,
      },
    ],
  },
];

export const FRANCHISE_PAGE_CONTENT = {
  heroLabel: 'Franchise Opportunity · India',
  heroTitle: 'The Coffeeshop Company® as a',
  heroItalic: 'Franchise Partner',
  heroImage: '/images/story-4.jpg',
  heroAlt: 'Coffeeshop Company franchise store architecture and bar',
  intro: {
    label: '01 — Partnership Philosophy',
    heading: 'Family-owned stewardship. Commercial discipline.',
    paragraphs: [
      'Coffeeshop Company® is a family-owned business built on decades of hands-on experience in hospitality and international franchising.',
      'We measure our growth by one clear principle: the long-term economic success of our franchise partners matters just as much to us as the satisfaction of every guest who walks through the door.',
    ],
  },
  supportItems: [
    {
      number: '01',
      icon: 'supervisor',
      title: 'Operational Market Supervisors',
      description:
        'Direct, ongoing contact with dedicated operational market supervisors who support store standards, team readiness, and daily performance.',
    },
    {
      number: '02',
      icon: 'seasonal',
      title: 'Seasonal & Trend-Responsive Promotions',
      description:
        'Curated seasonal campaigns and limited-edition beverage launches calibrated to keep your store vibrant across every quarter.',
    },
    {
      number: '03',
      icon: 'optimization',
      title: 'Continuous Product Optimization',
      description:
        'Ongoing seasonal and country-specific recipe refinement so Viennese heritage aligns naturally with Indian guest preferences.',
    },
    {
      number: '04',
      icon: 'software',
      title: 'Data Management & Reporting Software',
      description:
        'Integrated software tools for clear sales reporting, inventory visibility, and disciplined store-level decision making.',
    },
    {
      number: '05',
      icon: 'manuals',
      title: 'Real-Time Digital Manuals & Training',
      description:
        'Always-current digital operational manuals, barista training curricula, and brand guidelines accessible whenever your team needs them.',
    },
    {
      number: '06',
      icon: 'feedback',
      title: 'Fast Local Marketing & Feedback System',
      description:
        'Structured feedback and evaluation workflows enabling rapid turnaround on localized marketing materials tailored to your catchment.',
    },
  ],
  advantages: [
    {
      number: '01',
      title: 'Business Plan Creation',
      description: 'Structured, realistic business planning built on decades of international coffeehouse unit economics.',
    },
    {
      number: '02',
      title: 'Financing Options Information',
      description: 'Clear documentation and guidance around financing structures to support well-prepared partner discussions.',
    },
    {
      number: '03',
      title: 'Financial Analysis',
      description: 'Thorough portfolio, profitability, cost, and revenue modeling before capital is committed.',
    },
    {
      number: '04',
      title: 'Market & Shop Analysis',
      description: 'Location viability, footfall assessment, and spatial review to position your coffeehouse for lasting visibility.',
    },
  ],
  theophilGroup: {
    label: '04 — Everything Under One Roof',
    heading: 'Backed by Theophil Group',
    subcopy:
      'Unlike fragmented franchise systems that rely on disconnected third-party vendors, Coffeeshop Company® brings roasting, machine engineering, training, architecture, and logistics together under one roof.',
    pillars: [
      {
        stat: '25+',
        unit: 'Years Roasting',
        title: 'In-House Roastery in Neusiedl am See',
        description: 'Over 25 years roasting premium 100% highland Arabica coffee with complete batch-to-cup traceability.',
      },
      {
        stat: '55+',
        unit: 'Years Engineering',
        title: 'Coffee Machines, Technologies & Grinders',
        description: 'More than 55 years building proprietary coffee machines, brewing technologies, and precision grinders.',
      },
      {
        stat: 'AT',
        unit: 'Corporate Academy',
        title: 'Structured Training in Austria',
        description: 'Comprehensive hospitality, barista, and management training anchored at our Corporate Academy in Austria.',
      },
      {
        stat: '360°',
        unit: 'Integrated House',
        title: 'Marketing, Architecture, R&D & Logistics',
        description: 'In-house marketing, interior architecture, product development, and supply logistics moving in lockstep.',
      },
    ],
  },
  partnerProfile: {
    label: '05 — Partner Profile',
    heading: "Who we're looking for",
    subcopy:
      'We partner with operators who treat hospitality as a craft and a business in equal measure.',
    criteria: [
      'Genuine love for coffee, hospitality, and modern foodservice',
      'Culinary or hospitality education and practical operational experience',
      'Hands-on, performance-oriented leadership style inside the business',
      'Committed equity and an existing gastronomic concept or prime site vision',
      'Confident, extroverted personality ready to represent a Viennese heritage brand locally',
    ],
  },
  processSteps: [
    {
      step: '01',
      title: 'Enquire',
      duration: 'First Contact',
      description:
        'Share your city, background, property availability, and investment horizon through our franchise enquiry form.',
    },
    {
      step: '02',
      title: 'Discussion',
      duration: 'Alignment',
      description:
        'Meet our India franchise team to explore brand philosophy, territory potential, unit formats, and mutual expectations.',
    },
    {
      step: '03',
      title: 'Site & Business Plan',
      duration: 'Feasibility',
      description:
        'Jointly conduct market and shop analysis, financial modeling, store architecture planning, and formal partnership sign-off.',
    },
    {
      step: '04',
      title: 'Training & Launch',
      duration: 'Opening Day',
      description:
        'Complete academy training, equipment commissioning, barista certification, and launch marketing with operational supervisor support.',
    },
  ],
};
