
/* =========================================================
   KITCHMIVO DATA LAYER
   ========================================================= */

const DB_KEY = 'Kitchmivo_db';


/* =========================================================
   DEFAULT DATABASE
   ========================================================= */

const defaultState = {

    isAdminLoggedIn: false,
    currentView: 'home',
    currentParam: null,

    /* =====================================================
       BLOG POSTS
       ===================================================== */

    posts: [

        {
            id: 1,
            published: true,

            title: "10 Innovative Kitchen Gadgets That Actually Save Time in 2026",

            slug: "innovative-kitchen-gadgets-save-time-2026",

            excerpt: "Discover the top-rated time-saving tools tested by our editorial team, from automated choppers to smart instant meat probes.",

            category: "Kitchen Gadgets",

            tags: ["kitchen", "time-saving"],

            author: "Sarah Jenkins",

            date: "May 12, 2026",

            image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",

            content: `
                Cooking every day can feel exhausting without the right gear.

                <br><br>

                <h2>1. Digital Instant-Read Cooking Thermometer</h2>

                <p>Never overcook steak or chicken again. With a 1-second waterproof probe, this gadget gives instant feedback.</p>

                <br>

                <h2>2. Gooseneck Electric Kettle</h2>

                <p>Essential for pour-over coffee enthusiasts, offering precise temperature presets.</p>
            `,

            focusKeyword: "Best Kitchen Gadgets",

            seoTitle: "10 Innovative Kitchen Gadgets That Save Time",

            metaDescription: "Discover 10 top-rated time-saving kitchen gadgets tested for everyday use.",

            commentsCount: 3
        },

        {
            id: 2,
            published: true,

            title: "Smart Home Cleaners: Are Cordless Stick Vacuums Worth It?",

            slug: "smart-home-cleaners-cordless-vacuums-worth-it",

            excerpt: "An in-depth look at suction power, battery life, and everyday convenience of modern cordless vacuums.",

            category: "Home Gadgets",

            tags: ["cleaning", "vacuum"],

            author: "Michael Chang",

            date: "May 08, 2026",

            image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",

            content: `
                Cordless vacuums have evolved rapidly.

                <br><br>

                <h2>Why Choose Cordless?</h2>

                <p>The freedom to grab and clean stairs or tight corners without tripping over cords is unmatched.</p>
            `,

            focusKeyword: "Best Home Gadgets",

            seoTitle: "Are Cordless Stick Vacuums Worth It in 2026?",

            metaDescription: "An in-depth review of cordless vacuums comparing suction power, battery, and convenience.",

            commentsCount: 1
        }

    ],


    /* =====================================================
       PRODUCTS
       ===================================================== */

    products: [

        {
            id: 1,

            name: "Digital Instant-Read Cooking Thermometer",

            category: "kitchen",

            bestFor: "Healthy Cooking",

            keyFeature: "1-Second Waterproof Probe & Auto-Rotating Display",

            priceRange: "$34 – $39",

            price: 34.99,

            rating: 4.9,

            reviewsCount: 142,

            image: "",

            description: "Accurate meat and baking temperature readings in under a second with IPX7 waterproof casing.",

            pros: [
                "Lightning fast 1s reading",
                "IPX7 waterproof",
                "Backlit auto-rotate screen"
            ],

            cons: [
                "Requires AAA battery replacement every 6 months"
            ],

            verdict: "An absolute essential for anyone who loves precision cooking and juicy meats.",

            affiliateUrl: ""
        },


        /* GOOSENECK KETTLE
           IMAGE REMOVED
        */

        {
            id: 2,

            name: "Gooseneck Electric Kettle",

            category: "kitchen",

            bestFor: "Coffee Lovers",

            keyFeature: "5 Exact Temperature Presets + 60-Min Hold",

            priceRange: "$69 – $79",

            price: 74.50,

            rating: 4.8,

            reviewsCount: 218,

            image: "",

            description: "Precision pour-over kettle with variable temperature control and ergonomic handle.",

            pros: [
                "Precise flow rate",
                "Maintains temperature for 1 hour",
                "Sleek matte finish"
            ],

            cons: [
                "Slightly heavier base when fully filled"
            ],

            verdict: "The gold standard for pour-over coffee and loose leaf tea brewing.",

            affiliateUrl: ""
        },


        {
            id: 3,

            name: "Digital Kitchen Food Scale",

            category: "cooking",

            bestFor: "Meal Prep",

            keyFeature: "Pull-Out Display Screen + 11 lb Capacity",

            priceRange: "$54 – $59",

            price: 56.00,

            rating: 4.9,

            reviewsCount: 95,

            image: "",

            description: "High-precision weighing scale with pull-out digital display to prevent large bowls from blocking numbers.",

            pros: [
                "Pull-out screen design",
                "Easy tare function",
                "Tempered glass surface"
            ],

            cons: [
                "Requires flat surface for utmost accuracy"
            ],

            verdict: "Indispensable for baking and meal-prep.",

            affiliateUrl: ""
        },


        {
            id: 4,

            name: "Cordless Stick Vacuum",

            category: "cleaning",

            bestFor: "Clean Floors",

            keyFeature: "iLoop Smart Dust Sensor + 40-Min Runtime",

            priceRange: "$249 – $279",

            price: 259.00,

            rating: 4.7,

            reviewsCount: 310,

            image: "",

            description: "Intelligent cordless vacuum that automatically adjusts suction power based on detected dust levels.",

            pros: [
                "Smart dust sensor saves battery",
                "Lightweight conversion to handheld",
                "HEPA filtration"
            ],

            cons: [
                "Bin capacity is on the smaller side"
            ],

            verdict: "Effortless daily cleanup for pet owners and multi-floor homes.",

            affiliateUrl: ""
        },


        /* TYPHUR AIR FRYER
           IMAGE REMOVED
        */

        {
            id: 6,

            name: "Typhur Sync 8QT AI Smart Air Fryer with Built-in Wireless Meat Thermometer",

            category: "kitchen",

            bestFor: "Smart cooking",

            keyFeature: "8QT Capacity + Built-in Wireless Meat Thermometer",

            priceRange: "Check Amazon",

            price: 200.66,

            rating: 4.7,

            reviewsCount: 570,

            image: "",

            description: "A 9-in-1 8-quart smart air fryer with a built-in wireless meat thermometer, PFAS-free ceramic-coated basket, app control, and a temperature range of 105°F to 450°F.",

            pros: [
                "Built-in wireless meat thermometer",
                "PFAS-free ceramic-coated basket",
                "9-in-1 cooking modes",
                "App control with doneness alerts",
                "8-quart capacity"
            ],

            cons: [
                "120V product",
                "May require a converter outside the United States"
            ],

            verdict: "A smart 8-quart air fryer that combines multiple cooking modes with wireless temperature monitoring.",

            affiliateUrl: ""
        },


        /* FULLSTAR VEGETABLE CHOPPER
           IMAGE REMOVED
        */

        {
            id: 7,

            name: "Fullstar Pro Original Vegetable Chopper & Spiralizer, All-in-1 Kitchen Tool",

            category: "kitchen",

            bestFor: "Easy vegetable preparation",

            keyFeature: "All-in-1 Chopping + Spiralizing with Built-in 5-Cup Container",

            priceRange: "Check Amazon",

            price: null,

            rating: null,

            reviewsCount: null,

            image: "",

            description: "An all-in-one kitchen tool featuring stainless steel blades, vegetable chopping and spiralizing functions, a soft-grip handle, non-slip base, and a built-in 5-cup collection container.",

            pros: [
                "All-in-one chopping and spiralizing design",
                "Stainless steel blades",
                "Built-in 5-cup container",
                "Soft-grip TPU handle",
                "Non-slip rubber base",
                "Compact storage design"
            ],

            cons: [
                "Can take some time to clean",
                "Multiple parts require careful assembly",
                "Blades are very sharp",
                "May take some practice to use efficiently"
            ],

            verdict: "A versatile all-in-one vegetable chopper and spiralizer that makes everyday food preparation faster and easier.",

            affiliateUrl: ""
        }

    ],


    /* =====================================================
       COMMENTS
       ===================================================== */

    comments: [

        {
            id: 1,
            postId: 1,
            author: "David Miller",
            article: "10 Innovative Kitchen Gadgets",
            text: "The instant thermometer has completely changed how I grill steak. Great recommendation!",
            date: "May 13, 2026",
            status: "Approved",
            reply: "Thanks for your feedback! We're glad you found the recommendation helpful."
        },

        {
            id: 2,
            postId: 2,
            author: "Elena Rostova",
            article: "Smart Home Cleaners",
            text: "How does the iLoop sensor handle thick carpets?",
            date: "May 10, 2026",
            status: "Approved",
            reply: "The iLoop sensor detects carpeted surfaces and automatically adjusts suction power."
        }

    ],


    /* =====================================================
       USER FEEDBACK
       ===================================================== */

    feedback: [

        {
            id: 1,
            name: "Marcus Vance",
            email: "marcus@example.com",
            type: "Product Request",
            message: "Could you review smart indoor herb gardens next?",
            date: "May 12, 2026"
        },

        {
            id: 2,
            name: "Jessica Taylor",
            email: "jess@example.com",
            type: "Feedback",
            message: "Your buying guide for coffee makers was extremely helpful.",
            date: "May 11, 2026"
        }

    ],


    /* =====================================================
       MEDIA LIBRARY
       ===================================================== */

    media: [

        {
            id: 1,
            name: "thermometer-hero.jpg",
            url: "",
            alt: "Digital Thermometer"
        },

        {
            id: 2,
            name: "kettle-pour.jpg",
            url: "",
            alt: "Gooseneck Kettle"
        },

        {
            id: 3,
            name: "vacuum-clean.jpg",
            url: "",
            alt: "Cordless Vacuum"
        }

    ],


    /* =====================================================
       ANALYTICS
       ===================================================== */

    analytics: {

        totalVisitors: 48250,

        todayVisitors: 1420,

        monthlyVisitors: 32400,

        pageViews: 128900,

        affiliateClicks: 4120
    }

};


