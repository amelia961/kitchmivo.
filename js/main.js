/* Kitchmivo app core: router, SEO meta updates, shared event handlers, init. Loaded last. */

const SITE_NAME = 'Kitchmivo';
const SITE_URL = 'https://Kitchmivo.blog/';
const DEFAULT_DESC = 'Discover useful home and kitchen gadgets with honest reviews, buying guides and practical recommendations from Kitchmivo.';

/* ---- Router ---- */
function router(view, param = null, opts = {}) {
    db.currentView = view;
    db.currentParam = param;

    if (!opts.skipHash) {
        window.location.hash = param
            ? `${view}/${param}`
            : view;
    }

    renderView();

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function setMeta(title, desc) {
    document.title = title;
    const m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute('content', desc || DEFAULT_DESC);
    const og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', title);
}

function updateSEO() {
    const v = db.currentView, p = db.currentParam;
    if (v === 'product') {
        const prod = db.products.find(x => x.id == p);
        if (prod) return setMeta(`${prod.name} Review | Kitchmivo`, prod.description);
    }
    if (v === 'article') {
        const post = db.posts.find(x => x.id == p);
        if (post) return setMeta(`${post.seoTitle || post.title} | Kitchmivo`, post.metaDescription || post.excerpt);
    }
    if (v === 'category') return setMeta(`${CATEGORY_NAMES[p] || 'All Gadgets'} | Kitchmivo`, DEFAULT_DESC);
  const titles = {
    blog: 'Buying Guides & Expert Articles',
    reviews: 'All Product Reviews',
    about: 'About Us',
    contact: 'Contact Us',
    legal: (LEGAL_PAGES[p] || LEGAL_PAGES.privacy).title,
    wishlist: 'My Wishlist'
};

if (titles[v]) return setMeta(`${titles[v]} | Kitchmivo`, DEFAULT_DESC);
    setMeta(`${SITE_NAME} | Smart Gadgets & Reviews`, DEFAULT_DESC);
}

/* ---- Dynamic Article Schema ---- */

function updateArticleSchema() {
    const existing = document.getElementById('article-schema');

    if (existing) {
        existing.remove();
    }

    if (db.currentView !== 'article') return;

    const post = db.posts.find(p => p.id == db.currentParam);

    if (!post) return;

    const schema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.metaDescription || post.excerpt || DEFAULT_DESC,
        "author": {
            "@type": "Organization",
            "name": "Kitchmivo"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Kitchmivo"
        },
        "inLanguage": "en-US"
    };

    if (post.image && post.image.trim()) {
        schema.image = post.image;
    }

    const publishedDate = new Date(post.date);

    if (!isNaN(publishedDate.getTime())) {
        schema.datePublished = publishedDate.toISOString();
    }

    if (post.category) {
        schema.articleSection = post.category;
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'article-schema';
    script.textContent = JSON.stringify(schema);

    document.head.appendChild(script);
}

function renderView() {
    const container = document.getElementById('app-view');
    if (db.isAdminLoggedIn && db.currentView === 'admin') {
        document.title = 'Kitchmivo Admin';
        container.innerHTML = renderAdminDashboard();
        initAdminCharts();
        return;
    }
    const v = db.currentView, p = db.currentParam;
    const views = {
    home: renderHomepage,
    category: () => renderCategoryPage(p),
    product: () => renderProductPage(p),
    blog: renderBlogPage,
    article: () => renderArticlePage(p),
    about: renderAboutPage,
    contact: renderContactPage,
    reviews: renderReviewsPage,
    legal: () => renderLegalPage(p),
    wishlist: renderWishlistPage
};
    container.innerHTML = (views[v] || renderHomepage)();
updateWishlistCount();
updateSEO();
updateArticleSchema();
}
/* ---- Search ---- */
function toggleSearchModal() {
    const modal = document.getElementById('search-modal');
    modal.classList.toggle('hidden');
    if (!modal.classList.contains('hidden')) document.getElementById('live-search-input').focus();
}

function handleLiveSearch(query) {
    const container = document.getElementById('search-results-container');
    if (!query.trim()) {
        container.innerHTML = '<p class="text-sm text-[#3B2923]/60 text-center py-6">Start typing to find verified home &amp; kitchen recommendations.</p>';
        return;
    }
    const q = query.toLowerCase();
    const prods = db.products.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    const posts = publishedPosts().filter(p => p.title.toLowerCase().includes(q) || (p.tags || []).some(t => t.toLowerCase().includes(q)));
    if (!prods.length && !posts.length) {
        container.innerHTML = '<p class="text-sm text-[#3B2923]/60 text-center py-6">No matching gadgets or guides found.</p>';
        return;
    }
    container.innerHTML =
        prods.map(p => `
            <div onclick="toggleSearchModal(); router('product', ${p.id})" class="p-3 bg-[#FAF7F2] hover:bg-[#E8D6C0]/50 rounded-xl cursor-pointer flex items-center justify-between transition">
                <div class="flex items-center space-x-3"><img src="${p.image}" alt="${esc(p.name)}" class="w-10 h-10 rounded-lg object-cover"><div><h4 class="font-bold text-xs text-[#3B2923]">${p.name}</h4><span class="text-[10px] text-[#B85C38] font-semibold">${p.priceRange}</span></div></div>
                <i class="fas fa-arrow-right text-xs text-[#3B2923]/50"></i>
            </div>`).join('') +
        posts.map(post => `
            <div onclick="toggleSearchModal(); router('article', ${post.id})" class="p-3 bg-[#FAF7F2] hover:bg-[#E8D6C0]/50 rounded-xl cursor-pointer flex items-center justify-between transition">
                <div><span class="bg-[#B85C38] text-white text-[9px] px-2 py-0.5 rounded font-semibold">Article</span><h4 class="font-bold text-xs text-[#3B2923] mt-1">${esc(post.title)}</h4></div>
                <i class="fas fa-arrow-right text-xs text-[#3B2923]/50"></i>
            </div>`).join('');
}

function toggleMobileMenu() { document.getElementById('mobile-menu').classList.toggle('hidden'); }

/* ---- Public-site handlers ---- */
function handleCommentSubmit(e, postId) {
    e.preventDefault();
    const post = db.posts.find(p => p.id === postId);
    db.comments.push({
        id: Date.now(), postId,
        author: document.getElementById('comment-author').value.trim(),
        article: post ? post.title : '',
        text: document.getElementById('comment-text').value.trim(),
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
        status: 'Approved', reply: ''
    });
    if (post) post.commentsCount = (post.commentsCount || 0) + 1;
    saveDB();
    showToast('Comment submitted successfully!', 'success', 'Comment Posted');
    router('article', postId);
}

function handleContactSubmit(e) {
    e.preventDefault();
    db.feedback.push({
        id: Date.now(),
        name: document.getElementById('contact-name').value.trim(),
        email: document.getElementById('contact-email').value.trim(),
        type: document.getElementById('contact-subject').value.trim(),
        message: document.getElementById('contact-message').value.trim(),
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' })
    });
    saveDB();
    showToast('Message sent to Kitchmivo team successfully!', 'success', 'Message Sent');
    router('home');
}

function handleNewsletter(e) {
    e.preventDefault();

    const email = e.target.querySelector('input[type="email"]');

    if (!email || !email.value.trim()) return;

    showToast('Thank you for subscribing!', 'success', 'Subscribed!');

    e.target.reset();
}

function trackAffiliateClick() {
    db.analytics.affiliateClicks++;
    saveDB();
}

function filterCategoryBySort(value) {
    db.sort = value;
    renderView();
}

/* Copy text to clipboard (modern API first, legacy fallback for http / older browsers) */
function copyTextToClipboard(text) {
    const legacyCopy = () => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        return ok;
    };

    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).then(() => true, () => legacyCopy());
    }
    return Promise.resolve(legacyCopy());
}

