const getImgUrl = (brand, name, type) => {
    // We use Bing's dynamic thumbnail API to fetch the absolute best and most accurate image of the object.
    const query = encodeURIComponent(`${brand} ${name} ${type} product isolated white background`);
    return `https://tse2.mm.bing.net/th?q=${query}&w=400&h=400&c=7&rs=1&p=0`;
};

const products = [
    {
        id: 1,
        brand: "Lattafa",
        name: "Khamrah",
        category: "Perfume",
        price: 45.00,
        description: "A luxurious oriental-spicy fragrance with notes of cinnamon, praline, and vanilla. Warm and inviting.",
        image: getImgUrl("Lattafa", "Khamrah", "perfume bottle")
    },
    {
        id: 2,
        brand: "Lattafa",
        name: "Asad",
        category: "Perfume",
        price: 35.00,
        description: "A bold, spicy, and woody scent featuring black pepper, coffee, and amber. The ultimate masculine signature.",
        image: getImgUrl("Lattafa", "Asad", "perfume bottle")
    },
    {
        id: 3,
        brand: "Zimaya",
        name: "Sharaf Blend",
        category: "Perfume",
        price: 40.00,
        description: "An intoxicating blend of cognac, cinnamon, tonka bean, and oakwood. Rich, sweet, and mesmerizing.",
        image: getImgUrl("Zimaya", "Sharaf Blend", "perfume bottle")
    },
    {
        id: 4,
        brand: "Zimaya",
        name: "Amber Is Great",
        category: "Perfume",
        price: 38.00,
        description: "A magnificent woody ambery fragrance with saffron, jasmine, ambergris, and cedarwood.",
        image: getImgUrl("Zimaya", "Amber Is Great", "perfume bottle")
    },
    {
        id: 5,
        brand: "Paris Corner",
        name: "Emir Celestial",
        category: "Perfume",
        price: 42.00,
        description: "An ethereal composition of mineral notes, suede, violet leaf, and saffron. Fresh yet uniquely leathery.",
        image: getImgUrl("Paris Corner", "Emir Celestial", "perfume bottle")
    },
    {
        id: 6,
        brand: "Paris Corner",
        name: "Khair Pistachio",
        category: "Perfume",
        price: 48.00,
        description: "A gourmand delight featuring creamy pistachio, hazelnut, rum, and marshmallow notes.",
        image: getImgUrl("Paris Corner", "Khair Pistachio", "perfume bottle")
    },
    {
        id: 7,
        brand: "Armaf",
        name: "Club de Nuit Intense Man",
        category: "Perfume",
        price: 35.00,
        description: "A provocative woody spicy masculine scent opening with fresh fruity notes of lemon, apple and blackcurrant.",
        image: getImgUrl("Armaf", "Club de Nuit Intense Man", "perfume bottle")
    },
    {
        id: 8,
        brand: "Armaf",
        name: "Club de Nuit Iconic",
        category: "Perfume",
        price: 55.00,
        description: "A sparkling opening of grapefruit and mint over a woody, ambery base. A modern blue fragrance masterpiece.",
        image: getImgUrl("Armaf", "Club de Nuit Iconic", "perfume bottle")
    },
    {
        id: 9,
        brand: "Ajmal",
        name: "Aristocrat",
        category: "Perfume",
        price: 60.00,
        description: "A sophisticated blend of watermelon, musk, and patchouli. Elegance bottled for the modern royalty.",
        image: getImgUrl("Ajmal", "Aristocrat", "perfume bottle")
    },
    {
        id: 10,
        brand: "Ajmal",
        name: "Wisal Dhahab",
        category: "Perfume",
        price: 45.00,
        description: "A magnificent oriental fragrance with a golden aura, featuring apple, rose, patchouli, and musk.",
        image: getImgUrl("Ajmal", "Wisal Dhahab", "perfume bottle")
    },
    {
        id: 11,
        brand: "Versace",
        name: "Eros",
        category: "Perfume",
        price: 85.00,
        description: "Love, passion, beauty, and desire. A luminous aura with an intense, vibrant, and glowing freshness.",
        image: getImgUrl("Versace", "Eros", "perfume bottle")
    },
    {
        id: 12,
        brand: "Versace",
        name: "Bright Crystal",
        category: "Perfume",
        price: 78.00,
        description: "An enthralling and voluptuous fragrance, eloquent, symbolizing the Versace woman who is strong and sure of her charm.",
        image: getImgUrl("Versace", "Bright Crystal", "perfume bottle")
    },
    {
        id: 13,
        brand: "Chanel",
        name: "Bleu de Chanel",
        category: "Perfume",
        price: 130.00,
        description: "A woody, aromatic fragrance for the man who defies convention. A provocative blend of citrus and woods.",
        image: getImgUrl("Chanel", "Bleu de Chanel", "perfume bottle")
    },
    {
        id: 14,
        brand: "Chanel",
        name: "No. 5",
        category: "Perfume",
        price: 145.00,
        description: "The classic, iconic fragrance. A highly complex blend of aldehydes and florals - including rose, ylang-ylang, jasmine.",
        image: getImgUrl("Chanel", "No. 5", "perfume bottle")
    },
    {
        id: 15,
        brand: "Tom Ford",
        name: "Lost Cherry",
        category: "Perfume",
        price: 350.00,
        description: "A full-bodied journey into the once-forbidden; a contrasting scent that reveals a tempting dichotomy of playful, candy-like gleam on the outside and luscious flesh on the inside.",
        image: getImgUrl("Tom Ford", "Lost Cherry", "perfume bottle")
    },
    {
        id: 16,
        brand: "Tom Ford",
        name: "Black Orchid",
        category: "Perfume",
        price: 150.00,
        description: "A luxurious and sensual fragrance of rich, dark accords and an alluring potion of black orchids and spice.",
        image: getImgUrl("Tom Ford", "Black Orchid", "perfume bottle")
    },
    {
        id: 17,
        brand: "Christina Aguilera",
        name: "Signature",
        category: "Perfume",
        price: 25.00,
        description: "A glamorous fragrance that celebrates femininity. An alluring blend of exotic fruits and delicate florals.",
        image: getImgUrl("Christina Aguilera", "Signature", "perfume bottle")
    },
    {
        id: 18,
        brand: "Christina Aguilera",
        name: "By Night",
        category: "Perfume",
        price: 28.00,
        description: "An oriental fruity blend with notes of tangerine, red apple, freesia, and peach. Perfect for evening glamour.",
        image: getImgUrl("Christina Aguilera", "By Night", "perfume bottle")
    },
    {
        id: 19,
        brand: "Britney Spears",
        name: "Fantasy",
        category: "Perfume",
        price: 24.00,
        description: "A magic love potion of sweet temptation. Red lychee, kiwi, cupcake accord, and white chocolate orchid.",
        image: getImgUrl("Britney Spears", "Fantasy", "perfume bottle")
    },
    {
        id: 20,
        brand: "Britney Spears",
        name: "Midnight Fantasy",
        category: "Perfume",
        price: 26.00,
        description: "An intoxicating elixir of luscious fruits invites you into a mysterious realm of temptation and intrigue.",
        image: getImgUrl("Britney Spears", "Midnight Fantasy", "perfume bottle")
    },
    {
        id: 21,
        brand: "Dior",
        name: "Backstage Face & Body Foundation",
        category: "Makeup",
        price: 40.00,
        description: "The Dior makeup artists' secret weapon to create a flawless, runway-ready complexion. Water and sweat resistant.",
        image: getImgUrl("Dior", "Backstage Face & Body Foundation", "makeup product")
    },
    {
        id: 22,
        brand: "Dior",
        name: "Lip Glow Oil",
        category: "Makeup",
        price: 40.00,
        description: "A nurturing, glossy lip oil that protects and beautifully enhances the lips, bringing out their natural color.",
        image: getImgUrl("Dior", "Lip Glow Oil", "makeup product")
    },
    {
        id: 23,
        brand: "Maybelline",
        name: "Sky High Mascara",
        category: "Makeup",
        price: 12.00,
        description: "Lash Sensational Sky High lengthening and volume mascara for sky high lash impact from every angle.",
        image: getImgUrl("Maybelline", "Sky High Mascara", "makeup product")
    },
    {
        id: 24,
        brand: "MAC",
        name: "Retro Matte Lipstick (Ruby Woo)",
        category: "Makeup",
        price: 23.00,
        description: "The iconic vivid blue-red lipstick that made MAC famous. Completely matte finish and extremely long-wearing.",
        image: getImgUrl("MAC", "Retro Matte Lipstick (Ruby Woo)", "makeup product")
    },
    {
        id: 25,
        brand: "Essence",
        name: "Lash Princess Mascara",
        category: "Makeup",
        price: 5.00,
        description: "False lash effect mascara that provides dramatic volume and sculpted length without clumps or globs.",
        image: getImgUrl("Essence", "Lash Princess", "mascara makeup product")
    }
];

// Re-attempt fallback logic just in case an image fails to load from the CDN
const handleImageError = (e) => {
    if (!e.target.dataset.failed) {
        e.target.dataset.failed = true;
        // Thematic luxury beauty placeholder if specific query is somehow blocked
        e.target.src = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=400';
    }
};
