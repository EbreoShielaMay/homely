// Shared Product Data
const products = [
    // Seating - 10+ products
    {
        id: 1,
        name: "Modern Accent Chair",
        price: 449,
        image: "https://images.unsplash.com/photo-1758486561455-ebd0d3ba7423?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "Elegant minimalist chair perfect for any modern space"
    },
    {
        id: 2,
        name: "Luxury Velvet Sofa",
        price: 1299,
        image: "https://images.unsplash.com/photo-1759722668253-1767030ad9b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "Comfortable 3-seater sofa with premium velvet upholstery"
    },
    {
        id: 9,
        name: "Leather Recliner Chair",
        price: 789,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b8d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "Premium leather reclining chair with massage function"
    },
    {
        id: 10,
        name: "Sectional Sofa",
        price: 1899,
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "L-shaped sectional sofa perfect for large living rooms"
    },
    {
        id: 11,
        name: "Office Task Chair",
        price: 299,
        image: "https://images.unsplash.com/photo-1611947391424-3a7fb3a0d1d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "Ergonomic office chair with lumbar support"
    },
    {
        id: 12,
        name: "Wingback Chair",
        price: 549,
        image: "https://images.unsplash.com/photo-1598584424725-5ca81ba07ef9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "Classic wingback chair in neutral upholstery"
    },
    {
        id: 13,
        name: "Lounge Chaise",
        price: 729,
        image: "https://images.unsplash.com/photo-1594929202046-a1cac85a63df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "Comfortable chaise lounge for relaxation"
    },
    {
        id: 14,
        name: "Outdoor Patio Chair",
        price: 279,
        image: "https://images.unsplash.com/photo-1500937314756-26ed40dd0f1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "Weather-resistant patio chair for outdoor spaces"
    },
    {
        id: 15,
        name: "Bar Stool Set",
        price: 189,
        image: "https://images.unsplash.com/photo-1571302905206-0e5c29ba7f9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "Set of 2 modern bar stools with footrest"
    },
    {
        id: 16,
        name: "Swivel Gaming Chair",
        price: 399,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "High-back gaming chair with swivel base"
    },
    {
        id: 17,
        name: "Bean Bag Chair",
        price: 159,
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Seating",
        description: "Comfortable oversized bean bag for casual seating"
    },
    
    // Tables - 10+ products
    {
        id: 3,
        name: "Wooden Dining Table",
        price: 899,
        image: "https://images.unsplash.com/photo-1758977403438-1b8546560d31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Tables",
        description: "Solid oak dining table that seats 6-8 people"
    },
    {
        id: 18,
        name: "Glass Coffee Table",
        price: 349,
        image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Tables",
        description: "Modern glass coffee table with metal frame"
    },
    {
        id: 19,
        name: "Marble Console Table",
        price: 599,
        image: "https://images.unsplash.com/photo-1611032405997-d4aadb2b2fe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Tables",
        description: "Elegant marble console table for entryways"
    },
    {
        id: 20,
        name: "Rustic Side Table",
        price: 249,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Tables",
        description: "Rustic wooden side table for living spaces"
    },
    {
        id: 21,
        name: "Height-Adjustable Desk",
        price: 749,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Tables",
        description: "Electric height-adjustable desk for flexible workspaces"
    },
    {
        id: 22,
        name: "Nesting Tables Set",
        price: 299,
        image: "https://images.unsplash.com/photo-1596623614075-d51df1bdc3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Tables",
        description: "Set of 3 nesting tables in modern design"
    },
    {
        id: 23,
        name: "Round Dining Table",
        price: 649,
        image: "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Tables",
        description: "Beautiful round dining table for intimate gatherings"
    },
    {
        id: 24,
        name: "Accent End Table",
        price: 179,
        image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Tables",
        description: "Compact accent table for corners and small spaces"
    },
    {
        id: 25,
        name: "Industrial Dining Table",
        price: 1099,
        image: "https://images.unsplash.com/photo-1598188036239-27461e76faf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Tables",
        description: "Industrial-style dining table with metal legs"
    },
    {
        id: 26,
        name: "Extendable Dining Table",
        price: 999,
        image: "https://images.unsplash.com/photo-1614106267537-b85ba00a7e13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Tables",
        description: "Expandable dining table for flexible seating arrangements"
    },

    // Lighting - 10+ products
    {
        id: 4,
        name: "Designer Table Lamp",
        price: 189,
        image: "https://images.unsplash.com/photo-1642260550262-9218a958aca9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Lighting",
        description: "Modern lamp with adjustable brightness settings"
    },
    {
        id: 27,
        name: "Floor Reading Lamp",
        price: 249,
        image: "https://images.unsplash.com/photo-1565636192335-14c6b7ce4d70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Lighting",
        description: "Tall floor lamp perfect for reading corners"
    },
    {
        id: 28,
        name: "Pendant Light Fixture",
        price: 399,
        image: "https://images.unsplash.com/photo-1565371225661-a5a9c2f1bfae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Lighting",
        description: "Stylish pendant light for dining areas"
    },
    {
        id: 29,
        name: "LED Strip Lights",
        price: 79,
        image: "https://images.unsplash.com/photo-1598928506696-667b00828bce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Lighting",
        description: "RGB LED strip lights for ambient mood lighting"
    },
    {
        id: 30,
        name: "Chandelier Fixture",
        price: 699,
        image: "https://images.unsplash.com/photo-1543198126-565f40eb2efb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Lighting",
        description: "Elegant crystal chandelier for formal spaces"
    },
    {
        id: 31,
        name: "Desk Lamp with USB",
        price: 149,
        image: "https://images.unsplash.com/photo-1565639260404-bd34a28ec8db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Lighting",
        description: "Modern desk lamp with built-in USB charging port"
    },
    {
        id: 32,
        name: "Wall Sconce Light",
        price: 219,
        image: "https://images.unsplash.com/photo-1534439489686-c1cb79b13f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Lighting",
        description: "Elegant wall sconce for ambient lighting"
    },
    {
        id: 33,
        name: "Smart Bulb Set",
        price: 59,
        image: "https://images.unsplash.com/photo-1550985616-10810253b84d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Lighting",
        description: "App-controlled smart bulbs for smart homes"
    },
    {
        id: 34,
        name: "Sunset Lamp",
        price: 89,
        image: "https://images.unsplash.com/photo-1578539771696-13a9a7b9a7d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Lighting",
        description: "Trendy sunset projection lamp for relaxing ambiance"
    },
    {
        id: 35,
        name: "Track Lighting System",
        price: 349,
        image: "https://images.unsplash.com/photo-1555401670-c0c1f4a18ce4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Lighting",
        description: "Adjustable track lighting system for galleries"
    },

    // Decor - 10+ products
    {
        id: 5,
        name: "Ceramic Vase Set",
        price: 129,
        image: "https://images.unsplash.com/photo-1613372978247-de50228e8033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "Handcrafted ceramic vases in neutral tones"
    },
    {
        id: 7,
        name: "Abstract Wall Art",
        price: 349,
        image: "https://images.unsplash.com/photo-1644413134127-f1bc0434dea3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "Contemporary canvas print for modern interiors"
    },
    {
        id: 36,
        name: "Decorative Mirror",
        price: 199,
        image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "Ornate decorative mirror for hallways and bedrooms"
    },
    {
        id: 37,
        name: "Throw Pillow Set",
        price: 89,
        image: "https://images.unsplash.com/photo-1598083865169-fe1bcf289e7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "Set of 4 decorative throw pillows in assorted colors"
    },
    {
        id: 38,
        name: "Wall Clock Modern",
        price: 119,
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "Minimalist wall clock in brushed metal finish"
    },
    {
        id: 39,
        name: "Framed Art Print",
        price: 149,
        image: "https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "High-quality framed art prints in various designs"
    },
    {
        id: 40,
        name: "Macramé Wall Hanging",
        price: 79,
        image: "https://images.unsplash.com/photo-1594869257853-91f8c6d7e02c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "Handwoven macramé wall art for bohemian spaces"
    },
    {
        id: 41,
        name: "Plant Stand",
        price: 99,
        image: "https://images.unsplash.com/photo-1599578406226-7755a029d991?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "Wooden plant stand for indoor plants"
    },
    {
        id: 42,
        name: "Wall Shelf Set",
        price: 179,
        image: "https://images.unsplash.com/photo-1596623614075-d51df1bdc3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "Set of floating shelves for displaying collectibles"
    },
    {
        id: 43,
        name: "Table Runner Textile",
        price: 49,
        image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Decor",
        description: "Premium table runner in elegant patterns"
    },

    // Bedroom - 10+ products
    {
        id: 6,
        name: "Upholstered Bed Frame",
        price: 1599,
        image: "https://images.unsplash.com/photo-1680503146454-04ac81a63550?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Bedroom",
        description: "Queen size bed with plush headboard"
    },
    {
        id: 44,
        name: "Platform Bed Frame",
        price: 649,
        image: "https://images.unsplash.com/photo-1525121613713-74ecc2d5eaea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Bedroom",
        description: "Modern platform bed in solid wood construction"
    },
    {
        id: 45,
        name: "Bedside Table",
        price: 199,
        image: "https://images.unsplash.com/photo-1566158118155-30ccbb504f1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Bedroom",
        description: "Compact bedside table with drawer storage"
    },
    {
        id: 46,
        name: "Premium Mattress",
        price: 899,
        image: "https://images.unsplash.com/photo-1578169755872-221e528e0e4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Bedroom",
        description: "Memory foam mattress with orthopedic support"
    },
    {
        id: 47,
        name: "Wardrobe Cabinet",
        price: 799,
        image: "https://images.unsplash.com/photo-1595515160817-46db1719c17e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Bedroom",
        description: "Spacious wardrobe cabinet for bedroom storage"
    },
    {
        id: 48,
        name: "Dresser with Mirror",
        price: 549,
        image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Bedroom",
        description: "Classic dresser with attached vanity mirror"
    },
    {
        id: 49,
        name: "Nightstand Lamp",
        price: 129,
        image: "https://images.unsplash.com/photo-1565636192335-14c6b7ce4d70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Bedroom",
        description: "Soft ambient lighting for bedside tables"
    },
    {
        id: 50,
        name: "Duvet Cover Set",
        price: 79,
        image: "https://images.unsplash.com/photo-1584622614875-e51df1bdc3a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Bedroom",
        description: "Luxury duvet cover set with matching pillowcases"
    },
    {
        id: 51,
        name: "Bed Canopy Frame",
        price: 449,
        image: "https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Bedroom",
        description: "Elegant canopy bed frame for romantic bedrooms"
    },
    {
        id: 52,
        name: "Under-Bed Storage",
        price: 149,
        image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Bedroom",
        description: "Rolling storage drawers for under-bed organization"
    },

    // Sets - 10+ products
    {
        id: 8,
        name: "Living Room Set",
        price: 2499,
        image: "https://images.unsplash.com/photo-1565058650109-849d383455ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Sets",
        description: "Complete furniture set for your living room"
    },
    {
        id: 53,
        name: "Bedroom Suite 3-Piece",
        price: 2199,
        image: "https://images.unsplash.com/photo-1525121613713-74ecc2d5eaea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Sets",
        description: "Complete bedroom set with bed, dresser, and nightstands"
    },
    {
        id: 54,
        name: "Dining Room Set 7-Piece",
        price: 1799,
        image: "https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Sets",
        description: "Dining table with 6 chairs and server"
    },
    {
        id: 55,
        name: "Patio Furniture Set",
        price: 1299,
        image: "https://images.unsplash.com/photo-1550985616-10810253b84d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Sets",
        description: "Complete outdoor patio set for entertaining"
    },
    {
        id: 56,
        name: "Home Office Set",
        price: 1099,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Sets",
        description: "Complete office furniture with desk, chair, and storage"
    },
    {
        id: 57,
        name: "Media Console Set",
        price: 899,
        image: "https://images.unsplash.com/photo-1548394329-10c3af47c03b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Sets",
        description: "TV stand with matching side cabinets"
    },
    {
        id: 58,
        name: "Accent Wall Collection",
        price: 599,
        image: "https://images.unsplash.com/photo-1594869257853-91f8c6d7e02c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Sets",
        description: "Set of wall decor pieces for accent walls"
    },
    {
        id: 59,
        name: "Library Wall System",
        price: 1599,
        image: "https://images.unsplash.com/photo-1595515160817-46db1719c17e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Sets",
        description: "Modular wall shelving system for books and decor"
    },
    {
        id: 60,
        name: "Entryway Set",
        price: 749,
        image: "https://images.unsplash.com/photo-1566158118155-30ccbb504f1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Sets",
        description: "Complete entryway with bench, coat rack, and shoe storage"
    },
    {
        id: 61,
        name: "Kids Room Set",
        price: 899,
        image: "https://images.unsplash.com/photo-1578169755872-221e528e0e4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        category: "Sets",
        description: "Fun and functional furniture set for children's rooms"
    }
];

