/* Kitchmivo public page renderers. Each returns an HTML string; main.js injects it into #app-view. */

const CATEGORY_NAMES = {
    kitchen: "Kitchen Gadgets", home: "Home Gadgets", smarthome: "Smart Home",
    cleaning: "Cleaning Gadgets", cooking: "Cooking Tools", storage: "Storage & Organization"
};

function getCategoryName(category) {
    const key = String(category || "").toLowerCase().trim();
    return CATEGORY_NAMES[key] || "Kitchen Gadgets";
}

function getAllProducts() {
    return Array.isArray(db.products) ? db.products : [];
}

function getProductImage(product) {
    return product.image || "";
}

function getProductCategory(product) {
    const category = String(product.category || "").toLowerCase().trim();

    const allowed = ["kitchen", "home", "smarthome", "cleaning", "cooking", "storage"];

    return allowed.includes(category) ? category : "kitchen";
}

function renderProductImage(product, height = "h-60") {
    const image = getProductImage(product);

    return image
        ? `<img src="${esc(image)}" alt="${esc(product.name || "Product")}" loading="lazy" class="w-full h-full object-cover">`
        : `<div class="w-full h-full flex items-center justify-center bg-[#E8D6C0]/30 text-[#3B2923]/50">
               <i class="fas fa-image text-4xl"></i>
           </div>`;
}

