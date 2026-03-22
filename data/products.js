const products = [
    {
        id: 1,
        name: "Far Eastern University | Dri-Fit Football Kit",
        oldPrice: 1600,
        price: 1250,
        discount: 25,
        rating: 4,
        category: "Clothing",
        image: "https://ecommerce-backend-vie1.onrender.com/images/product1.webp"
    },  
    {
        id: 2,
        name: "Far Eastern University | Scarf",
        oldPrice: 500.00,
        price: 400.00,
        discount: 20,
        rating: 5,
        category: "Accessories", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product2.webp"
    },
    {
        id: 3,
        name: "Far Eastern University | Lanyard",
        oldPrice: 350.00,
        price: 250.00,
        discount: 30,
        rating: 4.5,
        category: "Accessories", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product3.webp"
    },
    {
        id: 4,
        name: "Far Eastern University | Varsity Jacket",
        oldPrice: 1600,
        price: 1200,
        discount: 25,
        rating: 4,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product4.webp"
    },
    {
        id: 5,
        name: "Far Eastern University | Est. 1928 Cap",
        oldPrice: 500.00,
        price: 400.00,
        discount: 20,
        rating: 5,
        category: "Accessories",
        image: "https://ecommerce-backend-vie1.onrender.com/images/product5.webp"
    },
    {
        id: 6,
        name: "Far Eastern University | 1928 Keychain",
        oldPrice: 350.00,
        price: 250.00,
        discount: 30,
        rating: 4.5,
        category: "Accessories", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product6.webp"
    },
    {
        id: 7,
        name: "Far Eastern University | Touch Nightlight",
        oldPrice: 250.00,
        price: 250.00,
        discount: 30,
        rating: 4.5,
        category: "Electronics", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product7.png"
    },
    {
        id: 8,
        name: "Far Eastern University | Volleyball Sticker Collection",
        oldPrice: 200.00,
        price: 150.00,
        discount: 25,
        rating: 4,
        category: "Accessories", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product8.webp"
    },
    {
        id: 9,
        name: "Far Eastern University | LED Desk Lamp",
        oldPrice: 500.00,
        price: 400.00,
        discount: 20,
        rating: 5,
        category: "Electronics",
        image: "https://ecommerce-backend-vie1.onrender.com/images/product9.webp"
    },
    {
        id: 10,
        name: "Far Eastern University | Baller",
        oldPrice: 100.00,
        price: 75.00,
        discount: 25,
        rating: 4,
        category: "Accessories", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product10.webp"
    },
    {
        id: 11,
        name: "Far Eastern University | Scarf V2",
        oldPrice: 500.00,
        price: 400.00,
        discount: 20,
        rating: 5,
        category: "Accessories",
        image: "https://ecommerce-backend-vie1.onrender.com/images/product11.webp"
    },
    {
        id: 12,
        name: "Far Eastern University | Hoodie",
        oldPrice: 1750.00,
        price: 1575.00,
        discount: 10,
        rating: 4,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product12.webp"
    },
    {
        id: 13,
        name: "Far Eastern University | Gray Sweatshirt",
        price: 1750.00,
        rating: 4,
        category: "Clothing",
        image: "https://ecommerce-backend-vie1.onrender.com/images/product13.webp"
    },  
    {
        id: 14,
        name: "Far Eastern University | Athletic V2 | T-Shirt",
        oldPrice: 800.00,
        price: 700.00,
        discount: 20,
        rating: 5,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product14.webp"
    },
    {
        id: 15,
        name: "Far Eastern University | Cheer | Be Brave! Shirt",
        oldPrice: 800.00,
        price: 800.00,
        discount: 0,
        rating: 4.5,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product15.webp"
    },
    {
        id: 16,
        name: "Far Eastern University | University Shirt",
        oldPrice: 800.00,
        price: 600.00,
        discount: 20,
        rating: 4,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product16.webp"
    },
    {
        id: 17,
        name: "Far Eastern University | Lanyard Version 2",
        oldPrice: 250.00,
        price: 250.00,
        discount: 0,
        rating: 5,
        category: "Accessories",
        image: "https://ecommerce-backend-vie1.onrender.com/images/product17.webp"
    },
    {
        id: 18,
        name: "Far Eastern University | Baseball | T-Shirt",
        oldPrice: 800.00,
        price: 800.00,
        discount: 0,
        rating: 4.5,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product18.webp"
    },
    {
        id: 19,
        name: "Far Eastern University | Athletic V1 | T-Shirt",
        oldPrice: 800.00,
        price: 750.00,
        discount: 10,
        rating: 4,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product19.webp"
    },
    {
        id: 20,
        name: "Far Eastern University | Basketball V2 T-Shirt",
        oldPrice: 800.00,
        price: 500.00,
        discount: 40,
        rating: 3.5,
        category: "Clothing",
        image: "https://ecommerce-backend-vie1.onrender.com/images/product20.webp"
    },
    {
        id: 21,
        name: "Far Eastern University | Basketball T-Shirt",
        oldPrice: 800.00,
        price: 400.00,
        discount: 50,
        rating: 4,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product21.webp"
    },
    {
        id: 22,
        name: "Far Eastern University | Lady Tamaraws Volleyball V2 | T-Shirt",
        oldPrice: 800.00,
        price: 800.00,
        discount: 0,
        rating: 5,
        category: "Clothing",
        image: "https://ecommerce-backend-vie1.onrender.com/images/product22.webp"
    },
    {
        id: 23,
        name: "Far Eastern University | 1928 V1 | Volleyball T-Shirt",
        oldPrice: 800.00,
        price: 400.00,
        discount: 50,
        rating: 4,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product23.webp"
    },
    {
        id: 24,
        name: "Far Eastern University | Retro V2 T-Shirt",
        oldPrice: 800.00,
        price: 800.00,
        discount: 0,
        rating: 4,
        category: "Clothing",
        image: "https://ecommerce-backend-vie1.onrender.com/images/product24.webp"
    },  
    {
        id: 25,
        name: "Far Eastern University | Retro V1 Shirt",
        oldPrice: 800.00,
        price: 800.00,
        discount: 0,
        rating: 5,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product25.webp"
    },
    {
        id: 26,
        name: "Far Eastern University | Sweat Shirt",
        oldPrice: 1750.00,
        price: 1750.00,
        discount: 0,
        rating: 4.5,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product26.webp"
    },
    {
        id: 27,
        name: "Far Eastern University | Sticker Long",
        oldPrice: 100.00,
        price: 80.00,
        discount: 20,
        rating: 4,
        category: "Accessories", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product27.webp"
    },
    {
        id: 28,
        name: "Far Eastern University | Emblem T-Shirt",
        oldPrice: 800.00,
        price: 400.00,
        discount: 50,
        rating: 5,
        category: "Clothing",
        image: "https://ecommerce-backend-vie1.onrender.com/images/product28.webp"
    },
    {
        id: 29,
        name: "Far Eastern University | Sticker Collection",
        oldPrice: 150.00,
        price: 150.00,
        discount: 0,
        rating: 4.5,
        category: "Accessories", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product29.webp"
    },
    {
        id: 30,
        name: "Far Eastern University | Classic T-Shirt",
        oldPrice: 800.00,
        price: 800.00,
        discount: 0,
        rating: 4.5,
        category: "Clothing", 
        image: "https://ecommerce-backend-vie1.onrender.com/images/product30.webp"
    }
];

module.exports = products;