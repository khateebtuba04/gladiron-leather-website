export const products = [
    {
        id: 1,
        articleNumber: "GA-CORK-9002",
        name: "GA-CORK-9002 Arizona",
        price: 1400,
        category: "Men",
        image: "/birkenstock-arizona.jpg", // Default image for product card
        sizes: [40, 41, 42, 43, 44, 45],
        colors: [
            {
                name: "Black",
                value: "black",
                images: [
                    "/birkenstock-arizona.jpg",
                    "/birkenstock-black-1.jpg"
                ]
            },
            {
                name: "Brown",
                value: "brown",
                images: [
                    "/birkenstock-brown-2.jpg"
                ]
            },
            {
                name: "Tan",
                value: "tan",
                images: [
                    "/birkenstock-tan-1.jpg"
                ]
            }
        ],
        description: "These sandals are Birkenstock Arizona Suede slides, featuring a contoured cork footbed and dual adjustable straps. Made with premium vegetable-tanned leather. Features intricate braiding and a durable sole."
    },
    {
        id: 2,
        articleNumber: "GA-3STRAP",
        name: "GA-3STRAP Clark Multi-color Sandals",
        price: 1299,
        category: "Men",
        image: "/CLARK.jpg", // Updated to user uploaded image
        sizes: [40, 41, 42, 43, 44, 45],
        description: "Clark Multi- Color Sandals from Coral Haze. These are men's slip-on sandals featuring a triple-strap design with a brown and tan suede finish and a cork-textured footbed."
    },
    {
        id: 3,
        articleNumber: "GA-M-01",
        name: "GA-M-01 Regal Brown Textured Leather Sandals",
        price: 1399,
        category: "Men",
        image: "/regal-1 (1).jpg",
        images: [
            "/regal-1 (1).jpg",
            "/regal-2.jpg"
        ],
        sizes: [40, 41, 42, 43, 44, 45],
        description: "These Regal Brown Men Textured Leather Sandals feature a premium genuine leather upper with a distinctive textured finish and a minimalist, slip-on design. They are built for comfort with a cushioned footbed and a durable, anti-slip PU sole for reliable grip."
    },
    {
        id: 4,
        articleNumber: "H-PU-9002",
        name: "H-PU-9002 Classic Double-Strap Leather Sandals",
        price: 1299,
        category: "Men",
        image: "/double-strap.jpg",
        sizes: [40, 41, 42, 43, 44, 45],
        description: "A timeless and versatile slide featuring two adjustable black leather straps with polished silver-tone buckles. Designed for everyday comfort, it includes a contoured footbed and a durable, slip-on silhouette perfect for casual outings or loungewear."
    },
];