function renderAffiliateButton(product, label = "Check Price on Amazon") {
    const url = String(product.affiliateUrl || product.amazonUrl || "").trim();

    if (!url) {
        return `
            <button type="button"
                disabled
                class="opacity-60 cursor-not-allowed px-5 py-3 rounded-lg bg-gray-300 text-gray-600">
                Link Coming Soon
            </button>
        `;
    }

    return `
        <a href="${esc(url)}"
            target="_blank"
            rel="sponsored noopener noreferrer"
            onclick="trackAffiliateClick(${Number(product.id)})"
            class="px-5 py-3 rounded-lg">
            ${label}
        </a>
    `;
}
function renderHomepage() {
    const cats = [
        { name: "Kitchen Gadgets", icon: "fa-utensils", key: "kitchen" },
        { name: "Home Gadgets", icon: "fa-couch", key: "home" },
        { name: "Smart Home", icon: "fa-robot", key: "smarthome" },
        { name: "Cleaning Gadgets", icon: "fa-broom", key: "cleaning" },
        { name: "Cooking Tools", icon: "fa-fire-burner", key: "cooking" },
        { name: "Storage & Organization", icon: "fa-box-archive", key: "storage" }
    ];
    return `
        <section class="relative bg-[#FAF7F2] py-12 lg:py-20 overflow-hidden border-b border-[#E8D6C0]/50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div class="lg:col-span-7 space-y-6">
                        <div class="inline-flex items-center space-x-2 bg-[#E8D6C0]/50 px-3 py-1.5 rounded-full text-xs font-semibold text-[#3B2923]">
                            <i class="fas fa-sparkles text-[#B85C38]"></i><span>Tested &amp; Verified 2026 Recommendations</span>
                        </div>
                        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#3B2923] tracking-tight leading-tight">
    Create a Beautiful <span class="text-[#B85C38]">Modern Kitchen</span> with Stylish Kitchen Gadgets
</h1>
                        <p class="text-lg text-[#3B2923]/80 leading-relaxed max-w-xl"> Create a Beautiful Modern Kitchen with stylish gadgets and smart essentials. Discover practical ideas to make your Beautiful Modern Kitchen more organized, functional and attractive. </p>
                        <div class="flex flex-wrap gap-4 pt-2">
                            <button onclick="router('category', 'kitchen')" class="bg-[#B85C38] hover:bg-[#9A4C2D] text-white font-medium px-6 py-3.5 rounded-xl transition shadow-md flex items-center space-x-2"><span>Explore Kitchen Gadgets</span><i class="fas fa-arrow-right text-xs"></i></button>
                            <button onclick="router('category', 'home')" class="bg-[#E8D6C0] hover:bg-[#d9c4aa] text-[#3B2923] font-medium px-6 py-3.5 rounded-xl transition flex items-center space-x-2"><span>Explore Home Gadgets</span><i class="fas fa-arrow-right text-xs"></i></button>
                        </div>
                    </div>
                  <div class="lg:col-span-5 w-full">
    <div class="relative w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-[#E8D6C0]">
        <img
            src="https://images.unsplash.com/photo-1778731660397-6a66493be391?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt="Modern kitchen setup with smart gadgets"
            class="w-full h-[400px] object-cover hover:scale-105 transition duration-500"
        >

        <div class="absolute inset-0 bg-gradient-to-t from-[#3B2923]/60 via-transparent to-transparent flex items-end p-6">
            <div class="text-white">
                <span class="bg-[#B85C38] text-xs px-2.5 py-1 rounded-md font-semibold">
                    Top Editor Choice
                </span>
                <h4 class="text-xl font-bold mt-1">
                    Smart Air Fryers &amp; Coffee Brewers
                </h4>
            </div>
        </div>
    </div>
</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-12">
                <span class="text-xs font-semibold tracking-widest text-[#B85C38] uppercase">Explore Our Categories</span>
                <h2 class="text-3xl font-bold text-[#3B2923] mt-1">Find the Perfect Beautiful Modern Kitchen Gadgets for Your Lifestyle</h2>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                ${cats.map(cat => `
                    <div onclick="router('category', '${cat.key}')" class="bg-white rounded-2xl p-4 text-center shadow-sm hover:shadow-xl transition border border-[#E8D6C0] cursor-pointer group">
                        <div class="w-16 h-16 rounded-2xl bg-[#E8D6C0]/50 mx-auto mb-3 flex items-center justify-center group-hover:bg-[#B85C38] group-hover:text-white text-[#3B2923] transition"><i class="fas ${cat.icon} text-xl"></i></div>
                        <h3 class="font-bold text-[#3B2923] text-sm group-hover:text-[#B85C38] transition">${cat.name}</h3>
                        <p class="text-[11px] text-[#3B2923]/60 mt-1">Explore picks &rarr;</p>
                    </div>`).join('')}
            </div>
        </section>

        <section class="py-16 bg-[#E8D6C0]/20 border-y border-[#E8D6C0]/50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex flex-col md:flex-row justify-between items-start md:items-end mb-10">
                    <div>
                        <span class="text-xs font-semibold tracking-widest text-[#B85C38] uppercase">Top Handpicked Items</span>
                        <h2 class="text-3xl font-bold text-[#3B2923] mt-1">Top-Rated Beautiful Modern Kitchen & Home Essentials</h2>
                    </div>
                    <button onclick="router('reviews')" class="mt-4 md:mt-0 text-[#B85C38] font-semibold hover:underline text-sm flex items-center space-x-1"><span>View All Product Reviews</span><i class="fas fa-arrow-right text-xs"></i></button>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                    ${db.products.map(prod => `
                        <div class="bg-white rounded-2xl shadow-sm hover:shadow-xl transition border border-[#E8D6C0] overflow-hidden flex flex-col justify-between">
                            <div>
                               <div class="relative h-48 overflow-hidden bg-[#FAF7F2]">
                               <div class="absolute top-3 right-3 z-20">
    ${renderWishlistButton(prod)}
</div>
    ${renderProductImage(prod)}
    <span class="absolute top-3 left-3 bg-[#3B2923] text-white text-[10px] px-2.5 py-1 rounded-md font-semibold">
        Best for: ${esc(prod.bestFor || "Everyday Use")}
    </span>
</div>
                                <div class="p-4 space-y-2">
                                    <h3 onclick="router('product', ${prod.id})" class="font-bold text-[#3B2923] text-base hover:text-[#B85C38] cursor-pointer line-clamp-1">${prod.name}</h3>
                                    <p class="text-xs text-[#3B2923]/70 line-clamp-2">${prod.description}</p>
                                    <div class="flex items-center justify-between text-xs pt-2 border-t border-[#E8D6C0]/50">
                                        <span class="font-bold text-[#B85C38] text-sm">${prod.priceRange}</span>
                                        <span class="flex items-center text-[#3B2923] font-medium"><i class="fas fa-star text-amber-500 mr-1"></i> ${prod.rating}/5</span>
                                    </div>
                                </div>
                            </div>
                            <div class="p-4 pt-0 grid grid-cols-2 gap-2">
                                <button onclick="router('product', ${prod.id})" class="bg-[#E8D6C0]/50 hover:bg-[#E8D6C0] text-[#3B2923] text-xs font-semibold py-2 rounded-lg transition text-center">Review</button>
                                <a href="${prod.affiliateUrl}" target="_blank" rel="sponsored noopener" onclick="trackAffiliateClick(${prod.id})" class="bg-[#B85C38] hover:bg-[#9A4C2D] text-white text-xs font-semibold py-2 rounded-lg transition text-center shadow-sm">Check Price</a>
                            </div>
                        </div>`).join('')}
                </div>
            </div>
        </section>

        <section class="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8D6C0] shadow-sm">
                <div class="text-center mb-8">
                    <span class="text-xs font-semibold tracking-widest text-[#B85C38] uppercase">Easy Kitchen & Home Gadget Comparison</span>
                    <h2 class="text-2xl sm:text-3xl font-bold text-[#3B2923] mt-1">Compare the Best Kitchen &amp; Home Gadgets for Your Needs</h2>
                </div>
                <div class="overflow-x-auto custom-scrollbar">
                    <table class="w-full text-left border-collapse text-sm">
                        <thead><tr class="bg-[#3B2923] text-white">
                            <th class="p-4 rounded-l-xl">Product</th><th class="p-4">Best For</th><th class="p-4">Key Feature</th><th class="p-4">Price Range</th><th class="p-4">Rating</th><th class="p-4 rounded-r-xl">Action</th>
                        </tr></thead>
                        <tbody class="divide-y divide-[#E8D6C0]/60">
                            ${db.products.map(p => `
                                <tr class="hover:bg-[#FAF7F2] transition">
                                    <td class="p-4 flex items-center space-x-3"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy" class="w-10 h-10 rounded-lg object-cover"><span class="font-bold text-[#3B2923]">${p.name}</span></td>
                                    <td class="p-4 text-[#3B2923]/80">${p.bestFor}</td>
                                    <td class="p-4 text-[#3B2923]/80 text-xs">${p.keyFeature}</td>
                                    <td class="p-4 font-semibold text-[#B85C38]">${p.priceRange}</td>
                                    <td class="p-4 text-[#3B2923]"><i class="fas fa-star text-amber-500 mr-1"></i> ${p.rating}/5</td>
                                    <td class="p-4"><button onclick="router('product', ${p.id})" class="bg-[#B85C38] text-white px-4 py-1.5 rounded-lg text-xs font-semibold hover:bg-[#9A4C2D] transition">View</button></td>
                                </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
                <p class="text-[11px] text-[#3B2923]/60 text-center mt-4">Affiliate Disclosure: Clicking links may earn us a small commission at no extra cost to you.</p>
            </div>
        </section>

       
<section class="py-16 bg-[#3B2923] text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
            <span class="text-xs font-semibold tracking-widest text-[#E8D6C0] uppercase">
                Why Choose Us for Your Beautiful Modern Kitchen?
            </span>
            <h2 class="text-3xl font-bold mt-1 text-white">
                Why Choose Kitchmivo for Smarter Home &amp; Kitchen Living?
            </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            ${[
                {
                    title: "Carefully Selected Kitchen Essentials",
                    desc: "We carefully select stylish gadgets and practical essentials to help make everyday kitchen tasks easier."
                },
                {
                    title: "Practical Product Research",
                    desc: "We research product features, quality and value to help you make informed choices."
                },
                {
                    title: "Simple & Helpful Product Reviews",
                    desc: "We provide clear and easy-to-understand reviews to help you compare products."
                },
                {
                    title: "Honest Kitchen Gadget Recommendations",
                    desc: "We highlight the features, benefits and limitations of kitchen gadgets."
                }
            ].map(i => `
                <div class="bg-white/5 p-6 rounded-2xl border border-white/10">
                    <h3 class="text-lg font-bold text-[#E8D6C0] mb-2">${i.title}</h3>
                    <p class="text-xs text-[#FAF7F2]/80 leading-relaxed">${i.desc}</p>
                </div>
            `).join('')}
        </div>
    </div>
</section>


        <section class="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="bg-[#E8D6C0]/40 rounded-3xl p-8 sm:p-12 border border-[#E8D6C0] text-center relative overflow-hidden">
                <div class="max-w-xl mx-auto space-y-4">
                    <span class="bg-[#B85C38] text-white text-xs px-3 py-1 rounded-full font-semibold">Weekly Editorial Digest</span>
                    <h3 class="text-3xl font-bold text-[#3B2923]">Discover Beautiful Kitchen Gadgets</h3>
                    <p class="text-sm text-[#3B2923]/80">Get weekly updates on beautiful kitchen gadgets, stylish kitchen essentials, helpful buying guides and product recommendations to create a Beautiful Modern Kitchen.</p>
                    <form onsubmit="handleNewsletter(event)" class="flex flex-col sm:flex-row gap-3 pt-2">
                        <input type="email" required aria-label="Email address" placeholder="Enter your email address..." class="flex-grow bg-white border border-[#E8D6C0] rounded-xl px-4 py-3 text-sm text-[#3B2923] focus:outline-none focus:border-[#B85C38]">
                        <button type="submit" class="bg-[#B85C38] hover:bg-[#9A4C2D] text-white font-semibold px-6 py-3 rounded-xl transition shadow-sm text-sm whitespace-nowrap">Subscribe Free</button>
                    </form>
                    <p class="text-[11px] text-[#3B2923]/60">Unsubscribe anytime with one click. We respect your privacy.</p>
                </div>
            </div>
        </section>`;
}

function renderCategoryPage(categoryKey) {
    const list = categoryKey === 'all' || !categoryKey ? db.products : db.products.filter(p => p.category === categoryKey);
    const title = CATEGORY_NAMES[categoryKey] || "All Gadgets & Recommendations";
    return `
        <div class="bg-[#E8D6C0]/20 py-12 border-b border-[#E8D6C0]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
                <span class="text-xs font-semibold tracking-widest text-[#B85C38] uppercase">Kitchmivo Category Archive</span>
                <h1 class="text-4xl font-bold text-[#3B2923]">${title}</h1>
                <p class="text-sm text-[#3B2923]/80 max-w-2xl mx-auto">Explore our expert-vetted selection of ${title.toLowerCase()}, featuring honest pros, verified specs, and direct comparison data.</p>
            </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div class="text-sm text-[#3B2923]/70">Showing <strong>${list.length}</strong> verified products</div>
                <select aria-label="Sort products" onchange="filterCategoryBySort(this.value)" class="bg-white border border-[#E8D6C0] rounded-xl px-4 py-2 text-sm text-[#3B2923] focus:outline-none">
                    <option value="featured" ${db.sort === 'featured' || !db.sort ? 'selected' : ''}>Sort by: Featured</option>
                    <option value="rating" ${db.sort === 'rating' ? 'selected' : ''}>Highest Rated</option>
                    <option value="price-low" ${db.sort === 'price-low' ? 'selected' : ''}>Price: Low to High</option>
                </select>
            </div>
            ${list.length === 0 ? '<p class="text-center text-sm text-[#3B2923]/60 py-16">No products in this category yet. Check back soon.</p>' : ''}
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${sortedProducts(list).map(prod => `
                    <div class="bg-white rounded-2xl shadow-sm hover:shadow-xl transition border border-[#E8D6C0] overflow-hidden flex flex-col justify-between">
                        <div>
                            <div class="relative h-60 overflow-hidden bg-[#FAF7F2]">
                                <img src="${prod.image}" alt="${esc(prod.name)}" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition duration-300">

                            </div>
                            <div class="p-6 space-y-3">
                                <h2 onclick="router('product', ${prod.id})" class="font-bold text-[#3B2923] text-lg hover:text-[#B85C38] cursor-pointer">${prod.name}</h2>
                                <p class="text-xs text-[#3B2923]/80">${prod.description}</p>
                                <div class="bg-[#FAF7F2] p-3 rounded-xl border border-[#E8D6C0]/50 text-xs text-[#3B2923] font-medium"><i class="fas fa-check-circle text-[#B85C38] mr-1"></i> ${prod.keyFeature}</div>
                            </div>
                        </div>
                        <div class="p-6 pt-0 flex items-center justify-between border-t border-[#E8D6C0]/50 mt-4">
                            <div><span class="text-xs text-[#3B2923]/60 block">Verified Price</span><span class="text-lg font-bold text-[#B85C38]">${prod.priceRange}</span></div>
                            <div class="flex space-x-2">
                                <button onclick="router('product', ${prod.id})" class="bg-[#E8D6C0]/60 hover:bg-[#E8D6C0] text-[#3B2923] px-4 py-2.5 rounded-xl text-xs font-semibold transition">Review</button>
                                <a href="${prod.affiliateUrl}" target="_blank" rel="sponsored noopener" onclick="trackAffiliateClick(${prod.id})" class="bg-[#B85C38] hover:bg-[#9A4C2D] text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition shadow-sm">Buy Now</a>
                            </div>
                        </div>
                    </div>`).join('')}
            </div>
        </div>`;
}

/* Sorting is applied to a copy so the stored product order is never mutated */

/* Sorting is applied to a copy so stored product order is never mutated */
function sortedProducts(list) {
    const copy = list.slice();

    if (db.sort === 'rating') {
        copy.sort((a, b) =>
            (Number(b.rating) || 0) - (Number(a.rating) || 0)
        );
    }

    else if (db.sort === 'price-low') {
        const getPrice = product => {
            const raw = String(product.price ?? '').replace(/[^0-9.]/g, '');
            const value = Number(raw);

            return raw && Number.isFinite(value) && value > 0
                ? value
                : null;
        };

        copy.sort((a, b) => {
            const priceA = getPrice(a);
            const priceB = getPrice(b);

            if (priceA === null && priceB === null) return 0;
            if (priceA === null) return 1;
            if (priceB === null) return -1;

            return priceA - priceB;
        });
    }

    return copy;
}
function renderProductPage(productId) {
    const product = db.products.find(
        p => Number(p.id) === Number(productId)
    );

    if (!product) {
        return `
            <div class="max-w-4xl mx-auto px-4 py-20 text-center">
                <h1 class="text-3xl font-bold text-[#3B2923]">
                    Product Not Found
                </h1>

                <p class="text-sm text-[#3B2923]/70 mt-3">
                    Sorry, this product could not be found.
                </p>

                <button
                    onclick="router('reviews')"
                    class="mt-6 bg-[#B85C38] text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90">
                    Back to Reviews
                </button>
            </div>
        `;
    }
    return `
        <div class="bg-[#E8D6C0]/20 py-8 border-b border-[#E8D6C0]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <nav class="text-xs text-[#3B2923]/70 space-x-2" aria-label="Breadcrumb">
                    <a href="#home" onclick="router('home')" class="hover:underline">Home</a><span>/</span>
                    <a href="#category" onclick="router('category', '${getProductCategory(product)}')" class="hover:underline">${getCategoryName(getProductCategory(product))}</a>
                    <span class="text-[#3B2923] font-semibold">${product.name}</span>
                </nav>
            </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div class="lg:col-span-7 space-y-8">
                    <div class="bg-white rounded-3xl p-6 border border-[#E8D6C0] shadow-sm">
                        <img src="${product.image}" alt="${esc(product.name)}" class="w-full h-[400px] object-cover rounded-2xl mb-6">
                        <h1 class="text-3xl font-bold text-[#3B2923]">${product.name}</h1>
                        <div class="flex items-center space-x-4 mt-3 text-sm">
                           <span class="flex items-center text-[#3B2923] font-bold">
                                          <i class="fas fa-star text-amber-500 mr-1.5 text-base"></i>
                                          Kitchmivo Editorial Rating: ${product.rating} / 5
                          </span>
                            <span class="bg-[#E8D6C0]/50 text-[#3B2923] px-3 py-1 rounded-full text-xs font-semibold">Best for: ${product.bestFor}</span>
                        </div>
                        <p class="text-sm text-[#3B2923]/80 mt-4 leading-relaxed">${product.description}</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-emerald-50 rounded-3xl p-6 border border-emerald-200">
                            <h2 class="text-base font-bold text-emerald-900 mb-3 flex items-center"><i class="fas fa-check-circle text-emerald-600 mr-2"></i> Main Advantages</h2>
                            <ul class="space-y-2 text-xs text-emerald-800">${(product.pros || []).map(p => `<li class="flex items-start"><i class="fas fa-check text-emerald-600 mt-0.5 mr-2"></i><span>${p}</span></li>`).join('')}</ul>
                        </div>
                        <div class="bg-rose-50 rounded-3xl p-6 border border-rose-200">
                            <h2 class="text-base font-bold text-rose-900 mb-3 flex items-center"><i class="fas fa-triangle-exclamation text-rose-600 mr-2"></i> Limitations</h2>
                            <ul class="space-y-2 text-xs text-rose-800">${(product.cons || []).map(c => `<li class="flex items-start"><i class="fas fa-times text-rose-600 mt-0.5 mr-2"></i><span>${c}</span></li>`).join('')}</ul>
                        </div>
                    </div>
                    <div class="bg-white rounded-3xl p-6 border border-[#E8D6C0] shadow-sm space-y-3">
                        <h2 class="text-xl font-bold text-[#3B2923]"><i class="fas fa-award text-[#B85C38] mr-2"></i> Kitchmivo Editorial Verdict</h2>
                        <p class="text-sm text-[#3B2923]/80 leading-relaxed">${product.verdict}</p>
                    </div>
                </div>
                <div class="lg:col-span-7 w-full space-y-6">
   
<div class="bg-white rounded-3xl p-6 border border-[#E8D6C0] shadow-lg sticky top-28 space-y-6">
    <div class="text-center pb-6 border-b border-[#E8D6C0]/50">
        <span class="text-xs text-[#3B2923]/60 uppercase tracking-widest block font-semibold">
            Listed Price
        </span>

        <span class="text-4xl font-bold text-[#B85C38] mt-1 block">
            ${product.priceRange}
        </span>

        <span class="text-xs text-[#3B2923]/60 font-medium mt-2 block">
            Check the retailer for the latest price and availability.
        </span>
    </div>
</div>

                        <div class="space-y-3 text-xs text-[#3B2923]/80">
                            <div class="flex justify-between py-1 border-b border-[#E8D6C0]/30"><span class="font-semibold">Key Feature:</span><span class="text-right">${product.keyFeature}</span></div>
                            <div class="flex justify-between py-1 border-b border-[#E8D6C0]/30"><span class="font-semibold">Category:</span><span>${getCategoryName(getProductCategory(product))}</span></div>
                            <div class="flex justify-between py-1"><span class="font-semibold">Shipping:</span><span>Fast Prime Available</span></div>
                        </div>
                        <a href="${product.affiliateUrl}" target="_blank" rel="sponsored noopener" onclick="trackAffiliateClick(${product.id})" class="block w-full bg-[#B85C38] hover:bg-[#9A4C2D] text-white font-semibold py-4 rounded-xl text-center transition shadow-md text-base"><i class="fas fa-external-link-alt mr-2"></i> Check Price on Amazon</a>
                        <p class="text-[11px] text-[#3B2923]/60 text-center">Affiliate Disclosure: We may earn a commission when you buy through our links at no additional cost to you.</p>
                    </div>
                </div>
            </div>
        </div>`;
}

function publishedPosts() { return db.posts.filter(p => p.published !== false); }

function renderBlogPage() {
    return `
        <div class="bg-[#E8D6C0]/20 py-12 border-b border-[#E8D6C0]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
                <span class="text-xs font-semibold tracking-widest text-[#B85C38] uppercase">Kitchmivo Editorial Blog</span>
                <h1 class="text-4xl font-bold text-[#3B2923]">Buying Guides &amp; Expert Articles</h1>
                <p class="text-sm text-[#3B2923]/80 max-w-xl mx-auto">Practical advice, deep-dive reviews, and smart home tips to help you make informed decisions.</p>
            </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${publishedPosts().map(post => `
                    <div class="bg-white rounded-3xl shadow-sm hover:shadow-xl transition border border-[#E8D6C0] overflow-hidden flex flex-col justify-between">
                        <div>
                            <div class="relative h-52 overflow-hidden bg-[#FAF7F2]">
                                <img src="${post.image}" alt="${esc(post.title)}" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition duration-300">
                                <span class="absolute top-4 left-4 bg-[#3B2923] text-white text-xs px-3 py-1 rounded-lg font-semibold">${esc(post.category)}</span>
                            </div>
                            <div class="p-6 space-y-3">
                                <div class="flex items-center space-x-3 text-xs text-[#3B2923]/60">
                                    <span><i class="fas fa-user text-[#B85C38] mr-1"></i> ${esc(post.author)}</span><span>&bull;</span>
                                    <span><i class="fas fa-calendar text-[#B85C38] mr-1"></i> ${post.date}</span>
                                </div>
                                <h2 onclick="router('article', ${post.id})" class="font-bold text-[#3B2923] text-lg hover:text-[#B85C38] cursor-pointer line-clamp-2">${esc(post.title)}</h2>
                                <p class="text-xs text-[#3B2923]/80 line-clamp-3">${esc(post.excerpt)}</p>
                            </div>
                        </div>
                        <div class="p-6 pt-0 flex items-center justify-between border-t border-[#E8D6C0]/50 mt-4">
                            <button onclick="router('article', ${post.id})" class="text-[#B85C38] font-semibold text-xs hover:underline flex items-center space-x-1"><span>Read Full Guide</span><i class="fas fa-arrow-right text-[10px]"></i></button>
                            <span class="text-xs text-[#3B2923]/60"><i class="fas fa-comments mr-1"></i> ${post.commentsCount || 0}</span>
                        </div>
                    </div>`).join('')}
            </div>
        </div>`;
}
function renderArticlePage(postId) {
    const post = db.posts.find(p => p.id == postId) || publishedPosts()[0];
    if (!post) return renderBlogPage();
    const comments = db.comments.filter(c => c.status === 'Approved' && (!c.postId || c.postId == post.id));
    return `
        <div class="bg-[#E8D6C0]/20 py-8 border-b border-[#E8D6C0]">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <nav class="text-xs text-[#3B2923]/70 space-x-2" aria-label="Breadcrumb"><a href="#blog" onclick="router('blog')" class="hover:underline">Blog</a><span>/</span><span class="text-[#3B2923] font-semibold">${esc(post.category)}</span></nav>
            </div>
        </div>
        <article class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="space-y-6">
                <span class="bg-[#B85C38] text-white text-xs px-3 py-1 rounded-md font-semibold">${esc(post.category)}</span>
                <h1 class="text-3xl sm:text-4xl font-bold text-[#3B2923] leading-tight">${esc(post.title)}</h1>
                <div class="flex items-center space-x-4 text-xs text-[#3B2923]/70 pb-6 border-b border-[#E8D6C0]">
                    <span><i class="fas fa-user text-[#B85C38] mr-1"></i> By ${esc(post.author)}</span><span>&bull;</span>
                    <span><i class="fas fa-calendar text-[#B85C38] mr-1"></i> ${post.date}</span><span>&bull;</span>
                    <span><i class="fas fa-clock text-[#B85C38] mr-1"></i> 5 Min Read</span>
                </div>
                <img src="${post.image}" alt="${esc(post.title)}" class="w-full h-[400px] object-cover rounded-3xl shadow-lg border border-[#E8D6C0]">
                <div class="prose max-w-none text-[#3B2923] text-base leading-relaxed space-y-4 pt-4">${post.content}</div>
                <div class="bg-white rounded-3xl p-6 border border-[#E8D6C0] flex flex-col sm:flex-row justify-between items-center gap-4 mt-10">
                    <div class="flex items-center space-x-3">
                        <div class="w-12 h-12 rounded-full bg-[#E8D6C0] flex items-center justify-center font-bold text-[#3B2923]">${esc(post.author.split(' ').map(w => w[0]).join('').slice(0, 2))}</div>
                        <div><h4 class="font-bold text-[#3B2923] text-sm">Written by ${esc(post.author)}</h4><p class="text-xs text-[#3B2923]/70">Senior Home &amp; Kitchen Gadgets Reviewer</p></div>
                    </div>
                    <button onclick="sharePost()" class="bg-[#FAF7F2] border border-[#E8D6C0] px-4 py-2 rounded-xl text-xs font-semibold text-[#3B2923] hover:bg-[#E8D6C0] transition"><i class="fas fa-share-nodes mr-1"></i> Share</button>
                </div>
                <div class="mt-16 space-y-8">
                    <h2 class="text-2xl font-bold text-[#3B2923]">Reader Comments (${comments.length})</h2>
                    <div class="space-y-4">
                        ${comments.map(c => `
                            <div class="bg-white rounded-2xl p-6 border border-[#E8D6C0] space-y-2">
                                <div class="flex justify-between items-center"><span class="font-bold text-[#3B2923] text-sm">${esc(c.author)}</span><span class="text-xs text-[#3B2923]/60">${c.date}</span></div>
                                <p class="text-xs text-[#3B2923]/80">${esc(c.text)}</p>
                                ${c.reply ? `<div class="bg-[#FAF7F2] p-3 rounded-xl mt-3 border-l-2 border-[#B85C38] text-xs text-[#3B2923]"><strong class="text-[#B85C38]">Kitchmivo Editor Reply:</strong> ${esc(c.reply)}</div>` : ''}
                            </div>`).join('')}
                    </div>
                    <div class="bg-white rounded-3xl p-8 border border-[#E8D6C0] space-y-4">
                        <h3 class="text-lg font-bold text-[#3B2923]">Leave a Comment</h3>
                        <form onsubmit="handleCommentSubmit(event, ${post.id})" class="space-y-4">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" id="comment-author" required placeholder="Your Name" aria-label="Your name" class="bg-[#FAF7F2] border border-[#E8D6C0] rounded-xl px-4 py-2.5 text-xs text-[#3B2923] focus:outline-none">
                                <input type="email" id="comment-email" required placeholder="Your Email" aria-label="Your email" class="bg-[#FAF7F2] border border-[#E8D6C0] rounded-xl px-4 py-2.5 text-xs text-[#3B2923] focus:outline-none">
                            </div>
                            <textarea id="comment-text" required rows="3" placeholder="Write your comment or question here..." aria-label="Comment" class="w-full bg-[#FAF7F2] border border-[#E8D6C0] rounded-xl p-4 text-xs text-[#3B2923] focus:outline-none"></textarea>
                            <button type="submit" class="bg-[#B85C38] hover:bg-[#9A4C2D] text-white font-semibold px-6 py-3 rounded-xl transition text-xs shadow-sm">Submit Comment</button>
                        </form>
                    </div>
                </div>
            </div>
        </article>`;
}

function renderAboutPage() {
    return `
        <div class="bg-[#E8D6C0]/20 py-12 border-b border-[#E8D6C0]">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
                <span class="text-xs font-semibold tracking-widest text-[#B85C38] uppercase">About Kitchmivo</span>
                <h1 class="text-4xl font-bold text-[#3B2923]">Discovering Smarter Ways to Live</h1>
                <p class="text-sm text-[#3B2923]/80">We cut through the noise of online marketplaces with honest, practical advice you can trust.</p>
            </div>
        </div>
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-[#3B2923]">
            <div class="bg-white rounded-3xl p-8 border border-[#E8D6C0] shadow-sm space-y-4">
                <h2 class="text-2xl font-bold">Our Mission</h2>
                <p class="text-sm leading-relaxed text-[#3B2923]/80">Kitchmivo was created because shopping online for home appliances and kitchen gadgets can be overwhelming. With countless options, sponsored promotions, and varying product quality, finding the right products isn't always easy.Our mission is to research, compare, and recommend practical, innovative, and useful products that can make everyday living simpler and more convenient.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                ${[
                    ['fa-shield-alt', 'Unbiased Testing', 'We focus on product features, build quality, usability, and everyday value to help readers make informed purchasing decisions.'],
                    ['fa-clock', 'Time-Saving Insights', 'Every guide is designed to provide clear, helpful information so you can spend less time researching and more time making confident decisions.'],
                    ['fa-handshake', 'Trusted Recommendations', 'We believe in transparency. Some of our links may be affiliate links, which means we may earn a commission at no additional cost to you. Our goal is to provide useful information and honest recommendations.']
                ].map(([icon, t, d]) => `
                    <div class="bg-white rounded-2xl p-6 border border-[#E8D6C0] text-center space-y-2">
                        <div class="w-12 h-12 rounded-full bg-[#E8D6C0] mx-auto flex items-center justify-center font-bold text-[#3B2923]"><i class="fas ${icon}"></i></div>
                        <h3 class="font-bold text-base">${t}</h3><p class="text-xs text-[#3B2923]/70">${d}</p>
                    </div>`).join('')}
            </div>
        </div>`;
}


function renderContactPage() {
    const field = "w-full bg-[#FAF7F2] border border-[#E8D6C0] rounded-xl px-4 py-3 text-xs text-[#3B2923] focus:outline-none focus:border-[#B85C38]";
    const label = "block text-xs font-semibold text-[#3B2923] uppercase mb-1";

    return `
        <div class="bg-[#E8D6C0]/20 py-12 border-b border-[#E8D6C0]">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
                <span class="text-xs font-semibold tracking-widest text-[#B85C38] uppercase">Get in Touch</span>

                <h1 class="text-4xl font-bold text-[#3B2923]">We'd Love to Hear From You!</h1>

                <p class="text-sm text-[#3B2923]/80">
                    Have a question, comment, suggestion, or feedback?
                    We'd love to hear what you think about Kitchmivo.
                </p>
            </div>
        </div>

        <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="bg-white border border-[#E8D6C0] rounded-2xl p-5">
                    <h2 class="font-bold text-[#3B2923] text-sm mb-2">Comments & Feedback</h2>
                    <p class="text-xs text-[#3B2923]/75">Share your thoughts and tell us how we can improve.</p>
                </div>

                <div class="bg-white border border-[#E8D6C0] rounded-2xl p-5">
                    <h2 class="font-bold text-[#3B2923] text-sm mb-2">Product Suggestions</h2>
                    <p class="text-xs text-[#3B2923]/75">Suggest kitchen gadgets or home products you'd like us to cover.</p>
                </div>

                <div class="bg-white border border-[#E8D6C0] rounded-2xl p-5">
                    <h2 class="font-bold text-[#3B2923] text-sm mb-2">Questions</h2>
                    <p class="text-xs text-[#3B2923]/75">Ask us about our articles, guides, or website.</p>
                </div>

                <div class="bg-white border border-[#E8D6C0] rounded-2xl p-5">
                    <h2 class="font-bold text-[#3B2923] text-sm mb-2">Report an Issue</h2>
                    <p class="text-xs text-[#3B2923]/75">Let us know about incorrect information or website problems.</p>
                </div>
            </div>

            <div class="bg-white rounded-3xl p-8 sm:p-10 border border-[#E8D6C0] shadow-sm">
                <h2 class="text-2xl font-bold text-[#3B2923] mb-2">Send Us a Message</h2>
                <p class="text-xs text-[#3B2923]/70 mb-7">
                    Fill out the form below. We'd appreciate hearing from you!
                </p>

                <form onsubmit="handleContactSubmit(event)" class="space-y-6">

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label for="contact-name" class="${label}">Your Name</label>
                            <input type="text" id="contact-name" required placeholder="Your name" class="${field}">
                        </div>

                        <div>
                            <label for="contact-email" class="${label}">Your Email</label>
                            <input type="email" id="contact-email" required placeholder="you@example.com" class="${field}">
                        </div>
                    </div>

                    <div>
                        <label for="contact-subject" class="${label}">Subject</label>
                        <input type="text" id="contact-subject" required placeholder="Feedback, Product Suggestion, Question..." class="${field}">
                    </div>

                    <div>
                        <label for="contact-message" class="${label}">Your Message</label>
                        <textarea id="contact-message" required rows="5" placeholder="Write your comments, feedback, questions, or suggestions here..." class="${field.replace('px-4 py-3', 'p-4')}"></textarea>
                    </div>

                    <button type="submit" class="w-full bg-[#B85C38] hover:bg-[#9A4C2D] text-white font-semibold py-3.5 rounded-xl transition shadow-md text-sm">
                        Send Message
                    </button>
                </form>
            </div>
        </div>`;
}


function renderReviewsPage() {
    return `
        <div class="bg-[#E8D6C0]/20 py-12 border-b border-[#E8D6C0]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
                <span class="text-xs font-semibold tracking-widest text-[#B85C38] uppercase">Kitchmivo Product Reviews</span>
                <h1 class="text-4xl font-bold text-[#3B2923]">All Verified Product Reviews</h1>
                <p class="text-sm text-[#3B2923]/80 max-w-xl mx-auto">Explore comprehensive evaluations of top home &amp; kitchen gadgets.</p>
            </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${db.products.map(prod => `
                    <div class="bg-white rounded-3xl shadow-sm hover:shadow-xl transition border border-[#E8D6C0] overflow-hidden flex flex-col justify-between">
                        <div>
                            <div class="relative h-60 overflow-hidden bg-[#FAF7F2]">
                                <img src="${prod.image}" alt="${esc(prod.name)}" loading="lazy" class="w-full h-full object-cover hover:scale-105 transition duration-300">
                                <span class="absolute top-4 left-4 bg-[#B85C38] text-white text-xs px-3 py-1 rounded-lg font-semibold">${prod.bestFor}</span>
                            </div>
                            <div class="p-6 space-y-3">
                                <h2 onclick="router('product', ${prod.id})" class="font-bold text-[#3B2923] text-lg hover:text-[#B85C38] cursor-pointer">${prod.name}</h2>
                                <p class="text-xs text-[#3B2923]/80">${prod.description}</p>
                                <div class="flex items-center text-xs font-medium text-[#3B2923]"><i class="fas fa-star text-amber-500 mr-1"></i> ${prod.rating}/5 &bull; ${prod.reviewsCount} Ratings</div>
                            </div>
                        </div>
                        <div class="p-6 pt-0 flex items-center justify-between border-t border-[#E8D6C0]/50 mt-4">
                            <span class="font-bold text-[#B85C38] text-base">${prod.priceRange}</span>
                            <div class="flex space-x-2">
                                <button onclick="router('product', ${prod.id})" class="bg-[#E8D6C0]/60 hover:bg-[#E8D6C0] text-[#3B2923] px-4 py-2 rounded-xl text-xs font-semibold transition">Review</button>
                                <a href="${prod.affiliateUrl}" target="_blank" rel="sponsored noopener" onclick="trackAffiliateClick(${prod.id})" class="bg-[#B85C38] hover:bg-[#9A4C2D] text-white px-4 py-2 rounded-xl text-xs font-semibold transition shadow-sm">Buy Now</a>
                            </div>
                        </div>
                    </div>`).join('')}
            </div>
        </div>`;
}


const LEGAL_PAGES = {
    privacy: {
        title: "Privacy Policy",
        body: `At Kitchmivo, your privacy is extremely important to us. This Privacy Policy explains what information we may collect and how we use it.

We may collect basic information such as your name and email address when you voluntarily contact us.

How We Use Your Information:
We use collected information to respond to questions, improve our website, understand visitor activity, and maintain website security.

Cookies:
Kitchmivo may use cookies and similar technologies to improve website functionality.

Third-Party Links:
Our website may contain links to third-party websites, including Amazon. These websites have their own privacy policies.

Affiliate Links:
Kitchmivo may participate in affiliate marketing programs, including Amazon Associates.

Children's Privacy:
Kitchmivo does not knowingly collect personal information from children.

Updates:
We may update this Privacy Policy from time to time.`

    },

    disclaimer: {
        title: "Affiliate Disclosure",
        body: `Kitchmivo is reader-supported. Some links on this website may be affiliate links. If you purchase through these links, we may earn a commission at no additional cost to you.

As an Amazon Associate I earn from qualifying purchases.

Our editorial recommendations aim to remain independent and focus on practical utility, product quality, and usefulness.

Your feedback matters to us! Feel free to contact us with questions, suggestions, or feedback.`
    },

    terms: {
        title: "Terms & Conditions",
        body: `Welcome to Kitchmivo! By accessing and using our website, you agree to follow these Terms & Conditions.

All content published on Kitchmivo is provided for informational and educational purposes regarding home and kitchen gadgets.

Kitchmivo may include links to third-party websites, including affiliate links. We are not responsible for the content, policies, or services of external websites.

We make reasonable efforts to keep information accurate and updated; however, we do not guarantee that all information is always complete or error-free.

All website content, including text, design, and original materials, belongs to Kitchmivo unless otherwise stated. Unauthorized copying or reproduction is not permitted.`
    }
};

function renderLegalPage(type) {
    const page = LEGAL_PAGES[type] || LEGAL_PAGES.privacy;

    return `
        <div class="bg-[#E8D6C0]/20 py-12 border-b border-[#E8D6C0]">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
                <span class="text-xs font-semibold tracking-widest text-[#B85C38] uppercase">
                    Legal Information
                </span>
                <h1 class="text-4xl font-bold text-[#3B2923]">${page.title}</h1>
            </div>
        </div>

        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 text-[#3B2923]">
            <div class="bg-white rounded-3xl p-8 border border-[#E8D6C0] shadow-sm space-y-4">
                <div class="text-sm leading-relaxed text-[#3B2923]/80 whitespace-pre-line">
                    ${page.body}
                </div>
                </p>
            </div>
        </div>
    `;
}

/* =========================================
   KITCHMIVO WISHLIST PAGE
========================================= */

function renderWishlistButton(product) {
    const saved = isWishlisted(product.id);

    return `
        <button
            type="button"
            onclick="toggleWishlist(${Number(product.id)})"
            aria-label="${saved ? 'Remove from wishlist' : 'Add to wishlist'}"
            title="${saved ? 'Remove from Wishlist' : 'Add to Wishlist'}"
            class="wishlist-heart w-10 h-10 rounded-full flex items-center justify-center
                   ${saved
                       ? 'bg-[#B85C38] text-white'
                       : 'bg-white text-[#B85C38] border border-[#E8D6C0]'}
                   hover:scale-110 transition shadow-sm">

            <i class="${saved ? 'fas' : 'far'} fa-heart text-lg"></i>
        </button>
    `;
}

function renderWishlistPage() {
    const products = getWishlistProducts();

    return `
        <section class="bg-[#E8D6C0]/20 py-12 border-b border-[#E8D6C0]">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

                <span class="text-xs font-semibold tracking-widest text-[#B85C38] uppercase">
                    Your Saved Collection
                </span>

                <h1 class="text-4xl font-bold text-[#3B2923] mt-2">
                    My Wishlist
                </h1>

                <p class="text-sm text-[#3B2923]/70 mt-3">
                    Keep your favourite home and kitchen gadgets in one place.
                </p>

                <p class="text-sm font-semibold text-[#B85C38] mt-3">
                    ${products.length} Saved ${products.length === 1 ? 'Product' : 'Products'}
                </p>

            </div>
        </section>

        <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

            ${products.length === 0 ? `
                <div class="text-center py-20 bg-white rounded-3xl border border-[#E8D6C0]">

                    <div class="w-20 h-20 rounded-full bg-[#E8D6C0]/40 mx-auto flex items-center justify-center">
                        <i class="far fa-heart text-4xl text-[#B85C38]"></i>
                    </div>

                    <h2 class="text-2xl font-bold text-[#3B2923] mt-6">
                        Your Wishlist is Empty
                    </h2>

                    <p class="text-sm text-[#3B2923]/70 mt-3">
                        You haven't saved any products yet.
                    </p>

                    <button
                        onclick="router('category', 'all')"
                        class="mt-6 bg-[#B85C38] hover:bg-[#9A4C2D] text-white px-6 py-3 rounded-xl font-semibold transition">
                        Explore Gadgets
                    </button>

                </div>
            ` : `

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    ${products.map(product => `
                        <div class="bg-white rounded-2xl shadow-sm hover:shadow-xl transition border border-[#E8D6C0] overflow-hidden">

                            <div class="relative h-60 overflow-hidden bg-[#FAF7F2]">

                                ${renderProductImage(product)}

                                <div class="absolute top-3 right-3">
                                    ${renderWishlistButton(product)}
                                </div>

                            </div>

                            <div class="p-6 space-y-3">

                                <span class="text-xs font-semibold text-[#B85C38]">
                                    ${esc(CATEGORY_NAMES[getProductCategory(product)] || 'Gadgets')}
                                </span>

                                <h2
                                    onclick="router('product', ${Number(product.id)})"
                                    class="font-bold text-lg text-[#3B2923] hover:text-[#B85C38] cursor-pointer">
                                    ${esc(product.name)}
                                </h2>

                                <p class="text-xs text-[#3B2923]/70 line-clamp-2">
                                    ${esc(product.description || '')}
                                </p>

                                <div class="flex justify-between items-center pt-3 border-t border-[#E8D6C0]/50">

                                    <span class="font-bold text-[#B85C38]">
                                        ${esc(product.priceRange || 'Check Price')}
                                    </span>

                                    <button
                                        onclick="router('product', ${Number(product.id)})"
                                        class="bg-[#E8D6C0]/60 hover:bg-[#E8D6C0] text-[#3B2923] px-4 py-2 rounded-lg text-xs font-semibold transition">
                                        View Review
                                    </button>

                                </div>

                                <button
                                    onclick="toggleWishlist(${Number(product.id)})"
                                    class="w-full border border-[#B85C38] text-[#B85C38] hover:bg-[#B85C38] hover:text-white py-2.5 rounded-xl text-xs font-semibold transition">
                                    <i class="fas fa-trash-alt mr-2"></i>
                                    Remove from Wishlist
                                </button>

                            </div>

                        </div>
                    `).join('')}

                </div>

            `}

        </section>
    `;
}