function sharePost() {
    const url = location.href;
    copyTextToClipboard(url).then(ok => {
        if (ok) showToast('Link copied successfully!', 'success', 'Share');
        else showToast('Copy failed. Please copy the URL from your address bar.', 'error');
    });
}

let toastTimer;

/* Single notification system.
   showToast(message, type, title)
   - message: text shown in the popup
   - type:    'success' | 'error' | 'info' (optional; guessed from the message if omitted,
              so existing calls such as showToast('Could not save image.') still look right)
   - title:   optional heading (defaults to Success / Something went wrong / Please wait) */
function showToast(msg, type, title) {
    const toast = document.getElementById('toast-notification');
    const message = document.getElementById('toast-message');
    const heading = document.getElementById('toast-title');
    const icon = document.getElementById('toast-icon');

    // Prevent errors if toast elements are missing
    if (!toast || !message) {
        console.log('Kitchmivo Notification:', msg);
        return;
    }

    msg = String(msg == null ? '' : msg);

    if (type !== 'success' && type !== 'error' && type !== 'info') {
        if (/\.\.\.$/.test(msg)) type = 'info';
        else if (/could not|couldn't|failed|error|invalid|required|not found|storage|too large|please |must /i.test(msg)) type = 'error';
        else type = 'success';
    }

    const defaultTitles = { success: 'Success', error: 'Something went wrong', info: 'Please wait' };
    const icons = { success: '\u2713', error: '!', info: '\u2026' };

    message.textContent = msg;
    if (heading) heading.textContent = title || defaultTitles[type];

    if (icon) {
        icon.textContent = icons[type];
        icon.classList.remove('text-green-600', 'text-rose-600', 'text-[#B85C38]');
        icon.classList.add(type === 'error' ? 'text-rose-600' : type === 'info' ? 'text-[#B85C38]' : 'text-green-600');
    }

    toast.classList.remove('translate-y-32', 'opacity-0');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.add('translate-y-32', 'opacity-0');
    }, 3500);
}