/* =========================================================
   LOAD DATABASE
   ========================================================= */


function loadDB() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(DB_KEY)
        );

        if (saved && typeof saved === 'object') {

            const merged = Object.assign(
                {},
                defaultState,
                saved
            );

            // Wishlist migration
            merged.wishlist = Array.isArray(saved.wishlist)
                ? saved.wishlist.map(Number).filter(Number.isFinite)
                : [];

            // Preserve existing products
            const savedProducts = Array.isArray(saved.products)
                ? saved.products
                : [];

            merged.products = [
                ...savedProducts,

                ...defaultState.products.filter(
                    newProduct =>
                        !savedProducts.some(
                            oldProduct =>
                                oldProduct.id === newProduct.id
                        )
                )
            ];

            return merged;
        }

    } catch (e) {
        console.warn(
            'Could not load saved Kitchmivo data:',
            e
        );
    }

    return JSON.parse(
        JSON.stringify(defaultState)
    );
}




/* =========================================================
   ACTIVE DATABASE
   ========================================================= */

let db = loadDB();


/* =========================================================
   SAVE DATABASE
   ========================================================= */

function saveDB() {

    try {

        localStorage.setItem(
            DB_KEY,
            JSON.stringify(db)
        );

    }

    catch (e) {

        console.warn(
            'Could not save Kitchmivo data:',
            e
        );

    }

}


