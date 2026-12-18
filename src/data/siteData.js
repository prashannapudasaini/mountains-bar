export const SITE_INFO = {
  name: 'Mountain',
  fullName: 'Mountain Bar & Restaurant',
  tagline: 'Where Taste Meets elegance',
  subtitle: 'Authentic Royal Indian Gastronomy • Charcoal Tandoor • Craft Cocktail Bar',
  address: 'Mountain Bar & Restaurant, 42 Alpine View Avenue, Grand Quarter',
  contactAddress: '42 Alpine View Avenue, Grand Quarter, Suite 100',
  phone: '+1-800-852-9001',
  phoneSecondary: '+80 (400) 123 4567',
  phoneContact: '+85-123-456789',
  email: 'reservations@mountainbarrestaurant.com',
  hoursDaily: 'Daily - 8.00 am to 10.00 pm',
  hoursLunch: 'Lunch Time - 10.00 am – 3:30 pm',
  hoursDinner: 'Dinner Time - 08.00 pm – 10:30 pm',
  happyHourNote: 'During winter daily from 7:00 pm to 9:00 pm',
  youtubeUrl: 'https://www.youtube.com/watch?v=SXJqEnauNaY',
  youtubeId: 'SXJqEnauNaY',
  socials: [
    { label: 'FB', name: 'Facebook', url: 'https://facebook.com/' },
    { label: 'IG', name: 'Instagram', url: 'https://instagram.com/' },
    { label: 'YT', name: 'YouTube', url: 'https://youtube.com/' },
  ],
  footerSocials: [
    { name: 'Facebook', url: 'https://facebook.com/', icon: 'facebook' },
    { name: 'Instagram', url: 'https://instagram.com/', icon: 'instagram' },
    { name: 'TikTok', url: 'https://tiktok.com/', icon: 'tiktok' },
    { name: 'YouTube', url: 'https://youtube.com/', icon: 'youtube' },
    { name: 'X', url: 'https://x.com/', icon: 'twitter' },
  ],
};

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about-us' },
  { label: 'Menu', to: '/menu' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export const HERO_SLIDES = [
  {
    id: 1,
    titleLines: ['Where', 'Taste Meets'],
    script: 'elegance',
    image: '/assets/hero-slide-1.jpg',
  },
  {
    id: 2,
    titleLines: ['Taste the', 'Tradition'],
    script: 'elegance',
    image: '/assets/hero-slide-02.jpg',
  },
  {
    id: 3,
    titleLines: ['Savor', 'Every Bite'],
    script: 'elegance',
    image: '/assets/gallery-2-big.jpg',
  },
];

export const CATEGORY_SELECTIONS = [
  {
    id: 'appetizers',
    title: 'Appetizers',
    itemCountLabel: '5 Signature Starters',
    description:
      'Hand-folded flaky samosas, 900°F charcoal-blistered tandoori skewers, and house-stoneground chutneys crafted to awaken the palate.',
    image: '/assets/dishes/cat-starters.jpg',
    to: '/menu#starter',
    offset: false,
  },
  {
    id: 'main-dishes',
    title: 'Main Dishes',
    itemCountLabel: '7 Royal Mains',
    description:
      'Velvety overnight-simmered copper handi curries, Kashmiri saffron braises, and sealed Hyderabadi dum biryani paired with blistered naan.',
    image: '/assets/dishes/cat-mains.jpg',
    to: '/menu#main-dishes',
    offset: true,
  },
  {
    id: 'desserts',
    title: 'Desserts',
    itemCountLabel: '4 Artisanal Sweets',
    description:
      'Saffron-steeped rasmalai, warm cardamom gulab jamun, slow-reduced pistachio kulfi, and seasonal heirloom carrot halwa.',
    image: '/assets/dishes/cat-desserts.jpg',
    to: '/menu#desserts',
    offset: false,
  },
];

export const MENU_CATEGORIES = [
  {
    id: 'starter',
    label: 'Starter',
    featureImage: '/assets/dishes/cat-starters.jpg',
    categoryNote:
      'Crisp street-inspired parcels and sizzling clay-oven kebabs glazed with Kashmiri spices, served alongside mint-cilantro and aged tamarind chutneys.',
  },
  {
    id: 'main-dishes',
    label: 'Main Dishes',
    featureImage: '/assets/dishes/cat-mains.jpg',
    categoryNote:
      'Slow-simmered gravies, overnight black lentils, and aromatic saffron biryanis prepared in hammered copper handis with freshly roasted whole spices.',
  },
  {
    id: 'desserts',
    label: 'Desserts',
    featureImage: '/assets/dishes/cat-desserts.jpg',
    categoryNote:
      'Traditional royal Indian mithai crafted daily with reduced farm milk, Damascus rosewater, green cardamom, and Kashmiri saffron.',
  },
  {
    id: 'drinks',
    label: 'Drinks',
    featureImage: '/assets/dishes/saffron-cardamom-old-fashioned.jpg',
    categoryNote:
      'Chilled mango lassis, single-estate spiced chai, and botanical craft cocktails infused with tamarind, saffron, and charred citrus.',
  },
];

export const PRODUCTS = [
  // Starters (5)
  {
    id: 'punjabi-samosa',
    slug: 'punjabi-samosa',
    title: 'Punjabi Samosa',
    category: 'starter',
    categoryLabel: 'Starter',
    origin: 'Amritsar Street Heritage',
    spiceLevel: 'Mild',
    dietary: ['Vegetarian', 'Chef Favorite'],
    pairing: 'Pair with Royal Masala Chai or Smoked Tamarind Margarita',
    price: 9.5,
    originalPrice: 12.0,
    isNew: false,
    rating: 4.9,
    description:
      'Flaky golden carom-infused pastry triangles stuffed with spiced Yukon potatoes, sweet green peas, toasted coriander seeds, and roasted cumin. Served crisp with house mint-cilantro and sweet tamarind chutneys.',
    longDescription: [
      'Hand-rolled every morning with stoneground flour and toasted ajwain (carom) seeds, our Punjabi Samosas achieve an unmistakably crisp, blistered shell that shatters delicately on the first bite.',
      'Inside lies a fragrant filling of diced Yukon Gold potatoes, sweet garden peas, crushed pomegranate seeds, and warm garam masala, balanced by cool emerald mint-cilantro chutney and glossy aged tamarind glaze.',
    ],
    image: '/assets/dishes/punjabi-samosa.jpg',
  },
  {
    id: 'paneer-tikka',
    slug: 'paneer-tikka',
    title: 'Paneer Tikka',
    category: 'starter',
    categoryLabel: 'Starter',
    origin: 'Punjabi Clay Tandoor',
    spiceLevel: 'Medium',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pairing: 'Pair with Alphonso Mango Lassi or Crisp Sauvignon Blanc',
    price: 14.5,
    originalPrice: 17.5,
    isNew: true,
    rating: 4.9,
    description:
      'Thick artisanal cottage cheese slabs marinated in strained hung yogurt, Kashmiri red chili, ginger, and roasted besan, skewered with sweet bell peppers and red onion over glowing charcoal.',
    longDescription: [
      'We press fresh house-made paneer into firm pillows before bathing them overnight in a velvety marinade of strained curd, smoked mustard oil, Kashmiri paprika, and crushed fenugreek leaves.',
      'Threaded onto iron skewers alongside crisp bell peppers and shallots, they are flash-charred inside our 900°F clay tandoor until smoky at the edges and cloud-soft at the center, finished with a squeeze of charred lime and chaat masala.',
    ],
    image: '/assets/dishes/paneer-tikka.jpg',
  },
  {
    id: 'tandoori-chicken',
    slug: 'tandoori-chicken',
    title: 'Tandoori Chicken',
    category: 'starter',
    categoryLabel: 'Starter',
    origin: 'Old Delhi Frontier Kitchen',
    spiceLevel: 'Medium',
    dietary: ['Gluten-Free', 'Chef Signature'],
    pairing: 'Pair with Smoked Tamarind Margarita or Chilled Pilsner',
    price: 16.5,
    originalPrice: 19.5,
    isNew: false,
    rating: 5.0,
    description:
      'Free-range chicken cuts marinated 24 hours in spiced yogurt, freshly grated ginger-garlic, and smoky Kashmiri paprika, roasted over live white-oak charcoal in our clay tandoor and brushed with herb butter.',
    longDescription: [
      'Our signature Tandoori Chicken honors the classic Frontier technique: scored bone-in cuts undergo a double marinade—first with lemon juice, black salt, and ginger-garlic paste, then with thick hung yogurt and vibrant Kashmiri chili.',
      'Suspended over glowing embers in our clay oven, the exterior caramelizes into a smoky, spiced lacquer while sealing in natural juices, served sizzling with pickled red onion rings and mint chutney.',
    ],
    image: '/assets/dishes/tandoori-chicken.jpg',
  },
  {
    id: 'crispy-onion-bhaji',
    slug: 'crispy-onion-bhaji',
    title: 'Crispy Onion Bhaji',
    category: 'starter',
    categoryLabel: 'Starter',
    origin: 'Mumbai Monsoon Classic',
    spiceLevel: 'Mild',
    dietary: ['Vegetarian', 'Gluten-Free', 'Vegan Option'],
    pairing: 'Pair with Royal Masala Chai or Crisp Riesling',
    price: 10.5,
    originalPrice: 13.0,
    isNew: false,
    rating: 4.8,
    description:
      'Lace-edged caramelized red onion fritters tossed in spiced chickpea flour with crushed coriander seeds, turmeric, and fresh curry leaves, fried crisp and paired with cool mint-yogurt crema.',
    longDescription: [
      'Thinly shaved sweet red onions are massaged with sea salt, toasted cumin, turmeric, and fragrant curry leaves before being lightly bound in stoneground besan (chickpea flour).',
      'Fried in small batches to achieve delicate, crunchy golden nests without heaviness, each stack arrives piping hot alongside cooling mint-yogurt dip and sweet date-tamarind chutney.',
    ],
    image: '/assets/dishes/crispy-onion-bhaji.jpg',
  },
  {
    id: 'chicken-seekh-kebab',
    slug: 'chicken-seekh-kebab',
    title: 'Chicken Seekh Kebab',
    category: 'starter',
    categoryLabel: 'Starter',
    origin: 'Lucknowi Nawabi Grill',
    spiceLevel: 'Medium',
    dietary: ['Gluten-Free', 'High Protein'],
    pairing: 'Pair with Saffron Cardamom Old Fashioned',
    price: 15.5,
    originalPrice: 18.5,
    isNew: true,
    rating: 4.9,
    description:
      'Hand-minced spiced chicken skewers folded with garden mint, green chili, roasted cumin, and caramelized shallots, flame-grilled in the tandoor and glazed tableside with warm saffron butter.',
    longDescription: [
      'Following royal Lucknowi tradition, fresh chicken is hand-minced with crisp bell pepper, coriander stems, green chili, and aromatic mace-cardamom spice blend for an airy, succulent texture.',
      'Molded onto steel skewers and blistered over live coals, the kebabs are brushed with melted saffron-infused ghee right before plating with pickled shallots and emerald mint chutney.',
    ],
    image: '/assets/dishes/chicken-seekh-kebab.jpg',
  },

  // Main Dishes (7)
  {
    id: 'butter-chicken',
    slug: 'butter-chicken',
    title: 'Butter Chicken',
    category: 'main-dishes',
    categoryLabel: 'Main Dishes',
    origin: 'Old Delhi Heritage',
    spiceLevel: 'Mild',
    dietary: ['Gluten-Free', 'Chef Signature'],
    pairing: 'Pair with Blistered Garlic Naan & Pinot Noir',
    price: 22.5,
    originalPrice: 26.5,
    isNew: true,
    rating: 5.0,
    description:
      'Iconic Murgh Makhani: tandoor-charred chicken simmered gently in a velvety heirloom tomato reduction enriched with cultured white butter, wildflower honey, and crushed roasted kasuri methi.',
    longDescription: [
      'Created in the spirit of Old Delhi’s 1950s culinary landmarks, our Butter Chicken begins by roasting marinated chicken tikka over charcoal so delicate smoke perfumes the entire dish.',
      'The smoky morsels are then folded into a twice-strained sauce of vine-ripened tomatoes, green cardamom, cultured butter, and sweet cream—finished with hand-rubbed dried fenugreek leaves for an unforgettable silky finish.',
    ],
    image: '/assets/dishes/butter-chicken.jpg',
  },
  {
    id: 'chicken-tikka-masala',
    slug: 'chicken-tikka-masala',
    title: 'Chicken Tikka Masala',
    category: 'main-dishes',
    categoryLabel: 'Main Dishes',
    origin: 'Tandoor Masala Classic',
    spiceLevel: 'Medium',
    dietary: ['Gluten-Free'],
    pairing: 'Pair with Garlic Butter Naan & Syrah',
    price: 23.0,
    originalPrice: 27.0,
    isNew: false,
    rating: 4.9,
    description:
      'Char-grilled tandoori chicken tikka simmered in a bold, smoky tomato-onion masala spiced with roasted cumin, coriander, ginger juliennes, and a touch of rich cream.',
    longDescription: [
      'Heartier and deeper in roasted onion-garlic warmth than Murgh Makhani, our Chicken Tikka Masala balances bright tomato acidity with caramelized shallots and freshly ground garam masala.',
      'Served steaming in a matte ceramic handi with fresh cilantro leaves and julienned ginger, it is built for scooping with warm tandoori naan or steamed basmati rice.',
    ],
    image: '/assets/dishes/chicken-tikka-masala.jpg',
  },
  {
    id: 'hyderabadi-dum-biryani',
    slug: 'hyderabadi-dum-biryani',
    title: 'Hyderabadi Dum Biryani',
    category: 'main-dishes',
    categoryLabel: 'Main Dishes',
    origin: 'Hyderabadi Royal Kitchen',
    spiceLevel: 'Medium',
    dietary: ['Contains Nuts', 'Chef Signature'],
    pairing: 'Pair with Cucumber Mint Raita & Mango Lassi',
    price: 24.5,
    originalPrice: 29.0,
    isNew: true,
    rating: 5.0,
    description:
      'Two-year aged basmati rice layered with saffron milk, crispy fried birista shallots, fresh mint, roasted cashews, and marinated spiced meat slow-steamed in a sealed brass handi with cool raita.',
    longDescription: [
      'Prepared in authentic kacchi-dum style, fragrant aged basmati grains are par-boiled with bay leaf, star anise, and black cardamom before being layered over spiced meat, caramelized onions, and fresh herbs.',
      'Sealed tight so aromatic steam circulates gently within the pot, every spoonful reveals saffron-gilded rice, tender spiced cuts, toasted cashews, and rosewater mist—accompanied by cooling cucumber-mint raita.',
    ],
    image: '/assets/dishes/hyderabadi-dum-biryani.jpg',
  },
  {
    id: 'palak-paneer',
    slug: 'palak-paneer',
    title: 'Palak Paneer',
    category: 'main-dishes',
    categoryLabel: 'Main Dishes',
    origin: 'North Indian Farmhouse',
    spiceLevel: 'Mild',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pairing: 'Pair with Tandoori Roti or Crisp Pinot Grigio',
    price: 18.5,
    originalPrice: 22.0,
    isNew: false,
    rating: 4.9,
    description:
      'Vibrant emerald purée of blanched baby spinach and mustard greens tempered with golden garlic, whole cumin, and ginger, cradling pan-seared cottage cheese cubes and a cream swirl.',
    longDescription: [
      'To preserve its vivid emerald hue and fresh garden sweetness, organic baby spinach is flash-blanched and shocked in ice water before being puréed with green chilies and toasted cumin.',
      'Finished with a sizzling tadka of sliced garlic and Kashmiri red chili over golden-seared paneer cubes, this comforting classic offers clean, earthy depth without heaviness.',
    ],
    image: '/assets/dishes/palak-paneer.jpg',
  },
  {
    id: 'dal-makhani',
    slug: 'dal-makhani',
    title: 'Dal Makhani',
    category: 'main-dishes',
    categoryLabel: 'Main Dishes',
    origin: 'Punjabi Hearth Classic',
    spiceLevel: 'Mild',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pairing: 'Pair with Garlic Naan & Saffron Basmati Rice',
    price: 17.5,
    originalPrice: 21.0,
    isNew: false,
    rating: 4.9,
    description:
      'Whole black urad lentils slow-simmered for 18 hours over glowing charcoal embers with vine tomatoes, ginger, cultured white butter, and roasted fenugreek for extraordinary velvet depth.',
    longDescription: [
      'True Dal Makhani cannot be rushed. Our black urad lentils are soaked overnight, rubbed clean, and simmered gently for eighteen hours until naturally creamy without artificial thickeners.',
      'Enriched with heirloom tomato purée, fresh ginger, cultured butter, and a finishing swirl of sweet cream, every spoonful delivers smoky warmth and comforting luxury.',
    ],
    image: '/assets/dishes/dal-makhani.jpg',
  },
  {
    id: 'kashmiri-lamb-rogan-josh',
    slug: 'kashmiri-lamb-rogan-josh',
    title: 'Lamb Rogan Josh',
    category: 'main-dishes',
    categoryLabel: 'Main Dishes',
    origin: 'Kashmiri Wazwan Royal Feast',
    spiceLevel: 'Medium-Hot',
    dietary: ['Gluten-Free', 'Chef Signature'],
    pairing: 'Pair with Saffron Cardamom Old Fashioned or Malbec',
    price: 26.5,
    originalPrice: 31.0,
    isNew: false,
    rating: 5.0,
    description:
      'Tender slow-braised lamb shoulder in an aromatic crimson Kashmiri gravy infused with black cardamom, fennel powder, dried ginger, saffron, and sweet Kashmiri chili without harsh heat.',
    longDescription: [
      'A jewel of the Kashmiri Wazwan banquet, our Lamb Rogan Josh derives its dramatic ruby color from whole Kashmiri chilies and alkanet root rather than heavy cream or tomato.',
      'Braised low and slow with aromatic fennel, cloves, black cardamom, and saffron threads until the lamb yields effortlessly to a fork, it finishes with fragrant caramelized onion richness.',
    ],
    image: '/assets/dishes/kashmiri-lamb-rogan-josh.jpg',
  },
  {
    id: 'chana-masala-naan',
    slug: 'chana-masala-naan',
    title: 'Chana Masala & Garlic Naan',
    category: 'main-dishes',
    categoryLabel: 'Main Dishes',
    origin: 'Amritsari Dhaba Tradition',
    spiceLevel: 'Medium',
    dietary: ['Vegetarian', 'Vegan Option'],
    pairing: 'Pair with Smoked Tamarind Margarita',
    price: 16.5,
    originalPrice: 19.5,
    isNew: false,
    rating: 4.8,
    description:
      'Slow-simmered Kabuli chickpeas in tangy dried-mango and pomegranate masala topped with fresh cilantro and ginger juliennes, served alongside hot blistered garlic butter naan.',
    longDescription: [
      'Plump Kabuli chickpeas are simmered in dark black-tea and roasted-spice infusion with toasted coriander, pomegranate seeds, and tangy amchoor (dried green mango) for signature Amritsari complexity.',
      'Paired directly with hand-stretched garlic butter naan baked against the scorching clay wall of our tandoor, it is a beloved plant-forward centerpiece.',
    ],
    image: '/assets/dishes/chana-masala-naan.jpg',
  },

  // Desserts (4)
  {
    id: 'gulab-jamun',
    slug: 'gulab-jamun',
    title: 'Gulab Jamun',
    category: 'desserts',
    categoryLabel: 'Desserts',
    origin: 'Royal Mughlai Patisserie',
    spiceLevel: 'Sweet',
    dietary: ['Vegetarian', 'Contains Nuts'],
    pairing: 'Pair with Royal Masala Chai',
    price: 9.5,
    originalPrice: 12.5,
    isNew: false,
    rating: 5.0,
    description:
      'Warm caramelized khoya milk dumplings delicately fried golden and steeped in green cardamom, saffron, and Damascus rosewater syrup, crowned with slivered green pistachios.',
    longDescription: [
      'Rolled from freshly reduced milk khoya and a pinch of ground green cardamom, our Gulab Jamun dumplings are gently poached in clarified ghee until mahogany-gold.',
      'Served warm in fragrant saffron-rose syrup with toasted Iranian pistachios, they offer an effortless melt-in-the-mouth finale.',
    ],
    image: '/assets/dishes/gulab-jamun.jpg',
  },
  {
    id: 'saffron-rasmalai',
    slug: 'saffron-rasmalai',
    title: 'Saffron Rasmalai',
    category: 'desserts',
    categoryLabel: 'Desserts',
    origin: 'Bengal & Royal North Craft',
    spiceLevel: 'Sweet',
    dietary: ['Vegetarian', 'Gluten-Free', 'Contains Nuts'],
    pairing: 'Pair with Espresso or Late-Harvest Riesling',
    price: 11.0,
    originalPrice: 14.0,
    isNew: true,
    rating: 4.9,
    description:
      'Cloud-soft house-churned paneer medallions poached in chilled Kashmiri saffron and crushed cardamom rabri milk, garnished with toasted pistachios and delicate rose petals.',
    longDescription: [
      'Soft, spongy chhena medallions are hand-kneaded until silky and poached in light syrup before soaking overnight in chilled thickened saffron milk (rabri).',
      'Light, aromatic, and delicately sweet, each chilled medallion bursts with golden saffron cream on the palate.',
    ],
    image: '/assets/dishes/saffron-rasmalai.jpg',
  },
  {
    id: 'pistachio-malai-kulfi',
    slug: 'pistachio-malai-kulfi',
    title: 'Pistachio Malai Kulfi',
    category: 'desserts',
    categoryLabel: 'Desserts',
    origin: 'Old Delhi Artisanal Gelato',
    spiceLevel: 'Sweet',
    dietary: ['Vegetarian', 'Gluten-Free', 'Contains Nuts'],
    pairing: 'Pair with Saffron Cardamom Old Fashioned',
    price: 10.5,
    originalPrice: 13.5,
    isNew: false,
    rating: 4.9,
    description:
      'Traditional slow-reduced milk gelato frozen in conical molds without eggs, rolled generously in crushed roasted green pistachios, toasted almonds, and Kashmiri saffron threads.',
    longDescription: [
      'Simmered for hours until whole milk reduces by half into rich caramelized malai, our kulfi boasts a dense, velvety crystal-free body.',
      'Sliced tableside and encrusted with roasted green pistachios and saffron threads, it provides cool spice-kissed balance after a bold meal.',
    ],
    image: '/assets/dishes/pistachio-malai-kulfi.jpg',
  },
  {
    id: 'gajar-ka-halwa',
    slug: 'gajar-ka-halwa',
    title: 'Warm Gajar Ka Halwa',
    category: 'desserts',
    categoryLabel: 'Desserts',
    origin: 'Winter Royal Delicacy',
    spiceLevel: 'Sweet',
    dietary: ['Vegetarian', 'Gluten-Free', 'Contains Nuts'],
    pairing: 'Pair with Pistachio Malai Kulfi or Masala Chai',
    price: 11.5,
    originalPrice: 14.5,
    isNew: false,
    rating: 4.8,
    description:
      'Sweet grated heirloom carrots slow-braised in clarified desi ghee, condensed milk khoya, and freshly pounded green cardamom, finished with roasted cashews and edible silver leaf.',
    longDescription: [
      'Prepared in small copper kadhais, tender sweet carrots are slowly caramelized in pure ghee and whole milk until rich, fudgy, and fragrant with green cardamom.',
      'Served warm with golden ghee-roasted cashews, slivered pistachios, and a delicate touch of celebratory vark.',
    ],
    image: '/assets/dishes/gajar-ka-halwa.jpg',
  },

  // Drinks (4)
  {
    id: 'mango-lassi',
    slug: 'mango-lassi',
    title: 'Alphonso Mango Lassi',
    category: 'drinks',
    categoryLabel: 'Drinks',
    origin: 'Ratnagiri Orchard Blend',
    spiceLevel: 'Refreshing',
    dietary: ['Vegetarian', 'Gluten-Free', 'Alcohol-Free'],
    pairing: 'Ideal companion to Spicy Curries & Tandoori Starters',
    price: 8.5,
    originalPrice: null,
    isNew: false,
    rating: 5.0,
    description:
      'Silky Ratnagiri Alphonso mango puree whipped smooth with probiotic house-cultured yogurt, a whisper of green cardamom, saffron mist, and crushed green pistachios.',
    longDescription: [
      'Crafted exclusively with sun-ripened Alphonso mango pulp prized for its honeyed tropical aroma, blended cold with tangy house yogurt.',
      'Served chilled in cut crystal with a mango swirl and crushed pistachios, it cools the palate effortlessly alongside medium-hot dishes.',
    ],
    image: '/assets/dishes/mango-lassi.jpg',
  },
  {
    id: 'royal-masala-chai',
    slug: 'royal-masala-chai',
    title: 'Royal Masala Chai',
    category: 'drinks',
    categoryLabel: 'Drinks',
    origin: 'Assam Single-Estate Brew',
    spiceLevel: 'Warming',
    dietary: ['Vegetarian', 'Gluten-Free', 'Alcohol-Free'],
    pairing: 'Ideal with Punjabi Samosa & Warm Desserts',
    price: 6.5,
    originalPrice: null,
    isNew: true,
    rating: 4.9,
    description:
      'Robust single-estate Assam black tea simmered gently with crushed green cardamom, Ceylon cinnamon bark, fresh ginger root, star anise, cloves, and velvety steamed milk.',
    longDescription: [
      'Never brewed from syrups or premixes, every pot of Mountain Masala Chai is steeped fresh to order with hand-crushed whole spices and pungent young ginger.',
      'Poured steaming into hammered brass-accented glass, it warms the senses from first sip to last.',
    ],
    image: '/assets/dishes/royal-masala-chai.jpg',
  },
  {
    id: 'smoked-tamarind-margarita',
    slug: 'smoked-tamarind-margarita',
    title: 'Smoked Tamarind Margarita',
    category: 'drinks',
    categoryLabel: 'Drinks',
    origin: 'Mountain Craft Bar',
    spiceLevel: 'Signature Cocktail',
    dietary: ['Vegan', 'Gluten-Free', '21+ Craft Cocktail'],
    pairing: 'Ideal with Tandoori Chicken & Crisp Starters',
    price: 15.5,
    originalPrice: null,
    isNew: true,
    rating: 4.9,
    description:
      'Small-batch reposado blue agave tequila shaken with house-reduced sweet-tangy tamarind nectar, fresh pressed lime juice, agave, and a smoky Kashmiri chili-sea salt rim.',
    longDescription: [
      'Our bar team simmers whole tamarind pods with toasted cumin and cane sugar to create a tart, velvety cocktail reduction that pairs magically with smoky tequila.',
      'Served over clear ice in a Kashmiri chili-salted rocks glass with a charred lime wheel and aromatic smoke.',
    ],
    image: '/assets/dishes/smoked-tamarind-margarita.jpg',
  },
  {
    id: 'saffron-cardamom-old-fashioned',
    slug: 'saffron-cardamom-old-fashioned',
    title: 'Saffron Cardamom Old Fashioned',
    category: 'drinks',
    categoryLabel: 'Drinks',
    origin: 'Mountain Craft Bar',
    spiceLevel: 'Signature Cocktail',
    dietary: ['Vegan', 'Gluten-Free', '21+ Craft Cocktail'],
    pairing: 'Ideal with Lamb Rogan Josh & Seekh Kebab',
    price: 17.5,
    originalPrice: null,
    isNew: false,
    rating: 5.0,
    description:
      'Reserve small-batch Kentucky bourbon fat-washed and infused with Kashmiri saffron threads and toasted green cardamom bitters, stirred over a hand-cut crystal ice cube with flamed orange oil.',
    longDescription: [
      'Built for unhurried evening sipping, reserve bourbon rests with whole Kashmiri saffron and cracked green cardamom pods until silky, golden, and deeply spiced.',
      'Stirred cold with raw demerara syrup and aromatic bitters over crystal ice, then finished with an expressed flamed orange peel.',
    ],
    image: '/assets/dishes/saffron-cardamom-old-fashioned.jpg',
  },
];

export const CULINARY_PILLARS = [
  {
    number: '01',
    title: '900°F Charcoal Tandoor',
    description:
      'Handcrafted clay ovens fired with seasoned hardwood charcoal impart unmistakable blistered char to naans, kebabs, and tikka cuts.',
  },
  {
    number: '02',
    title: 'Morning-Ground Whole Spices',
    description:
      'Forty-plus whole spices—from Tellicherry pepper to Kashmiri saffron—are dry-toasted and stoneground daily for peak essential aroma.',
  },
  {
    number: '03',
    title: 'Overnight Dum & Handi Craft',
    description:
      'Signature black lentils simmer for 18 hours while sealed brass biryani pots steam slowly so every grain breathes in royal spice.',
  },
  {
    number: '04',
    title: 'Botanical Craft Bar Program',
    description:
      'Our lounge pairs fine dining courses with house tamarind reductions, saffron-infused spirits, and cold-pressed citrus.',
  },
];

export const TASTING_EXPERIENCE = {
  eyebrow: 'Chef’s Tasting Journey',
  title: 'The Royal 5-Course Evening Experience',
  pricePerGuest: 78,
  pairingPrice: 38,
  description:
    'Designed for unhurried evenings, our multi-course progression showcases the pinnacle of Mountain’s tandoor hearth, copper-handi curries, and artisanal mithai.',
  courses: [
    {
      course: 'Course I — Welcome Bite',
      name: 'Punjabi Samosa & Chutneys',
      note: 'Crisp carom pastry paired with emerald mint and aged tamarind reductions.',
    },
    {
      course: 'Course II — From the Clay Oven',
      name: 'Charred Paneer Tikka or Chicken Seekh Kebab',
      note: 'Flame-roasted skewers glazed in saffron butter with pickled shallots.',
    },
    {
      course: 'Course III — Royal Handi',
      name: 'Butter Chicken & Overnight Dal Makhani',
      note: 'Served alongside blistered garlic butter naan and cumin-scented jeera rice.',
    },
    {
      course: 'Course IV — Dum Heritage',
      name: 'Hyderabadi Saffron Dum Biryani',
      note: 'Sealed brass-pot basmati layered with caramelized onions and cool cucumber raita.',
    },
    {
      course: 'Course V — Mithai Finale',
      name: 'Warm Gulab Jamun & Pistachio Kulfi Duo',
      note: 'Paired with single-estate Royal Masala Chai or Saffron Cardamom Old Fashioned.',
    },
  ],
  barHighlightTitle: 'Evening Bar & Lounge Pairing',
  barHighlightText:
    'Elevate your tasting menu with three curated pours—including our Smoked Tamarind Margarita, sommelier-selected Old World wines, and Saffron Cardamom Old Fashioned.',
};

export const SERVICES_LIST = [
  {
    id: 'party',
    title: 'Party & Celebrations',
    capacity: 'Up to 45 Guests',
    description:
      'Bespoke private dining experiences tailored for birthdays, anniversaries, and milestone evenings with custom printed tasting menus and dedicated table service.',
    icon: '/assets/s-icon-1x.png',
  },
  {
    id: 'fine-dining',
    title: 'Luxury Fine Dining',
    capacity: 'Main Salon & Bar Lounge',
    description:
      'Impeccable tableside service, sommelier wine & botanical cocktail pairings, and multi-course Indian tasting menus crafted fresh to order nightly.',
    icon: '/assets/s-icon-2x.png',
  },
  {
    id: 'banquet',
    title: 'Banquet Hall',
    capacity: 'Up to 140 Seated Guests',
    description:
      'An opulent chandelier-lit private salon with dedicated audio, floral styling, and private bar service for receptions, galas, and executive gatherings.',
    icon: '/assets/s-icon-3x.png',
  },
  {
    id: 'catering',
    title: 'Outdoor Catering',
    capacity: 'Up to 300+ Guests',
    description:
      'Live mobile tandoor stations, copper chafing spreads, and white-glove hospitality delivered seamlessly to weddings, garden soirées, and private estates.',
    icon: '/assets/s-icon-4x.png',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Ananya Mehra',
    role: 'Delhi · Local Guide',
    avatar: '/assets/revs-3.jpg',
    avatarColor: 'bg-emerald-800',
    rating: 5,
    period: '2 months ago',
    date: 'October 2026',
    title: 'A little taste of home, made extraordinary',
    quote:
      'The slow-cooked dal makhani tasted just like the one my family makes for celebrations. Beautifully balanced spices, warm service, and the saffron rasmalai was the perfect finish.',
    experience: 'Dinner · Royal Indian menu',
    visitType: 'Family dinner · 4 guests',
  },
  {
    id: 2,
    name: 'Rohan Kapoor',
    role: 'Mumbai · Food writer',
    avatar: '/assets/revs-1.jpg',
    avatarColor: 'bg-sky-800',
    rating: 5,
    period: '1 month ago',
    date: 'November 2026',
    title: 'Smoky tandoor, thoughtful hospitality',
    quote:
      'The paneer tikka came straight from the tandoor with a lovely char, and the team guided us to a cocktail that paired perfectly. Refined without ever feeling formal.',
    experience: 'Paneer Tikka · Craft cocktails',
    visitType: 'Date night · 2 guests',
  },
  {
    id: 3,
    name: 'Claire Beaumont',
    role: 'Canada · Visiting guest',
    avatar: '/assets/revs-2.jpg',
    avatarColor: 'bg-indigo-950',
    rating: 5,
    period: '3 months ago',
    date: 'September 2026',
    title: 'The kind of dinner you remember',
    quote:
      'We came in curious and left planning our next visit. The lamb rogan josh was tender and deeply fragrant, and every recommendation from our server was spot on.',
    experience: 'Lamb Rogan Josh · Dinner',
    visitType: 'Private table · 2 guests',
  },
  {
    id: 4,
    name: 'Priya Nair',
    role: 'Bengaluru · Local Guide',
    avatar: '/assets/revs-1.jpg',
    avatarColor: 'bg-rose-900',
    rating: 5,
    period: '6 months ago',
    date: 'June 2026',
    title: 'A lovely evening from start to finish',
    quote:
      'The room is intimate, the staff genuinely welcoming, and the Hyderabadi biryani arrived aromatic and beautifully cooked. Save room for the gulab jamun.',
    experience: 'Hyderabadi Dum Biryani',
    visitType: 'Weekend dinner · 3 guests',
  },
  {
    id: 5,
    name: 'Henrik Solberg',
    role: 'Norway · Returning guest',
    avatar: '/assets/revs-3.jpg',
    avatarColor: 'bg-amber-700',
    rating: 5,
    period: '7 months ago',
    date: 'May 2026',
    title: 'An exceptional first introduction to Indian food',
    quote:
      'Our server helped us choose a generous spread to share, including a mild butter chicken and fresh garlic naan. Great flavors, generous portions, and a relaxed atmosphere.',
    experience: 'Butter Chicken · Garlic Naan',
    visitType: 'Small group · 5 guests',
  },
  {
    id: 6,
    name: 'Arjun Desai',
    role: 'Ahmedabad · Local Guide',
    avatar: '/assets/revs-2.jpg',
    avatarColor: 'bg-teal-800',
    rating: 5,
    period: '4 months ago',
    date: 'August 2026',
    title: 'Comfort food with a fine-dining touch',
    quote:
      'The crisp samosas and house chutneys were a highlight, and the kitchen handled our dietary requests with care. A polished meal that still feels warm and personal.',
    experience: 'Punjabi Samosa · Chef selection',
    visitType: 'Dinner · 3 guests',
  },
];

export const GALLERY_CAROUSEL = [
  { id: 'gc-1', src: '/assets/dishes/butter-chicken.jpg', title: 'Royal Butter Chicken', category: 'Main Dishes' },
  { id: 'gc-2', src: '/assets/dishes/hyderabadi-dum-biryani.jpg', title: 'Hyderabadi Dum Biryani', category: 'Main Dishes' },
  { id: 'gc-3', src: '/assets/dishes/paneer-tikka.jpg', title: 'Charred Paneer Tikka', category: 'Starters' },
  { id: 'gc-4', src: '/assets/dishes/punjabi-samosa.jpg', title: 'Crispy Punjabi Samosa', category: 'Starters' },
  { id: 'gc-5', src: '/assets/dishes/kashmiri-lamb-rogan-josh.jpg', title: 'Kashmiri Lamb Rogan Josh', category: 'Main Dishes' },
  { id: 'gc-6', src: '/assets/dishes/gulab-jamun.jpg', title: 'Saffron Gulab Jamun', category: 'Desserts' },
  { id: 'gc-7', src: '/assets/dishes/smoked-tamarind-margarita.jpg', title: 'Smoked Tamarind Margarita', category: 'Drinks' },
  { id: 'gc-8', src: '/assets/dishes/saffron-cardamom-old-fashioned.jpg', title: 'Saffron Cardamom Old Fashioned', category: 'Drinks' },
];

export const FULL_GALLERY = [
  { id: 'g-1', src: '/assets/dishes/punjabi-samosa.jpg', title: 'Crispy Punjabi Samosa', category: 'Starters' },
  { id: 'g-2', src: '/assets/dishes/paneer-tikka.jpg', title: 'Charred Paneer Tikka', category: 'Starters' },
  { id: 'g-3', src: '/assets/dishes/tandoori-chicken.jpg', title: 'Clay-Oven Tandoori Chicken', category: 'Starters' },
  { id: 'g-4', src: '/assets/dishes/crispy-onion-bhaji.jpg', title: 'Crispy Onion Bhaji', category: 'Starters' },
  { id: 'g-5', src: '/assets/dishes/chicken-seekh-kebab.jpg', title: 'Chicken Seekh Kebab', category: 'Starters' },
  { id: 'g-6', src: '/assets/dishes/butter-chicken.jpg', title: 'Royal Butter Chicken', category: 'Main Dishes' },
  { id: 'g-7', src: '/assets/dishes/chicken-tikka-masala.jpg', title: 'Chicken Tikka Masala', category: 'Main Dishes' },
  { id: 'g-8', src: '/assets/dishes/hyderabadi-dum-biryani.jpg', title: 'Hyderabadi Dum Biryani', category: 'Main Dishes' },
  { id: 'g-9', src: '/assets/dishes/palak-paneer.jpg', title: 'Emerald Palak Paneer', category: 'Main Dishes' },
  { id: 'g-10', src: '/assets/dishes/dal-makhani.jpg', title: 'Overnight Dal Makhani', category: 'Main Dishes' },
  { id: 'g-11', src: '/assets/dishes/kashmiri-lamb-rogan-josh.jpg', title: 'Kashmiri Lamb Rogan Josh', category: 'Main Dishes' },
  { id: 'g-12', src: '/assets/dishes/chana-masala-naan.jpg', title: 'Chana Masala & Garlic Naan', category: 'Main Dishes' },
  { id: 'g-13', src: '/assets/dishes/gulab-jamun.jpg', title: 'Saffron Gulab Jamun', category: 'Desserts' },
  { id: 'g-14', src: '/assets/dishes/saffron-rasmalai.jpg', title: 'Chilled Saffron Rasmalai', category: 'Desserts' },
  { id: 'g-15', src: '/assets/dishes/pistachio-malai-kulfi.jpg', title: 'Pistachio Malai Kulfi', category: 'Desserts' },
  { id: 'g-16', src: '/assets/dishes/gajar-ka-halwa.jpg', title: 'Warm Gajar Ka Halwa', category: 'Desserts' },
  { id: 'g-17', src: '/assets/dishes/mango-lassi.jpg', title: 'Alphonso Mango Lassi', category: 'Drinks' },
  { id: 'g-18', src: '/assets/dishes/royal-masala-chai.jpg', title: 'Royal Masala Chai', category: 'Drinks' },
  { id: 'g-19', src: '/assets/dishes/smoked-tamarind-margarita.jpg', title: 'Smoked Tamarind Margarita', category: 'Drinks' },
  { id: 'g-20', src: '/assets/dishes/saffron-cardamom-old-fashioned.jpg', title: 'Saffron Cardamom Old Fashioned', category: 'Drinks' },
];

export const BLOG_POSTS = [
  {
    id: 1,
    slug: 'art-of-slow-simmered-makhani',
    title: 'The Art of Slow-Simmered Makhani',
    date: 'May 1, 2025',
    categories: ['Curries'],
    author: 'Chef Lorenzo',
    readTime: '4 min read',
    image: '/assets/dishes/butter-chicken.jpg',
    secondaryImage: '/assets/dishes/dal-makhani.jpg',
    excerpt:
      'Discover how heirloom tomatoes, toasted kasuri methi, and overnight charcoal simmering create our signature velvety Butter Chicken and Dal Makhani.',
    ingredients: [
      '600g char-grilled tandoori chicken tikka',
      '500g vine-ripened heirloom tomatoes',
      '80g cultured white butter & heavy cream',
      '2 tbsp Kashmiri red chili & ginger-garlic paste',
      '1 tbsp crushed roasted kasuri methi (fenugreek)',
      'Whole green cardamom, cloves & cinnamon bark',
    ],
    content: [
      'Every memorable curry begins long before the copper handi meets the flame. In our kitchen, morning prep starts with roasting whole spices dry until their essential oils awaken, followed by grinding fresh ginger, garlic, and Kashmiri chilies.',
      'For our signature Murgh Makhani, chicken marinated in hung yogurt is first blistered in the blazing clay tandoor so smoky char notes infuse the rich, slow-reduced tomato and cultured butter sauce.',
      'Finish your home simmer with crushed dried fenugreek leaves rubbed between your palms and a final swirl of cream right before serving alongside blistered garlic naan.',
    ],
  },
  {
    id: 2,
    slug: 'secrets-of-hyderabadi-dum-biryani',
    title: 'Secrets of Hyderabadi Dum Biryani',
    date: 'May 1, 2025',
    categories: ['Biryani'],
    author: 'Chef Lorenzo',
    readTime: '5 min read',
    image: '/assets/dishes/hyderabadi-dum-biryani.jpg',
    secondaryImage: '/assets/dishes/cat-mains.jpg',
    excerpt:
      'From soaking two-year aged basmati rice to sealing the brass handi with dough, explore the royal dum cooking ritual behind aromatic biryani.',
    ingredients: [
      '400g two-year aged extra-long basmati rice',
      '1 pinch Kashmiri saffron steeped in warm milk',
      'Crispy caramelized birista shallots',
      'Fresh mint leaves, cilantro & roasted cashews',
      'Whole shahi jeera, bay leaf & star anise',
      'Clarified desi ghee & rosewater mist',
    ],
    content: [
      'Dum pukht—literally "slow-breathed"—is one of India’s grandest culinary traditions. Par-boiled saffron rice and spiced marinated cuts are layered inside a heavy brass vessel and sealed tight so steam circulates gently within.',
      'When the crust is broken tableside, clouds of saffron, toasted cumin, rosewater, and caramelized onion aroma rise immediately—signaling that every grain has remained distinct yet deeply seasoned.',
      'Pair your biryani with chilled cucumber-mint raita and crisp Punjabi samosas to balance the warmth of whole spices.',
    ],
  },
  {
    id: 3,
    slug: 'saffron-cardamom-mithai-and-cocktails',
    title: 'Saffron, Cardamom & Craft Cocktails',
    date: 'May 1, 2025',
    categories: ['Sweets'],
    author: 'Chef Lorenzo',
    readTime: '3 min read',
    image: '/assets/dishes/gulab-jamun.jpg',
    secondaryImage: '/assets/dishes/saffron-cardamom-old-fashioned.jpg',
    excerpt:
      'Inside our pastry atelier and craft bar: pairing warm cardamom gulab jamun and saffron rasmalai with spiced bourbon and tamarind cocktails.',
    ingredients: [
      'Freshly reduced milk khoya & green cardamom pods',
      'Kashmiri saffron strands & Damascus rosewater',
      'Slivered green Iranian pistachios',
      'Tamarind pulp reduction & Kashmiri chili salt',
      'Small-batch bourbon & orange bitters',
    ],
    content: [
      'Indian desserts celebrate aromatic warmth—green cardamom, saffron, rosewater, and roasted nuts—without relying on heavy frostings. Serving warm Gulab Jamun beside chilled Pistachio Kulfi creates an irresistible temperature contrast.',
      'At the Mountain bar, those same botanicals inspire our signature cocktails: smoky tamarind meets reposado tequila, while toasted cardamom and saffron lend depth to an amber Old Fashioned.',
      'Next time you join us for evening service, save room for Saffron Rasmalai or pair warm Gajar Ka Halwa with a steaming glass of Royal Masala Chai.',
    ],
  },
];

export const HEAD_CHEF = {
  name: 'Lorenzo Oliver',
  role: 'Head Chef',
  experience: '25+ years of experience',
  headline:
    'Master Chef Creations Designed to Elevate Your Dining Experience with Flawless Flavor and Artistry',
  bio: 'Trained in classical tandoor mastery and royal Indian kitchens, Chef Lorenzo Oliver brings over two decades of Michelin-starred discipline and aromatic spice craft to every plate served at Mountain Bar & Restaurant.',
  mainImage: '/assets/chef-man-1.jpg',
  portraitImage: '/assets/portrait-man-smiling-kitchen-1.jpg',
  badgeImage: '/assets/kitchen.png',
};

export const TEAM_CHEFS = [
  {
    id: 'james-anderson',
    name: 'James Anderson',
    role: 'Sous Chef',
    image: '/assets/team-01-2.jpg',
    bio: 'Specialist in slow-simmered Mughlai gravies, whole-spice roasting, and precision kitchen choreography.',
  },
  {
    id: 'smith-miller',
    name: 'Smith Miller',
    role: 'Tandoor Master',
    image: '/assets/team-02.jpg',
    bio: 'Curates our charcoal-fired kebabs, blistered artisanal naans, and smoky tikka marinades.',
  },
  {
    id: 'wilson-moore',
    name: 'Wilson Moore',
    role: 'Pastry & Bar Chef',
    image: '/assets/team-03-1.jpg',
    bio: 'Master of saffron-infused mithai, artisanal kulfi, and botanical spice cocktail infusions.',
  },
];

export const ABOUT_ADVANTAGES = [
  {
    id: 1,
    title: 'Skilled Chef',
    description: 'Master culinarians crafting refined Indian dishes with decades of fine dining expertise.',
    image: '/assets/adv-01.jpg',
  },
  {
    id: 2,
    title: 'Hygienic Food',
    description: 'Uncompromising kitchen standards and daily sourced organic market produce.',
    image: '/assets/adv-02.jpg',
  },
  {
    id: 3,
    title: 'Fresh Ambience',
    description: 'Velvet-draped acoustics, warm candlelight, and serene architectural elegance.',
    image: '/assets/adv-03.jpg',
  },
  {
    id: 4,
    title: 'Secret Recipe',
    description: 'Heirloom spice masalas and slow-reduced sauces perfected across three generations.',
    image: '/assets/adv-04.jpg',
  },
];

export const ABOUT_STATS = [
  { id: 1, value: 2500, suffix: '+', label: 'Monthly visitors', description: 'Discerning guests welcoming us each month for lunch and evening service.' },
  { id: 2, value: 480, suffix: '+', label: 'Positive reviews', description: 'Verified five-star ratings across dining guides and patron reviews.' },
  { id: 3, value: 65, suffix: '+', label: 'Secret recipe', description: 'Signature spice blends, chutneys, and house-crafted culinary creations.' },
  { id: 4, value: 18, suffix: '+', label: 'Award & honours', description: 'International accolades recognizing culinary excellence and hospitality.' },
];

export const HISTORY_MILESTONES = [
  {
    year: '1996',
    title: 'First Spice Kitchen Was Founded',
    description:
      'Our culinary journey began with a twelve-table dining room dedicated to freshly ground spices, clay-oven breads, and warm hospitality.',
    image: '/assets/history-1.jpg',
  },
  {
    year: '2001',
    title: 'Signature Tandoor & Dum Program',
    description:
      'Expanding our culinary leadership, we introduced authentic charcoal tandoor platters and slow-sealed dum biryanis.',
    image: '/assets/history-2.jpg',
  },
  {
    year: '2004',
    title: 'A New Restaurant Was Established in London',
    description:
      'Our first international flagship opened in London’s historic dining quarter, blending royal Indian technique with modern flair.',
    image: '/assets/history-3.jpg',
  },
  {
    year: '2010',
    title: 'Mountain Flagship Lounge & Dining Opened',
    description:
      'Debuting in the Grand Quarter, Mountain Bar & Restaurant unveiled its signature obsidian-and-gold salon, craft cocktail bar, and open mithai atelier.',
    image: '/assets/history-4.jpg',
  },
  {
    year: '2012',
    title: 'We Got a Michelin Star',
    description:
      'Honored with our first Michelin Star for relentless ingredient integrity, precision plating, and unforgettable tableside hospitality.',
    image: '/assets/dishes/hyderabadi-dum-biryani.jpg',
  },
  {
    year: '2018',
    title: 'Grand Banquet Salon & Craft Bar Expansion',
    description:
      'Unveiled our private banquet hall and botanical spice bar for bespoke celebrations and luxury culinary events.',
    image: '/assets/history-6.jpg',
  },
];

export const PRICING_PLANS = [
  {
    id: 'basic',
    name: 'Basic Package',
    price: 49,
    unit: 'per guest',
    icon: '/assets/a4.png',
    featured: false,
    features: [
      '2 Signature Starters (Samosa & Bhaji)',
      '2 Royal Curries + Overnight Dal Makhani',
      'Fresh Tandoori Garlic Naan & Basmati',
      'Warm Gulab Jamun Dessert',
      'Chilled Alphonso Mango Lassi Service',
    ],
  },
  {
    id: 'popular',
    name: 'Popular Package',
    price: 79,
    unit: 'per guest',
    icon: '/assets/a3.png',
    featured: true,
    badge: 'Most Popular',
    features: [
      '3 Tandoor & Street Starters + Chutneys',
      '3 Signature Mains + Hyderabadi Biryani',
      'Artisanal Breads & Cucumber Raita',
      'Mithai Duo (Gulab Jamun & Rasmalai)',
      'Dedicated Service Captain & Masala Chai',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Package',
    price: 99,
    unit: 'per guest',
    icon: '/assets/a2.png',
    featured: false,
    features: [
      'Live Clay Tandoor Chef Station On-Site',
      '4 Royal Mains + Lamb Rogan Josh Feast',
      'Craft Bar Cocktails & Sommelier Pairings',
      '3 Artisanal Desserts & Pistachio Kulfi',
      'Full White-Glove Banquet & Linen Setup',
    ],
  },
];

export const FAQS = [
  {
    q: '1. What are your operating hours?',
    a: 'We welcome guests daily from 8:00 am to 10:00 pm. Lunch service runs from 10:00 am to 3:30 pm, and evening fine dining & craft cocktail bar service runs until 10:30 pm.',
  },
  {
    q: '2. Do you take reservations for both dining and the bar lounge?',
    a: 'Yes, reservations are recommended for evening dinner service and weekend evenings. You can book instantly via our Reservation modal, online form, or by calling +1-800-852-9001. Walk-in bar seating is also available nightly.',
  },
  {
    q: '3. Do you offer vegetarian, vegan, and gluten-free options?',
    a: 'Absolutely. Over half of our menu is naturally gluten-free or vegetarian—including Paneer Tikka, Palak Paneer, Dal Makhani, Punjabi Samosa, Crispy Onion Bhaji, and Chana Masala. Vegan modifications are gladly prepared upon request.',
  },
  {
    q: '4. Can spice levels be customized to individual preferences?',
    a: 'Yes. Because every sauce is finished fresh to order rather than batched, our chefs can adjust heat seamlessly from mild and aromatic to authentic Indian spicy without sacrificing whole-spice depth.',
  },
  {
    q: '5. Can you host private celebrations and corporate banquets?',
    a: 'Yes, our private Banquet Hall seats up to 140 guests and our Outdoor Catering team serves up to 300+ guests with customizable tasting menus and live tandoor stations.',
  },
  {
    q: '6. Are halal meats and nut-free dishes available?',
    a: 'All poultry and lamb cuts are certified halal. While our Hyderabadi Biryani and Indian mithai desserts contain nuts, our starters and primary curries can be prepared strictly nut-free when noted.',
  },
  {
    q: '7. Is valet parking available for evening guests?',
    a: 'Complimentary evening valet parking is available Thursday through Sunday starting at 5:30 pm directly outside our Grand Quarter entrance.',
  },
  {
    q: '8. What is the dress code for evening dining?',
    a: 'We encourage smart casual or cocktail attire in keeping with our candlelit obsidian-and-gold fine dining atmosphere.',
  },
];