/* ---- Init: single set of listeners ---- */

document.addEventListener('DOMContentLoaded', () => {

    // Safe event listener helper
    function bindEvent(id, event, handler) {
        const element = document.getElementById(id);

        if (element) {
            element.addEventListener(event, handler);
        }
    }

    // Navigation links
    document.addEventListener('click', e => {

        const link = e.target.closest('[data-route]');

        if (!link) return;

        e.preventDefault();

        router(
            link.dataset.route,
            link.dataset.param || null
        );

        const mobileMenu = document.getElementById('mobile-menu');

        if (mobileMenu) {
            mobileMenu.classList.add('hidden');
        }

    });

    // Search
    bindEvent('btn-search', 'click', toggleSearchModal);

    bindEvent('btn-search-close', 'click', toggleSearchModal);

    bindEvent('live-search-input', 'input', e => {
        handleLiveSearch(e.target.value);
    });

    // Mobile menu
    bindEvent('btn-mobile-menu', 'click', toggleMobileMenu);

    // Admin login button
    bindEvent('btn-admin-mobile', 'click', openAdminLoginModal);

    // Admin modal: delegated events
    // This also works if the modal is created dynamically.

    document.addEventListener('click', e => {

        if (e.target.closest('#btn-admin-close')) {
            closeAdminLoginModal();
        }

    });

    document.addEventListener('submit', e => {

        if (e.target.matches('#admin-login-form')) {
            handleAdminLogin(e);
        }

    });

    // Hidden admin shortcut: press Shift twice quickly

    let shiftCount = 0;
    let lastShift = 0;

    window.addEventListener('keydown', e => {

        if (e.key === 'Escape') {

            closeAdminLoginModal();

            const searchModal = document.getElementById('search-modal');

            if (searchModal) {
                searchModal.classList.add('hidden');
            }

        }

        if (e.key !== 'Shift') return;

        const now = Date.now();

        shiftCount = now - lastShift < 600
            ? shiftCount + 1
            : 1;

        if (shiftCount >= 2) {

            openAdminLoginModal();

            shiftCount = 0;

        }

        lastShift = now;

    });

    // Browser back/forward navigation

    window.addEventListener('hashchange', () => {

        const [view, param] = location.hash.slice(1).split('/');

        if (
           (view && view !== db.currentView) ||
String(param || '') !== String(db.currentParam || '')
        ) {

            router(
                view || 'home',
                param || null,
                { skipHash: true }
            );

        }

    });

    // Initial page rendering

    const [view, param] = location.hash.slice(1).split('/');

    router(
        view || 'home',
        param || null,
        { skipHash: true }
    );

});