/* =========================================================
   HELPER: ESCAPE USER TEXT
   ========================================================= */

function esc(str) {

    return String(
        str == null ? '' : str
    ).replace(
        /[&<>"']/g,

        c => ({

            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'

        }[c])

    );

}


/* =========================================================
   HELPER: PRODUCT IMAGE
   ========================================================= */

function getProductImage(product) {

    if (
        product &&
        typeof product.image === 'string' &&
        product.image.trim() !== ''
    ) {

        return product.image.trim();

    }

    return '';

}


/* =========================================================
   HELPER: AMAZON AFFILIATE LINK
   ========================================================= */

function getAffiliateUrl(product) {

    if (
        product &&
        typeof product.affiliateUrl === 'string' &&
        product.affiliateUrl.trim() !== ''
    ) {

        return product.affiliateUrl.trim();

    }

    return '';

}


/* =========================================================
   HELPER: CHECK IF PRODUCT HAS IMAGE
   ========================================================= */

function hasProductImage(product) {

    return getProductImage(product) !== '';

}


/* =========================================================
   HELPER: CHECK IF PRODUCT HAS AFFILIATE LINK
   ========================================================= */

function hasAffiliateLink(product) {

    return getAffiliateUrl(product) !== '';

}

/* =========================================================
   PRODUCT MANAGEMENT FUNCTIONS
   ========================================================= */

const PRODUCT_CATEGORIES = {
    kitchen: "Kitchen Gadgets",
    home: "Home Gadgets",
    smarthome: "Smart Home Gadgets",
    cleaning: "Cleaning Gadgets",
    cooking: "Cooking Tools",
    storage: "Storage & Organization"
};

function addProduct(productData) {
    if (!productData || !productData.name || !productData.category) {
        showToast("Product name and category are required.", "error");
        return false;
    }

    if (!PRODUCT_CATEGORIES[productData.category]) {
        showToast("Please select a valid category.", "error");
        return false;
    }

    const newId = db.products.reduce(
        (max, product) => Math.max(max, Number(product.id) || 0),
        0
    ) + 1;

    const newProduct = {
        id: newId,
        name: String(productData.name).trim(),
        category: productData.category,
        bestFor: productData.bestFor || "",
        keyFeature: productData.keyFeature || "",
        priceRange: productData.priceRange || "Check Price",
        price: productData.price === "" || productData.price == null
            ? null
            : Number(productData.price),
        rating: productData.rating === "" || productData.rating == null
            ? null
            : Number(productData.rating),
        reviewsCount: productData.reviewsCount === "" || productData.reviewsCount == null
            ? null
            : Number(productData.reviewsCount),
        image: productData.image || "",
        description: productData.description || "",
        pros: Array.isArray(productData.pros) ? productData.pros : [],
        cons: Array.isArray(productData.cons) ? productData.cons : [],
        verdict: productData.verdict || "",
        affiliateUrl: productData.affiliateUrl || ""
    };

    db.products.push(newProduct);
    saveDB();

    return newProduct;
}

function updateProduct(productId, productData) {
    const product = db.products.find(p => p.id == productId);

    if (!product) return false;

    if (productData.category &&
        !PRODUCT_CATEGORIES[productData.category]) {
        return false;
    }

    Object.assign(product, productData);
    saveDB();

    return true;
}
/* ================================
   KITCHMIVO WISHLIST SYSTEM
================================ */

function isWishlisted(productId) {
    return (db.wishlist || []).includes(Number(productId));
}


function toggleWishlist(productId) {
    const id = Number(productId);

    const exists = db.products.some(
        product => Number(product.id) === id
    );

    if (!exists) return false;

    // Initialize wishlist if missing
    if (!Array.isArray(db.wishlist)) {
        db.wishlist = [];
    }

    if (isWishlisted(id)) {
        db.wishlist = db.wishlist.filter(
            savedId => Number(savedId) !== id
        );
        showToast("Removed from wishlist.");
    } else {
        db.wishlist.push(id);
        showToast("Added to wishlist.");
    }

    saveDB();

    if (typeof updateWishlistCount === "function") {
        updateWishlistCount();
    }

    renderView();
    return true;
}

function getWishlistProducts() {
    return db.products.filter(product =>
        (db.wishlist || []).includes(Number(product.id))
    );
}
function updateWishlistCount() {
    const count = getWishlistProducts().length;

    const desktopCount = document.getElementById('wishlist-count');
    const mobileCount = document.getElementById('wishlist-count-mobile');

    if (desktopCount) {
        desktopCount.textContent = count;
    }

    if (mobileCount) {
        mobileCount.textContent = count;
    }
}
 
