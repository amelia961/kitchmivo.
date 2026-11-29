
/* =========================================================
   KITCHMIVO ADMIN DASHBOARD
   Requires: data.js
   Features: Posts, Products, Media Library, Computer Image
   Upload, Image URL Upload, Comments, Feedback, Analytics,
   SEO and Admin Login.
========================================================= */

let activeAdminTab = 'overview';
let activePostEditId = null;
let adminCharts = [];

const ADMIN_TABS = [
    { id: 'overview', name: 'Overview', icon: 'fa-chart-pie' },
    { id: 'posts', name: 'Posts', icon: 'fa-file-lines' },
    { id: 'media', name: 'Media Library', icon: 'fa-images' },
    { id: 'products', name: 'Products', icon: 'fa-box' },
    { id: 'sales', name: 'Sales & Earnings', icon: 'fa-wallet' },
    { id: 'comments', name: 'Comments', icon: 'fa-comments' },
    { id: 'feedback', name: 'Feedback & Reviews', icon: 'fa-star-half-stroke' },
    { id: 'analytics', name: 'Analytics', icon: 'fa-chart-line' },
    { id: 'seo', name: 'SEO Management', icon: 'fa-magnifying-glass-chart' },
    { id: 'website', name: 'Website Management', icon: 'fa-globe' },
    { id: 'profile', name: 'Profile & Settings', icon: 'fa-gear' }
];

const A_INPUT = "w-full bg-[#FAF7F2] border border-[#E8D6C0] rounded-xl px-4 py-2.5 text-xs text-[#3B2923] focus:outline-none";
const A_LABEL = "block text-xs font-semibold text-[#3B2923] uppercase mb-1";
const A_BTN = "bg-[#B85C38] hover:bg-[#9A4C2D] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition shadow-sm";


/* =========================================================
   1. MEDIA LIBRARY AND IMAGE UPLOAD SYSTEM
========================================================= */

function ensureMediaLibrary() {
    if (!Array.isArray(db.media)) {
        db.media = [];
    }
}


// Generate unique image ID
function generateMediaId() {
    return Date.now() + Math.floor(Math.random() * 100000);
}


// Compress and convert computer images to WEBP
function compressAdminImage(file) {

    return new Promise((resolve, reject) => {

        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp'
        ];

        if (!file || !allowedTypes.includes(file.type)) {
            reject(new Error('Only JPG, PNG and WEBP images are supported.'));
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            reject(new Error('Image must be smaller than 10 MB.'));
            return;
        }

        const reader = new FileReader();

        reader.onerror = () => {
            reject(new Error('Could not read image.'));
        };

        reader.onload = () => {

            const img = new Image();

            img.onerror = () => {
                reject(new Error('Invalid image file.'));
            };

            img.onload = () => {

                const canvas = document.createElement('canvas');

                const maxDimension = 1400;

                const scale = Math.min(
                    1,
                    maxDimension / Math.max(img.width, img.height)
                );

                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);

                const ctx = canvas.getContext('2d');

                if (!ctx) {
                    reject(new Error('Image processing failed.'));
                    return;
                }

                ctx.drawImage(
                    img,
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );

                let quality = 0.85;

                let result = canvas.toDataURL('image/webp', quality);

                while (result.length > 1000000 && quality > 0.4) {
                    quality -= 0.1;
                    result = canvas.toDataURL('image/webp', quality);
                }

                if (result.length > 1000000) {
                    reject(new Error(
                        'Image is too large after compression. Choose a smaller image.'
                    ));
                    return;
                }

                resolve(result);
            };

            img.src = reader.result;
        };

        reader.readAsDataURL(file);
    });
}


// Upload image from computer
async function handleAdminImageUpload(event) {

    const input = event.target;
    const file = input.files[0];

    if (!file) return;

    try {

        ensureMediaLibrary();

        showToast('Uploading and optimizing image...');

        const imageData = await compressAdminImage(file);

        const image = {
            id: generateMediaId(),
            name: file.name,
            url: imageData,
            alt: file.name
                .replace(/\.[^/.]+$/, '')
                .replace(/[-_]/g, ' ')
        };

        db.media.unshift(image);

        try {
            saveDB();
        } catch (error) {

            db.media.shift();

            throw new Error(
                'Browser storage is full. Delete some images and try again.'
            );
        }

        showToast('Image uploaded successfully!');

        setAdminTab('media');

    } catch (error) {

        console.error('Image upload error:', error);

        showToast(error.message || 'Image upload failed.');

    } finally {

        input.value = '';
    }
}


// Preview computer image before uploading
function previewAdminImage(event) {

    const file = event.target.files[0];

    const preview = document.getElementById('admin-image-preview');

    if (!file || !preview) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {

        showToast('Please select JPG, PNG or WEBP.');

        event.target.value = '';

        preview.classList.add('hidden');

        return;
    }

    if (file.size > 10 * 1024 * 1024) {

        showToast('Image must be smaller than 10 MB.');

        event.target.value = '';

        preview.classList.add('hidden');

        return;
    }

    const reader = new FileReader();

    reader.onload = () => {

        preview.src = reader.result;

        preview.classList.remove('hidden');
    };

    reader.readAsDataURL(file);
}


// Upload selected computer image
async function uploadSelectedAdminImage() {

    const input = document.getElementById('admin-image-upload');

    if (!input || !input.files.length) {

        showToast('Please select an image first.');

        return;
    }

    await handleAdminImageUpload({
        target: input
    });
}


// Preview pasted image URL
function previewAdminImageURL() {

    const urlInput = document.getElementById('admin-image-url');

    const preview = document.getElementById('admin-url-preview');

    if (!urlInput || !preview) return;

    const url = urlInput.value.trim();

    if (!url) {

        preview.classList.add('hidden');

        return;
    }

    try {

        const parsed = new URL(url);

        if (!['http:', 'https:'].includes(parsed.protocol)) {
            throw new Error('Invalid URL');
        }

        preview.onload = () => {
            preview.classList.remove('hidden');
        };

        preview.onerror = () => {

            preview.classList.add('hidden');

            showToast('Image preview failed. Check the direct image URL.');
        };

        preview.src = url;

    } catch (error) {

        preview.classList.add('hidden');
    }
}


// Add image using a pasted image URL
function addImageFromURL() {

    ensureMediaLibrary();

    const nameInput = document.getElementById('admin-image-name');

    const urlInput = document.getElementById('admin-image-url');

    if (!nameInput || !urlInput) return;

    const name = nameInput.value.trim();

    const url = urlInput.value.trim();

    if (!name) {

        showToast('Please enter an image name.');

        nameInput.focus();

        return;
    }

    if (!url) {

        showToast('Please paste an image URL.');

        urlInput.focus();

        return;
    }

    let parsedURL;

    try {

        parsedURL = new URL(url);

        if (!['http:', 'https:'].includes(parsedURL.protocol)) {
            throw new Error('Invalid URL');
        }

    } catch (error) {

        showToast('Please enter a valid HTTP or HTTPS image URL.');

        return;
    }

    // Check whether the URL actually loads as an image
    const testImage = new Image();

    testImage.onload = () => {

        const image = {
            id: generateMediaId(),
            name: name,
            url: url,
            alt: name
        };

        db.media.unshift(image);

        try {

            saveDB();

            showToast('Image URL added successfully!');

            setAdminTab('media');

        } catch (error) {

            db.media.shift();

            showToast('Could not save image. Browser storage may be full.');
        }
    };

    testImage.onerror = () => {

        showToast(
            'This image URL could not be opened. Use a direct, publicly accessible image link.'
        );
    };

    testImage.src = url;
}


// Assign uploaded image to product
function assignImageToProduct(imageId, selectId) {

    const image = db.media.find(
        m => String(m.id) === String(imageId)
    );

    const select = document.getElementById(selectId);

    if (!image || !select || !select.value) {

        showToast('Please select a product.');

        return;
    }

    const product = db.products.find(
        p => String(p.id) === String(select.value)
    );

    if (!product) {

        showToast('Product not found.');

        return;
    }

    const previousImage = product.image;

    product.image = image.url;

    try {

        saveDB();

        showToast('Product image updated successfully!');

        setAdminTab('products');

    } catch (error) {

        product.image = previousImage;

        showToast('Could not save image. Browser storage may be full.');
    }
}


// Assign uploaded image to blog post
function assignImageToPost(imageId, selectId) {

    const image = db.media.find(
        m => String(m.id) === String(imageId)
    );

    const select = document.getElementById(selectId);

    if (!image || !select || !select.value) {

        showToast('Please select a blog post.');

        return;
    }

    const post = db.posts.find(
        p => String(p.id) === String(select.value)
    );

    if (!post) {

        showToast('Blog post not found.');

        return;
    }

    const previousImage = post.image;

    post.image = image.url;

    try {

        saveDB();

        showToast('Blog image updated successfully!');

        setAdminTab('posts');

    } catch (error) {

        post.image = previousImage;

        showToast('Could not save image. Browser storage may be full.');
    }
}


// Find where an image is still in use (products, posts/guides, inline article images)
function getMediaUsage(url) {

    const usage = { products: 0, posts: 0 };

    if (typeof url !== 'string' || !url.trim()) return usage;

    usage.products = (db.products || []).filter(
        p => p.image === url
    ).length;

    usage.posts = (db.posts || []).filter(
        p => p.image === url ||
            (typeof p.content === 'string' && p.content.includes(url))
    ).length;

    return usage;
}


// Delete image from the Media Library ONLY.
// Products, blog posts and guides keep their own copy of the image reference.
function deleteMediaImage(imageId) {

    const image = db.media.find(
        m => String(m.id) === String(imageId)
    );

    if (!image) return;

    const usage = getMediaUsage(image.url);

    let message = 'Remove this image from the Media Library?';

    if (usage.products || usage.posts) {

        const parts = [];

        if (usage.products) {
            parts.push(`${usage.products} product${usage.products > 1 ? 's' : ''}`);
        }

        if (usage.posts) {
            parts.push(`${usage.posts} post${usage.posts > 1 ? 's' : ''}/guide${usage.posts > 1 ? 's' : ''}`);
        }

        message += `\n\nThis image is still used by ${parts.join(' and ')}. ` +
            'Those pages will keep their image. Only the Media Library entry is removed.';
    }

    if (!confirm(message)) return;

    const previousMedia = [...db.media];

    // Only the library entry is removed. db.products and db.posts are not touched.
    db.media = db.media.filter(
        m => String(m.id) !== String(imageId)
    );

    try {

        saveDB();

        showToast(
            usage.products || usage.posts
                ? 'Removed from Media Library. Pages using it keep their image.'
                : 'Image removed from Media Library.'
        );

        setAdminTab('media');

    } catch (error) {

        db.media = previousMedia;

        showToast('Could not delete image. Storage error.');
    }
}


/* =========================================================
   2. ADMIN DASHBOARD
========================================================= */

function renderAdminDashboard() {

    return `
        <div class="flex h-screen bg-[#FAF7F2] overflow-hidden">

            <aside class="w-64 bg-[#3B2923] text-white flex flex-col border-r border-[#E8D6C0]/20">

                <div class="p-6 border-b border-white/10 flex items-center justify-between">

                    <div>
                        <span class="text-lg font-bold tracking-tight block">
                            Kitchmivo
                        </span>

                        <span class="text-[10px] text-[#E8D6C0] uppercase tracking-widest">
                            Admin Dashboard
                        </span>
                    </div>

                    <button
                        onclick="router('home')"
                        class="text-xs bg-white/10 hover:bg-[#B85C38] px-2.5 py-1 rounded transition"
                        title="Back to Public Site">
                        Exit
                    </button>

                </div>

                <nav class="flex-grow p-4 space-y-1 overflow-y-auto custom-scrollbar text-xs font-medium">

                    ${ADMIN_TABS.map(tab => `

                        <button
                            onclick="setAdminTab('${tab.id}')"
                            class="w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition ${
                                activeAdminTab === tab.id
                                ? 'bg-[#B85C38] text-white font-bold shadow-md'
                                : 'text-[#FAF7F2]/80 hover:bg-white/10 hover:text-white'
                            }">

                            <i class="fas ${tab.icon} w-5"></i>

                            <span>${tab.name}</span>

                        </button>

                    `).join('')}

                </nav>

                <div class="p-4 border-t border-white/10">

                    <button
                        onclick="handleAdminLogout()"
                        class="w-full bg-red-600/80 hover:bg-red-600 text-white font-semibold py-2.5 rounded-xl transition text-xs flex items-center justify-center space-x-2">

                        <i class="fas fa-right-from-bracket"></i>

                        <span>Secure Logout</span>

                    </button>

                </div>

            </aside>

            <main class="flex-grow overflow-y-auto p-8 custom-scrollbar">

                ${renderAdminTabContent()}

            </main>

        </div>
    `;
}


function setAdminTab(tabId) {

    activeAdminTab = tabId;

    renderView();
}


function adminHeader(title, sub, action) {

    return `
        <div class="flex flex-wrap justify-between items-center gap-4">

            <div>

                <h1 class="text-2xl font-bold text-[#3B2923]">
                    ${title}
                </h1>

                <p class="text-xs text-[#3B2923]/70">
                    ${sub}
                </p>

            </div>

            ${action || ''}

        </div>
    `;
}


function tableShell(heads, rows) {

    return `
        <div class="bg-white rounded-3xl border border-[#E8D6C0] overflow-x-auto shadow-sm">

            <table class="w-full text-left text-xs">

                <thead class="bg-[#3B2923] text-white">

                    <tr>
                        ${heads.map(h => `
                            <th class="p-4">${h}</th>
                        `).join('')}
                    </tr>

                </thead>

                <tbody class="divide-y divide-[#E8D6C0]/60">

                    ${rows}

                </tbody>

            </table>

        </div>
    `;
}


function statCard(label, value, note, noteClass) {

    return `
        <div class="bg-white p-6 rounded-2xl border border-[#E8D6C0] shadow-sm">

            <span class="text-xs text-[#3B2923]/60 uppercase font-semibold">
                ${label}
            </span>

            <h3 class="text-3xl font-bold text-[#3B2923] mt-2">
                ${value}
            </h3>

            ${note ? `
                <span class="text-xs ${noteClass || 'text-emerald-600'} mt-1 block">
                    ${note}
                </span>
            ` : ''}

        </div>
    `;
}


/* =========================================================
   3. ADMIN TAB CONTENT
========================================================= */

function renderAdminTabContent() {

    ensureMediaLibrary();

    const a = db.analytics;

    switch (activeAdminTab) {
        case 'post-editor':
            return renderPostEditor();
  /* OVERVIEW */

case 'overview':

    return `
        <div class="space-y-8">

            ${adminHeader(
                'Dashboard Overview',
                'Performance and statistics for Kitchmivo.',
                `<button onclick="setAdminTab('posts')" class="${A_BTN}">
                    + Create New Post
                </button>`
            )}

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

    ${statCard(
        'Total Products',
        db.products.length,
        'Products uploaded to Kitchmivo',
        'text-[#B85C38]'
    )}

    ${statCard(
        'Published Posts',
        publishedPosts().length,
        'Live on Public Blog',
        'text-[#B85C38]'
    )}

             </div>
    `;


        /* POSTS */

        case 'posts':

            return `
                <div class="space-y-6">

                    ${adminHeader(
                        'Posts Management',
                        'Create, edit, or publish articles on your public blog.',
                        `<button onclick="openNewPostModal()" class="${A_BTN}">
                            + Add New Post
                        </button>`
                    )}

                    ${tableShell(
                        ['Title', 'Category', 'Author', 'Date', 'Status', 'Actions'],

                        db.posts.map(p => `

                            <tr class="hover:bg-[#FAF7F2] transition">

                                <td class="p-4 font-bold text-[#3B2923] max-w-xs truncate">
                                    ${esc(p.title)}
                                </td>

                                <td class="p-4 text-[#3B2923]/80">
                                    ${esc(p.category)}
                                </td>

                                <td class="p-4 text-[#3B2923]/80">
                                    ${esc(p.author)}
                                </td>

                                <td class="p-4 text-[#3B2923]/60">
                                    ${esc(p.date)}
                                </td>

                                <td class="p-4">

                                    <span class="${
                                        p.published === false
                                        ? 'bg-amber-100 text-amber-800'
                                        : 'bg-emerald-100 text-emerald-800'
                                    } px-2 py-0.5 rounded font-semibold">

                                        ${p.published === false ? 'Draft' : 'Published'}

                                    </span>

                                </td>

                                <td class="p-4">

                                    <div class="flex flex-wrap gap-2">

                                        <button
    onclick="adminEditPost(${Number(p.id)})"
    class="bg-[#B85C38] text-white px-3 py-1.5 rounded-lg font-semibold">
    <i class="fas fa-pen mr-1"></i>
    Edit Post
</button>

                                        <button
                                            onclick="togglePublish(${p.id})"
                                            class="bg-[#E8D6C0]/60 text-[#3B2923] px-3 py-1.5 rounded-lg font-semibold">
                                            ${p.published === false ? 'Publish' : 'Unpublish'}
                                        </button>

                                        <button
                                            onclick="deletePost(${p.id})"
                                            class="bg-rose-100 text-rose-800 px-3 py-1.5 rounded-lg font-semibold">
                                            Delete
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        `).join('')
                    )}

                    <div id="quick-post-creator"
                        class="bg-white rounded-3xl p-6 border border-[#E8D6C0] shadow-sm space-y-4">

                        <h3 class="text-lg font-bold text-[#3B2923]">
                            <i class="fas fa-pen-nib text-[#B85C38] mr-2"></i>
                            Quick Post Creator
                        </h3>

                        <form onsubmit="handleCreatePost(event)" class="space-y-4">

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">

    <div>
        <label class="${A_LABEL}">SEO Title</label>
        <input
            type="text"
            id="new-post-seotitle"
            class="${A_INPUT}">
    </div>

    <div>
        <label class="${A_LABEL}">Meta Description</label>
        <textarea
            id="new-post-meta"
            rows="3"
            placeholder="Write an SEO meta description..."
            class="${A_INPUT}"></textarea>
    </div>

</div>

<div>
    <label class="${A_LABEL}">Short Excerpt</label>
    <textarea
        id="new-post-excerpt"
        required
        rows="2"
        placeholder="Brief summary..."
        class="${A_INPUT}"></textarea>
</div>

<div>
    <label class="${A_LABEL}">Full Article HTML Content</label>
    <textarea
        id="new-post-content"
        required
        rows="6"
        placeholder="<h2>Heading</h2><p>Article content...</p>"
        class="${A_INPUT} font-mono"></textarea>
</div>

                                <div>
                                    <label class="${A_LABEL}">Article Title</label>

                                    <input
                                        type="text"
                                        id="new-post-title"
                                        required
                                        placeholder="Enter article title"
                                        class="${A_INPUT}">
                                </div>

                                <div>
                                    <label class="${A_LABEL}">Category</label>

                                    <select id="new-post-cat" class="${A_INPUT}">
                                        <option>Kitchen Gadgets</option>
                                        <option>Home Gadgets</option>
                                        <option>Smart Home</option>
                                        <option>Cleaning Gadgets</option>
                                        <option>Cooking Tools</option>
                                        <option>Storage & Organization</option>
                                    </select>
                                </div>

                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

                                <div>
                                    <label class="${A_LABEL}">Author Name</label>

                                    <input
                                        type="text"
                                        id="new-post-author"
                                        required
                                        value="Kitchmivo Editor"
                                        class="${A_INPUT}">
                                </div>

                                <div>
                                    <label class="${A_LABEL}">Featured Image</label>

                                    <select id="new-post-media" class="${A_INPUT}">

                                        <option value="">No Featured Image</option>

                                        ${db.media.map(m => `
                                            <option value="${m.id}">
                                                ${esc(m.name)}
                                            </option>
                                        `).join('')}

                                    </select>

                                    <p class="text-[10px] text-[#3B2923]/60 mt-2">
                                        Upload or add images in Media Library first.
                                    </p>
                                </div>

                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

                                <div>
                                    <label class="${A_LABEL}">Tags (comma separated)</label>

                                    <input
                                        type="text"
                                        id="new-post-tags"
                                        placeholder="air fryer, kitchen"
                                        class="${A_INPUT}">
                                </div>

                                <div>
                                    <label class="${A_LABEL}">Focus Keyword</label>

                                    <input
                                        type="text"
                                        id="new-post-keyword"
                                        placeholder="Best Kitchen Gadgets"
                                        class="${A_INPUT}">
                                </div>

                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

                                <div>
                                    <label class="${A_LABEL}">SEO Title</label>

                                    <input
                                        type="text"
                                        id="new-post-seotitle"
                                        class="${A_INPUT}">
                                </div>

                                <div>
                                    <div>
    <label class="${A_LABEL}">Meta Description</label>
    <textarea
        id="new-post-meta"
        rows="3"
        placeholder="Write an SEO meta description..."
        class="${A_INPUT}"></textarea>
</div>


                                 
                            <div>
                                <label class="${A_LABEL}">Short Excerpt</label>

                                <textarea
                                    id="new-post-excerpt"
                                    required
                                    rows="2"
                                    placeholder="Brief summary..."
                                    class="${A_INPUT}"></textarea>
                            

                            <div>
                                <label class="${A_LABEL}">Full Article HTML Content</label>

                                <textarea
                                    id="new-post-content"
                                    required
                                    rows="6"
                                    placeholder="<h2>Heading</h2><p>Article content...</p>"
                                    class="${A_INPUT} font-mono"></textarea>
                            </div>

                            <label class="flex items-center space-x-2 text-xs text-[#3B2923]">
                                <input type="checkbox" id="new-post-publish" checked>
                                <span>Publish immediately</span>
                            </label>

                            <button type="submit" class="${A_BTN} px-6 py-3">
                                Save Post
                            </button>

                        </form>

                    </div>

                </div>
            `;


        /* MEDIA LIBRARY */

        case 'media':

            return `
                <div class="space-y-6">

                    ${adminHeader(
                        'Media Library',
                        'Upload images from your computer or add image links.'
                    )}

                    <!-- COMPUTER UPLOAD -->

                    <div class="bg-white rounded-3xl p-6 border border-[#E8D6C0] shadow-sm space-y-4">

                        <h3 class="text-base font-bold text-[#3B2923]">
                            <i class="fas fa-computer text-[#B85C38] mr-2"></i>
                            Upload Image From Computer
                        </h3>

                        <p class="text-xs text-[#3B2923]/70">
                            Select an image from your laptop or computer.
                        </p>

                        <input
                            type="file"
                            id="admin-image-upload"
                            accept="image/jpeg,image/png,image/webp"
                            onchange="previewAdminImage(event)"
                            class="${A_INPUT}">

                        <img
                            id="admin-image-preview"
                            class="hidden w-full max-w-xs h-48 object-contain rounded-xl bg-[#FAF7F2] border border-[#E8D6C0]"
                            alt="Selected image preview">

                        <button
                            type="button"
                            onclick="uploadSelectedAdminImage()"
                            class="${A_BTN}">

                            <i class="fas fa-cloud-arrow-up mr-2"></i>
                            Upload Selected Image

                        </button>

                        <p class="text-[10px] text-[#3B2923]/60">
                            JPG, PNG and WEBP supported. Maximum original size: 10 MB.
                        </p>

                    </div>


                    <!-- IMAGE URL UPLOAD -->

                    <div class="bg-white rounded-3xl p-6 border border-[#E8D6C0] shadow-sm space-y-4">

                        <h3 class="text-base font-bold text-[#3B2923]">
                            <i class="fas fa-link text-[#B85C38] mr-2"></i>
                            Add Image Using URL
                        </h3>

                        <p class="text-xs text-[#3B2923]/70">
                            Paste a direct image link below to add an image to your Media Library.
                        </p>

                        <div>

                            <label class="${A_LABEL}">
                                Image Name
                            </label>

                            <input
                                type="text"
                                id="admin-image-name"
                                placeholder="Example: Kitchen Food Scale"
                                class="${A_INPUT}">

                        </div>

                        <div>

                            <label class="${A_LABEL}">
                                Paste Image URL
                            </label>

                            <input
                                type="url"
                                id="admin-image-url"
                                placeholder="https://example.com/image.jpg"
                                oninput="previewAdminImageURL()"
                                class="${A_INPUT}">

                        </div>

                        <img
                            id="admin-url-preview"
                            class="hidden w-full max-w-xs h-48 object-contain rounded-xl bg-[#FAF7F2] border border-[#E8D6C0]"
                            alt="Image URL preview">

                        <button
                            type="button"
                            onclick="addImageFromURL()"
                            class="${A_BTN}">

                            <i class="fas fa-plus mr-2"></i>
                            Add Image URL

                        </button>

                        <p class="text-[10px] text-[#3B2923]/60">
                            Use a direct, publicly accessible image URL, not a webpage link.
                        </p>

                    </div>


                    <!-- MEDIA INFORMATION -->

                    <div class="bg-white p-5 rounded-2xl border border-[#E8D6C0]">

                        <h3 class="font-bold text-[#3B2923] text-sm mb-2">
                            <i class="fas fa-circle-info text-[#B85C38] mr-2"></i>
                            How to use Media Library
                        </h3>

                        <p class="text-xs text-[#3B2923]/70">
                            Add an image from your computer or paste an image URL.
                            Then assign it to any product or blog post.
                            Changes are saved automatically.
                        </p>

                    </div>


                    <!-- IMAGE COLLECTION -->

                    <div class="flex justify-between items-center">

                        <h3 class="text-sm font-bold text-[#3B2923]">
                            Uploaded Images
                        </h3>

                        <span class="text-xs text-[#3B2923]/60">
                            ${db.media.length} Images
                        </span>

                    </div>

                    ${
                        db.media.length === 0

                        ? `

                            <div class="bg-white rounded-3xl p-12 text-center border border-dashed border-[#E8D6C0]">

                                <i class="fas fa-images text-4xl text-[#B85C38] mb-4"></i>

                                <h3 class="font-bold text-[#3B2923]">
                                    Your Media Library is Empty
                                </h3>

                                <p class="text-xs text-[#3B2923]/60 mt-2">
                                    Upload your first image from your computer or paste an image URL.
                                </p>

                            </div>

                        `

                        : `

                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

                                ${db.media.map((m, index) => {

                                    const productSelectId = `media-product-${index}`;

                                    const postSelectId = `media-post-${index}`;

                                    return `

                                        <div class="bg-white rounded-2xl p-4 border border-[#E8D6C0] shadow-sm space-y-3">

                                            <img
                                                src="${esc(m.url)}"
                                                alt="${esc(m.alt || m.name)}"
                                                class="w-full h-40 object-contain bg-[#FAF7F2] rounded-xl"
                                                loading="lazy">

                                            <div>

                                                <p class="text-xs font-bold text-[#3B2923] truncate">
                                                    ${esc(m.name)}
                                                </p>

                                                <p class="text-[10px] text-[#3B2923]/60">
                                                    ${esc(m.alt || '')}
                                                </p>

                                            </div>

                                            <div class="border-t border-[#E8D6C0] pt-3 space-y-2">

                                                <label class="${A_LABEL}">
                                                    Assign to Product
                                                </label>

                                                <select id="${productSelectId}" class="${A_INPUT}">

                                                    <option value="">
                                                        Select Product
                                                    </option>

                                                    ${db.products.map(p => `
                                                        <option value="${p.id}">
                                                            ${esc(p.name)}
                                                        </option>
                                                    `).join('')}

                                                </select>

                                                <button
                                                    onclick="assignImageToProduct('${m.id}', '${productSelectId}')"
                                                    class="${A_BTN} w-full">

                                                    Use for Product

                                                </button>

                                                <label class="${A_LABEL} mt-3">
                                                    Assign to Blog Post
                                                </label>

                                                <select id="${postSelectId}" class="${A_INPUT}">

                                                    <option value="">
                                                        Select Blog Post
                                                    </option>

                                                    ${db.posts.map(p => `
                                                        <option value="${p.id}">
                                                            ${esc(p.title)}
                                                        </option>
                                                    `).join('')}

                                                </select>

                                                <button
                                                    onclick="assignImageToPost('${m.id}', '${postSelectId}')"
                                                    class="${A_BTN} w-full">

                                                    Use for Blog Post

                                                </button>

                                                <button
                                                    onclick="deleteMediaImage('${m.id}')"
                                                    class="w-full bg-rose-100 text-rose-800 px-4 py-2.5 rounded-xl text-xs font-semibold hover:bg-rose-200">

                                                    <i class="fas fa-trash mr-1"></i>
                                                    Delete Image

                                                </button>

                                            </div>

                                        </div>

                                    `;

                                }).join('')}

                            </div>

                        `
                    }

                </div>
            `;


        /* PRODUCTS */

       case 'products':
        

    return `
        <div class="space-y-6">

            ${adminHeader(
                'Products Management',
                'Add, edit and manage your Kitchmivo products.',
                `
                    <button onclick="setAdminTab('media')"
                        class="${A_BTN}">
                        <i class="fas fa-images mr-1"></i>
                        Manage Images
                    </button>
                `
            )}

           <!-- ADD PRODUCT FORM -->
<div class="bg-white rounded-2xl border border-[#E8D6C0] p-6">

    <h3 class="text-xl font-bold text-[#3B2923] mb-5">
        <i class="fas fa-plus-circle text-[#B85C38] mr-2"></i>
        Add New Product
    </h3>

    <form onsubmit="handleAdminAddProduct(event)"
        class="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div>
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Product Name *
            </label>
            <input
                name="name"
                type="text"
                required
                placeholder="Enter product name"
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] placeholder-[#3B2923]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]">
        </div>

        <div>
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Category *
            </label>
            <select
                name="category"
                required
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]">
                <option value="">Select Category</option>
                <option value="kitchen">Kitchen Gadgets</option>
                <option value="home">Home Gadgets</option>
                <option value="smarthome">Smart Home Gadgets</option>
                <option value="cleaning">Cleaning Gadgets</option>
                <option value="cooking">Cooking Tools</option>
                <option value="storage">Storage & Organization</option>
            </select>
        </div>

        <div>
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Best For
            </label>
            <input
                name="bestFor"
                type="text"
                placeholder="Who is this product best for?"
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] placeholder-[#3B2923]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]">
        </div>

        <div>
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Key Feature
            </label>
            <input
                name="keyFeature"
                type="text"
                placeholder="Main product feature"
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] placeholder-[#3B2923]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]">
        </div>

        <div>
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Price Range
            </label>
            <input
                name="priceRange"
                type="text"
                placeholder="e.g. Check Amazon"
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] placeholder-[#3B2923]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]">
        </div>

        <div>
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Price (Optional)
            </label>
            <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                placeholder="Enter price"
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] placeholder-[#3B2923]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]">
        </div>

        <div>
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Rating (Optional)
            </label>
            <input
                name="rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                placeholder="e.g. 4.5"
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] placeholder-[#3B2923]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]">
        </div>

        <div>
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Reviews Count
            </label>
            <input
                name="reviewsCount"
                type="number"
                min="0"
                placeholder="Enter review count"
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] placeholder-[#3B2923]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]">
        </div>

        <div class="md:col-span-2">
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Image URL (Optional)
            </label>

            <input
                name="image"
                type="url"
                placeholder="Paste an image URL or leave blank"
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] placeholder-[#3B2923]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]">

            <p class="text-sm text-gray-500 mt-2">
                Computer se image upload karne ke liye product add karne ke baad
                Manage Images par click karo.
            </p>
        </div>

        <div class="md:col-span-2">
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Amazon Affiliate URL
            </label>

            <input
                name="affiliateUrl"
                type="url"
                placeholder="Paste your affiliate link when available"
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] placeholder-[#3B2923]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]">
        </div>

        <div class="md:col-span-2">
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Description
            </label>

            <textarea
                name="description"
                rows="3"
                placeholder="Write a product description..."
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] placeholder-[#3B2923]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]"></textarea>
        </div>

        <div class="md:col-span-2">
            <label class="block font-semibold mb-2 text-[#3B2923]">
                Verdict
            </label>

            <textarea
                name="verdict"
                rows="2"
                placeholder="Your final product verdict..."
                class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] placeholder-[#3B2923]/50 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]"></textarea>
        </div>

<!-- MAIN ADVANTAGES -->
<div class="md:col-span-2">
    <label class="block font-semibold mb-2 text-[#3B2923]">
        Main Advantages
    </label>

    <textarea
        name="pros"
        rows="4"
        placeholder="Enter one advantage per line&#10;Example:&#10;Easy to use&#10;Compact design&#10;Fast results"
        class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]"
    ></textarea>

    <p class="text-xs text-gray-500 mt-2">
        Enter each advantage on a separate line.
    </p>
</div>

<!-- LIMITATIONS -->
<div class="md:col-span-2">
    <label class="block font-semibold mb-2 text-[#3B2923]">
        Limitations
    </label>

    <textarea
        name="cons"
        rows="4"
        placeholder="Enter one limitation per line&#10;Example:&#10;Higher price&#10;Needs regular cleaning&#10;Limited capacity"
        class="w-full border border-[#E8D6C0] bg-[#FAF7F2] text-[#3B2923] rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#B85C38]"
    ></textarea>

    <p class="text-xs text-gray-500 mt-2">
        Enter each limitation on a separate line.
    </p>
</div>

        <div class="md:col-span-2">
            <button
                type="submit"
                class="bg-[#B85C38] text-white px-6 py-3 rounded-lg font-bold hover:opacity-90">

                <i class="fas fa-plus mr-2"></i>
                Add Product

            </button>
        </div>

    </form>
</div>

            <!-- PRODUCTS TABLE -->
            ${tableShell(
                ['Image', 'Product Name', 'Category', 'Price Range', 'Rating', 'Actions'],

                db.products.map(p => `
                    <tr class="hover:bg-[#FAF7F2] transition">

                        <td class="p-3">
                            ${
                                p.image
                                ? `<img src="${esc(p.image)}"
                                    class="w-14 h-14 object-contain rounded-lg bg-[#FAF7F2]"
                                    alt="${esc(p.name)}">`
                                : `<div class="w-14 h-14 bg-[#FAF7F2] rounded-lg flex items-center justify-center">
                                    <i class="fas fa-image text-[#B85C38]"></i>
                                   </div>`
                            }
                        </td>

                        <td class="p-4 font-bold text-[#3B2923]">
                            ${esc(p.name)}
                        </td>

                        <td class="p-4 text-[#3B2923]/80">
                            ${esc(p.category)}
                        </td>

                        <td class="p-4 text-[#B85C38] font-bold">
                            ${esc(p.priceRange || 'Check Amazon')}
                        </td>

                        <td class="p-4 text-[#3B2923]">
                            ${p.rating ?? 'N/A'}
                        </td>

                        <td class="p-4">
                            <div class="flex flex-wrap gap-2">

                                <button onclick="adminEditProduct(${Number(p.id)})"
                                    class="bg-[#E8D6C0] text-[#3B2923] px-3 py-2 rounded-lg font-semibold">
                                    Edit
                                </button>

                                <button onclick="adminDeleteProduct(${Number(p.id)})"
                                    class="bg-red-100 text-red-700 px-3 py-2 rounded-lg font-semibold">
                                    Delete
                                </button>

                                <button onclick="router('product', ${Number(p.id)})"
                                    class="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg font-semibold">
                                    View
                                </button>

                            </div>
                        </td>

                    </tr>
                `).join('')
            )}

        </div>
    `;

        case 'sales':

            return `
                <div class="space-y-6">

                    ${adminHeader(
                        'Sales & Affiliate Earnings',
                        'Track your affiliate clicks and performance.'
                    )}

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

    ${statCard(
        'Total Products',
        db.products.length
    )}

    ${statCard(
        'Published Posts',
        publishedPosts().length
    )}

</div>

                </div>
            `;


        /* COMMENTS */

        case 'comments':

            return `
                <div class="space-y-6">

                    ${adminHeader(
                        'Comments Management',
                        'Read, reply and moderate reader comments.'
                    )}

                    <div class="space-y-4">

                        ${db.comments.map(c => `

                            <div class="bg-white p-6 rounded-2xl border border-[#E8D6C0] shadow-sm space-y-3">

                                <div class="flex justify-between items-center">

                                    <div>

                                        <span class="font-bold text-[#3B2923] text-sm">
                                            ${esc(c.author)}
                                        </span>

                                        <span class="text-xs text-[#3B2923]/60 ml-2">
                                            on article: ${esc(c.article)}
                                        </span>

                                    </div>

                                    <span class="bg-emerald-100 text-emerald-800 text-[10px] px-2.5 py-1 rounded-full font-semibold">
                                        ${esc(c.status)}
                                    </span>

                                </div>

                                <p class="text-xs text-[#3B2923]/80">
                                    ${esc(c.text)}
                                </p>

                                <div class="pt-2 border-t border-[#E8D6C0]/50 flex flex-wrap gap-2">

                                    <input
                                        type="text"
                                        id="admin-reply-${c.id}"
                                        placeholder="Type reply as Kitchmivo Editor..."
                                        value="${esc(c.reply || '')}"
                                        class="flex-grow ${A_INPUT}">

                                    <button
                                        onclick="saveCommentReply(${c.id})"
                                        class="${A_BTN}">
                                        Reply
                                    </button>

                                    <button
                                        onclick="deleteComment(${c.id})"
                                        class="bg-rose-100 text-rose-800 px-4 py-2 rounded-xl text-xs font-semibold hover:bg-rose-200">
                                        Delete
                                    </button>

                                </div>

                            </div>

                        `).join('')}

                    </div>

                </div>
            `;


        /* FEEDBACK */

        case 'feedback':

            return `
                <div class="space-y-6">

                    ${adminHeader(
                        'Feedback & Product Requests',
                        'Discover what readers want reviewed next.'
                    )}

                    <div class="space-y-4">

                        ${db.feedback.map(f => `

                            <div class="bg-white p-6 rounded-2xl border border-[#E8D6C0] shadow-sm space-y-2">

                                <div class="flex justify-between items-center">

                                    <span class="font-bold text-[#3B2923] text-sm">
                                        ${esc(f.name)} (${esc(f.email)})
                                    </span>

                                    <span class="bg-[#E8D6C0]/60 text-[#3B2923] text-[10px] px-2.5 py-1 rounded-full font-semibold">
                                        ${esc(f.type)}
                                    </span>

                                </div>

                                <p class="text-xs text-[#3B2923]/80">
                                    ${esc(f.message)}
                                </p>

                                <span class="text-[10px] text-[#3B2923]/50 block">
                                    ${esc(f.date)}
                                </span>

                            </div>

                        `).join('')}

                    </div>

                </div>
            `;


        /* ANALYTICS */

        case 'analytics':

            return `
                <div class="space-y-6">

                    ${adminHeader(
                        'Traffic & Analytics',
                        'Sample analytics data. Connect Google Analytics 4 for live reporting.'
                    )}

                    <div class="bg-white p-8 rounded-3xl border border-[#E8D6C0] shadow-sm">

                        <h3 class="text-base font-bold text-[#3B2923] mb-6">
                            Monthly Unique Visitors Trend
                        </h3>

                        <canvas id="analyticsMonthlyChart" height="120"></canvas>

                    </div>

                </div>
            `;


        /* SEO */

        case 'seo':

            return `
                <div class="space-y-6">

                    ${adminHeader(
                        'SEO Management & Audit',
                        'Focus keywords, meta tags and technical SEO health.'
                    )}

                    <div class="bg-white p-6 rounded-3xl border border-[#E8D6C0] shadow-sm space-y-4">

                        <div class="flex items-center space-x-3 text-emerald-700 bg-emerald-50 p-4 rounded-2xl border border-emerald-200 text-xs font-semibold">

                            <i class="fas fa-check-circle text-base"></i>

                            <span>
                                Review your titles, meta descriptions, robots.txt and sitemap.xml.
                            </span>

                        </div>

                        ${tableShell(
                            ['Post Title', 'Focus Keyword', 'SEO Title', 'Slug', 'Status'],

                            db.posts.map(p => `

                                <tr class="hover:bg-[#FAF7F2] transition">

                                    <td class="p-4 font-bold text-[#3B2923]">
                                        ${esc(p.title)}
                                    </td>

                                    <td class="p-4 text-[#B85C38] font-semibold">
                                        ${esc(p.focusKeyword || '')}
                                    </td>

                                    <td class="p-4 text-[#3B2923]/80">
                                        ${esc(p.seoTitle || '')}
                                    </td>

                                    <td class="p-4 text-[#3B2923]/60">
                                        ${esc(p.slug || '')}
                                    </td>

                                    <td class="p-4">

                                        <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-semibold">
                                            ${p.published === false ? 'Draft' : 'Published'}
                                        </span>

                                    </td>

                                </tr>

                            `).join('')
                        )}

                    </div>

                </div>
            `;


        /* WEBSITE */

        case 'website':

            return `
                <div class="space-y-6">

                    ${adminHeader(
                        'Website Management',
                        'Manage your Kitchmivo brand settings.'
                    )}

                    <div class="bg-white p-6 rounded-3xl border border-[#E8D6C0] shadow-sm space-y-4 max-w-xl">

                        <div>

                            <label class="${A_LABEL}">
                                Brand Name
                            </label>

                            <input
                                type="text"
                                value="Kitchmivo"
                                class="${A_INPUT}"
                                readonly>

                        </div>

                        <div>

                            <label class="${A_LABEL}">
                                Website Tagline
                            </label>

                            <input
                                type="text"
                                value="Beautiful Kitchen Gadgets & Smart Home Essentials"
                                class="${A_INPUT}"
                                readonly>

                        </div>

                        <p class="text-xs text-[#3B2923]/60">
                            These settings are currently displayed for reference.
                            Editing them requires connecting them to your website settings in data.js.
                        </p>

                    </div>

                </div>
            `;


        /* PROFILE */

        case 'profile':

            return `
                <div class="space-y-6">

                    ${adminHeader(
                        'Profile & Settings',
                        'Manage admin credentials and author profile.'
                    )}

                    <div class="bg-white p-6 rounded-3xl border border-[#E8D6C0] shadow-sm space-y-4 max-w-xl">

                        <div>

                            <label class="${A_LABEL}">
                                Admin Username
                            </label>

                            <input
                                type="text"
                                value="admin"
                                class="${A_INPUT}"
                                readonly>

                        </div>

                        <div>

                            <label class="${A_LABEL}">
                                Admin Email
                            </label>

                            <input
                                type="email"
                                class="${A_INPUT}"
                                readonly>

                        </div>

                        <p class="text-xs text-[#3B2923]/60">
                            Profile editing is not connected to a backend yet.
                        </p>

                    </div>

                </div>
            `;


        default:

            return `
                <div class="p-6">
                    Select a section from the sidebar.
                </div>
            `;
    }
}


/* =========================================================
   4. ADMIN CHARTS
========================================================= */

function initAdminCharts() {

    adminCharts.forEach(c => c.destroy());

    adminCharts = [];

    if (typeof Chart === 'undefined') return;

    const c1 = document.getElementById('overviewTrafficChart');

    if (c1) {

        adminCharts.push(new Chart(c1, {

            type: 'line',

            data: {

                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],

                datasets: [{

                    label: 'Visitors',

                    data: [1200, 1900, 1500, 2200, 2800, 3100, 3400],

                    borderColor: '#B85C38',

                    backgroundColor: 'rgba(184, 92, 56, 0.1)',

                    fill: true,

                    tension: 0.3

                }]

            },

            options: {

                responsive: true,

                plugins: {
                    legend: {
                        display: false
                    }
                }

            }

        }));
    }

    const c2 = document.getElementById('analyticsMonthlyChart');

    if (c2) {

        adminCharts.push(new Chart(c2, {

            type: 'bar',

            data: {

                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],

                datasets: [{

                    label: 'Unique Visitors',

                    data: [12000, 15000, 18000, 24000, 32400, 38000],

                    backgroundColor: '#3B2923'

                }]

            },

            options: {

                responsive: true,

                plugins: {
                    legend: {
                        display: false
                    }
                }

            }

        }));
    }
}


/* =========================================================
   5. POST ACTIONS
========================================================= */

function slugify(s) {

    return s.toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}


function openNewPostModal() {

    setAdminTab('posts');

    setTimeout(() => {

        const el = document.getElementById('quick-post-creator');

        if (el) {

            el.scrollIntoView({
                behavior: 'smooth'
            });
        }

    }, 100);
}


function handleCreatePost(e) {

    e.preventDefault();

    const val = id => document.getElementById(id).value.trim();

    const title = val('new-post-title');

    const excerpt = val('new-post-excerpt');

    const selectedId = document.getElementById('new-post-media').value;

    const selectedImage = db.media.find(
        m => String(m.id) === String(selectedId)
    );

    const newPost = {

        id: Date.now(),

        published: document.getElementById('new-post-publish').checked,

        title,

        slug: slugify(title),

        excerpt,

        category: val('new-post-cat'),

        tags: val('new-post-tags')
            .split(',')
            .map(t => t.trim())
            .filter(Boolean),

        author: val('new-post-author'),

        date: new Date().toLocaleDateString('en-US', {
            month: 'long',
            day: '2-digit',
            year: 'numeric'
        }),

        image: selectedImage ? selectedImage.url : null,

        content: document.getElementById('new-post-content').value,

        focusKeyword: val('new-post-keyword') || 'Best Kitchen Gadgets',

        seoTitle: val('new-post-seotitle') || title,

        metaDescription: val('new-post-meta') || excerpt,

        commentsCount: 0

    };

    db.posts.unshift(newPost);

    try {

        saveDB();

        showToast('Post saved successfully!');

        setAdminTab('posts');

    } catch (error) {

        db.posts.shift();

        showToast('Could not save post. Browser storage may be full.');
    }
}


function togglePublish(postId) {

    const p = db.posts.find(x => String(x.id) === String(postId));

    if (!p) return;

    p.published = p.published === false;

    saveDB();

    showToast(
        p.published
        ? 'Post published.'
        : 'Post moved to drafts.'
    );

    setAdminTab('posts');
}


function deletePost(postId) {

    if (!confirm('Delete this post permanently?')) return;

    const previousPosts = [...db.posts];

    db.posts = db.posts.filter(
        p => String(p.id) !== String(postId)
    );

    try {

        saveDB();

        showToast('Post deleted.');

        setAdminTab('posts');

    } catch (error) {

        db.posts = previousPosts;

        showToast('Could not delete post.');
    }
}


/* =========================================================
   6. COMMENT ACTIONS
========================================================= */

function saveCommentReply(commentId) {

    const comment = db.comments.find(
        c => String(c.id) === String(commentId)
    );

    if (!comment) return;

    const input = document.getElementById(
        `admin-reply-${commentId}`
    );

    if (!input) return;

    const previousReply = comment.reply;

    comment.reply = input.value.trim();

    try {

        saveDB();

        showToast('Reply saved successfully!');

        setAdminTab('comments');

    } catch (error) {

        comment.reply = previousReply;

        showToast('Could not save reply.');
    }
}


function deleteComment(commentId) {

    if (!confirm('Delete this comment?')) return;

    const previousComments = [...db.comments];

    db.comments = db.comments.filter(
        c => String(c.id) !== String(commentId)
    );

    try {

        saveDB();

        showToast('Comment deleted.');

        setAdminTab('comments');

    } catch (error) {

        db.comments = previousComments;

        showToast('Could not delete comment.');
    }
}


/* =========================================================
   7. ADMIN AUTHENTICATION
========================================================= */

/*
   IMPORTANT:
   This is a client-side demo login.
   Credentials can be viewed in browser source code.
   Use server-side authentication before going live.
*/

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'bhk2026';


function openAdminLoginModal() {

    const modal = document.getElementById('admin-login-modal');

    if (modal) {
        modal.classList.remove('hidden');
    }
}


function closeAdminLoginModal() {

    const modal = document.getElementById('admin-login-modal');

    if (modal) {
        modal.classList.add('hidden');
    }
}


function handleAdminLogin(e) {

    e.preventDefault();

    const u = document.getElementById('admin-user').value;

    const p = document.getElementById('admin-pass').value;

    if (u === ADMIN_USER && p === ADMIN_PASS) {

        db.isAdminLoggedIn = true;

        saveDB();

        closeAdminLoginModal();

        showToast('Successfully logged into Kitchmivo Admin Dashboard!');

        router('admin');

    } else {

        const err = document.getElementById('login-error');

        if (err) {

            err.textContent = 'Invalid administrator credentials.';

            err.classList.remove('hidden');

        }
    }
}


function handleAdminLogout() {

    db.isAdminLoggedIn = false;

    saveDB();

    showToast('Logged out successfully.');

    router('home');
}

function handleAdminAddProduct(e) {
    e.preventDefault();

    const form = e.target;

    const getValue = (name) => {
        const field = form.elements[name];
        return field ? field.value.trim() : '';
    };

    const product = {
        id: Date.now(),
        name: getValue('name'),
        category: getValue('category'),
        bestFor: getValue('bestFor'),
        keyFeature: getValue('keyFeature'),
        priceRange: getValue('priceRange') || 'Check Amazon',
        price: getValue('price') ? Number(getValue('price')) : null,
        rating: getValue('rating') ? Number(getValue('rating')) : null,
        reviewsCount: getValue('reviewsCount')
            ? Number(getValue('reviewsCount')) : 0,
        image: getValue('image') || null,
        amazonUrl: getValue('affiliateUrl') || '',
        description: getValue('description'),
        verdict: getValue('verdict'),

        pros: getValue('pros')
            .split('\n').map(x => x.trim()).filter(Boolean),

        cons: getValue('cons')
            .split('\n').map(x => x.trim()).filter(Boolean),

        clicks: 0,
        sales: 0
    };

    if (!product.name || !product.category) {
        showToast('Please enter the product name and category.');
        return;
    }

    if (!Array.isArray(db.products)) db.products = [];

    db.products.unshift(product);

    try {
        saveDB();
        showToast('Product added successfully!');
        setAdminTab('products');
    } catch (error) {
        db.products.shift();
        console.error(error);
        showToast('Could not save product. Browser storage may be full.');
    }
}


/* =========================================
   PRODUCT DELETE
========================================= */

function adminDeleteProduct(productId) {
    const product = db.products.find(
        p => String(p.id) === String(productId)
    );

    if (!product) {
        showToast('Product not found.');
        return;
    }

    if (!confirm(`Are you sure you want to delete "${product.name}"?`)) {
        return;
    }

    const previousProducts = [...db.products];

    db.products = db.products.filter(
        p => String(p.id) !== String(productId)
    );

    try {
        saveDB();
        showToast('Product deleted successfully!');
        setAdminTab('products');
    } catch (error) {
        db.products = previousProducts;
        console.error(error);
        showToast('Could not delete product.');
    }
}


/* =========================================
   PRODUCT EDIT MODAL
========================================= */

function adminEditProduct(productId) {
    const product = db.products.find(
        p => String(p.id) === String(productId)
    );

    if (!product) {
        showToast('Product not found.');
        return;
    }

    // Remove an older edit modal if one exists
    document.getElementById('admin-product-edit-modal')?.remove();

    const categories = [
        ['kitchen', 'Kitchen Gadgets'],
        ['home', 'Home Gadgets'],
        ['smarthome', 'Smart Home Gadgets'],
        ['cleaning', 'Cleaning Gadgets'],
        ['cooking', 'Cooking Tools'],
        ['storage', 'Storage & Organization']
    ];

    const categoryOptions = categories.map(([value, label]) => `
        <option value="${value}"
            ${product.category === value ? 'selected' : ''}>
            ${label}
        </option>
    `).join('');

    const modal = document.createElement('div');
    modal.id = 'admin-product-edit-modal';

    modal.className =
        'fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center p-4';

    modal.innerHTML = `
        <div class="bg-[#FAF7F2] w-full max-w-3xl max-h-[90vh]
            overflow-y-auto rounded-2xl shadow-2xl p-6">

            <div class="flex justify-between items-center mb-6">
                <div>
                    <h2 class="text-xl font-bold text-[#3B2923]">
                        Edit Product
                    </h2>
                    <p class="text-xs text-gray-500">
                        Update your product information.
                    </p>
                </div>

                <button type="button" id="close-product-edit"
                    class="text-2xl text-[#3B2923]">
                    &times;
                </button>
            </div>

            <form id="admin-edit-product-form"
                class="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>
                    <label class="${A_LABEL}">Product Name *</label>
                    <input name="name" required class="${A_INPUT}"
                        value="${esc(product.name || '')}">
                </div>

                <div>
                    <label class="${A_LABEL}">Category *</label>
                    <select name="category" required class="${A_INPUT}">
                        ${categoryOptions}
                    </select>
                </div>

                <div>
                    <label class="${A_LABEL}">Best For</label>
                    <input name="bestFor" class="${A_INPUT}"
                        value="${esc(product.bestFor || '')}">
                </div>

                <div>
                    <label class="${A_LABEL}">Key Feature</label>
                    <input name="keyFeature" class="${A_INPUT}"
                        value="${esc(product.keyFeature || '')}">
                </div>

                <div>
                    <label class="${A_LABEL}">Price Range</label>
                    <input name="priceRange" class="${A_INPUT}"
                        value="${esc(product.priceRange || '')}">
                </div>

                <div>
                    <label class="${A_LABEL}">Price</label>
                    <input name="price" type="number" min="0" step="0.01"
                        class="${A_INPUT}"
                        value="${product.price ?? ''}">
                </div>

                <div>
                    <label class="${A_LABEL}">Rating</label>
                    <input name="rating" type="number" min="0" max="5"
                        step="0.1" class="${A_INPUT}"
                        value="${product.rating ?? ''}">
                </div>

                <div>
                    <label class="${A_LABEL}">Reviews Count</label>
                    <input name="reviewsCount" type="number" min="0"
                        class="${A_INPUT}"
                        value="${product.reviewsCount ?? 0}">
                </div>

                <div class="md:col-span-2">
                    <label class="${A_LABEL}">Image URL</label>
                    <input name="image" type="url" class="${A_INPUT}"
                        value="${esc(product.image || '')}">
                </div>

                <div class="md:col-span-2">
                    <label class="${A_LABEL}">Amazon Affiliate URL</label>
                    <input name="affiliateUrl" type="url" class="${A_INPUT}"
                        value="${esc(product.amazonUrl || product.affiliateUrl || '')}">
                </div>

                <div class="md:col-span-2">
                    <label class="${A_LABEL}">Description</label>
                    <textarea name="description" rows="3"
                        class="${A_INPUT}">${esc(product.description || '')}</textarea>
                </div>

                <div class="md:col-span-2">
                    <label class="${A_LABEL}">Verdict</label>
                    <textarea name="verdict" rows="2"
                        class="${A_INPUT}">${esc(product.verdict || '')}</textarea>
                </div>

                <div class="md:col-span-2">
                    <label class="${A_LABEL}">Main Advantages</label>
                    <textarea name="pros" rows="4" class="${A_INPUT}">${esc(
                        Array.isArray(product.pros)
                            ? product.pros.join('\n')
                            : product.pros || ''
                    )}</textarea>
                    <p class="text-[10px] text-gray-500 mt-1">
                        Enter one advantage per line.
                    </p>
                </div>

                <div class="md:col-span-2">
                    <label class="${A_LABEL}">Limitations</label>
                    <textarea name="cons" rows="4" class="${A_INPUT}">${esc(
                        Array.isArray(product.cons)
                            ? product.cons.join('\n')
                            : product.cons || ''
                    )}</textarea>
                    <p class="text-[10px] text-gray-500 mt-1">
                        Enter one limitation per line.
                    </p>
                </div>

                <div class="md:col-span-2 flex gap-3 pt-3">
                    <button type="submit" class="${A_BTN}">
                        <i class="fas fa-save mr-2"></i>
                        Save Changes
                    </button>

                    <button type="button" id="cancel-product-edit"
                        class="bg-gray-200 text-gray-800 px-4 py-2.5
                        rounded-xl text-xs font-semibold">
                        Cancel
                    </button>
                </div>

            </form>
        </div>
    `;

    document.body.appendChild(modal);

    const closeModal = () => modal.remove();

    modal.querySelector('#close-product-edit')
        .addEventListener('click', closeModal);

    modal.querySelector('#cancel-product-edit')
        .addEventListener('click', closeModal);

    modal.addEventListener('click', event => {
        if (event.target === modal) closeModal();
    });

    modal.querySelector('#admin-edit-product-form')
        .addEventListener('submit', function(event) {
            event.preventDefault();

            const form = event.target;

            const getValue = name =>
                form.elements[name]?.value.trim() || '';

            const previousProduct = { ...product };

            Object.assign(product, {
                name: getValue('name'),
                category: getValue('category'),
                bestFor: getValue('bestFor'),
                keyFeature: getValue('keyFeature'),
                priceRange: getValue('priceRange') || 'Check Amazon',
                price: getValue('price')
                    ? Number(getValue('price')) : null,
                rating: getValue('rating')
                    ? Number(getValue('rating')) : null,
                reviewsCount: getValue('reviewsCount')
                    ? Number(getValue('reviewsCount')) : 0,
                image: getValue('image') || null,
                amazonUrl: getValue('affiliateUrl'),
                description: getValue('description'),
                verdict: getValue('verdict'),

                pros: getValue('pros')
                    .split('\n').map(x => x.trim()).filter(Boolean),

                cons: getValue('cons')
                    .split('\n').map(x => x.trim()).filter(Boolean)
            });

            try {
                saveDB();
                closeModal();
                showToast('Product updated successfully!');
                setAdminTab('products');
            } catch (error) {
                Object.assign(product, previousProduct);
                console.error(error);
                showToast('Could not update product. Storage error.');
            }
        });
}

/* =====================================================
   POST EDITING PAGE
===================================================== */

function adminEditPost(postId) {

    const post = db.posts.find(
        p => String(p.id) === String(postId)
    );

    if (!post) {
        showToast('Post not found.');
        return;
    }

    activePostEditId = post.id;
    activeAdminTab = 'post-editor';

    renderView();

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


function renderPostEditor() {

    const post = db.posts.find(
        p => String(p.id) === String(activePostEditId)
    );

    if (!post) {
        return `
            <div class="bg-white rounded-2xl p-8">
                <h2 class="text-xl font-bold text-[#3B2923]">
                    Post not found
                </h2>

                <button onclick="setAdminTab('posts')"
                    class="${A_BTN} mt-4">
                    Back to Posts
                </button>
            </div>
        `;
    }

    return `
        <div class="space-y-6 max-w-5xl mx-auto">

            ${adminHeader(
                'Edit Blog Post',
                'Edit your article content and SEO information.'
            )}

            <div class="bg-white rounded-3xl p-6 border border-[#E8D6C0] shadow-sm">

                <form onsubmit="handleUpdatePost(event)"
                    class="space-y-5">

                    <div>
                        <label class="${A_LABEL}">Article Title</label>

                        <input
                            name="title"
                            type="text"
                            required
                            value="${esc(post.title || '')}"
                            class="${A_INPUT}">
                    </div>

                    <div>
                        <label class="${A_LABEL}">URL Slug</label>

                        <input
                            name="slug"
                            type="text"
                            value="${esc(post.slug || '')}"
                            class="${A_INPUT}">
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <div>
                            <label class="${A_LABEL}">Category</label>

                            <select name="category" class="${A_INPUT}">
                                ${[
                                    'Kitchen Gadgets',
                                    'Home Gadgets',
                                    'Smart Home',
                                    'Cleaning Gadgets',
                                    'Cooking Tools',
                                    'Storage & Organization'
                                ].map(category => `
                                    <option
                                        value="${category}"
                                        ${post.category === category ? 'selected' : ''}>
                                        ${category}
                                    </option>
                                `).join('')}
                            </select>
                        </div>

                        <div>
                            <label class="${A_LABEL}">Author</label>

                            <input
                                name="author"
                                type="text"
                                value="${esc(post.author || '')}"
                                class="${A_INPUT}">
                        </div>

                    </div>

                    <div>
                        <label class="${A_LABEL}">Short Excerpt</label>

                        <textarea
                            name="excerpt"
                            rows="3"
                            class="${A_INPUT}">${esc(post.excerpt || '')}</textarea>
                    </div>

                    <div>
                        <label class="${A_LABEL}">
                            Full Article Content (HTML)
                        </label>

                        <textarea
                            name="content"
                            rows="22"
                            required
                            placeholder="<h2>Article Heading</h2><p>Your paragraph...</p>"
                            class="${A_INPUT} font-mono text-sm">${esc(post.content || '')}</textarea>

                        <p class="text-xs text-gray-500 mt-2">
                            You can erase the existing content and write a completely new article.
                            Use HTML headings, paragraphs and lists.
                        </p>
                    </div>

                    <div>
                        <label class="${A_LABEL}">Featured Image URL</label>

                        <input
                            name="image"
                            type="url"
                            value="${esc(post.image || '')}"
                            placeholder="Paste image URL or leave blank"
                            class="${A_INPUT}">
                    </div>

                    <div>
                        <label class="${A_LABEL}">Tags</label>

                        <input
                            name="tags"
                            type="text"
                            value="${esc(
                                Array.isArray(post.tags)
                                    ? post.tags.join(', ')
                                    : ''
                            )}"
                            placeholder="kitchen, gadgets, cooking"
                            class="${A_INPUT}">
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <div>
                            <label class="${A_LABEL}">Focus Keyword</label>

                            <input
                                name="focusKeyword"
                                type="text"
                                value="${esc(post.focusKeyword || '')}"
                                class="${A_INPUT}">
                        </div>

                        <div>
                            <label class="${A_LABEL}">SEO Title</label>

                            <input
                                name="seoTitle"
                                type="text"
                                value="${esc(post.seoTitle || '')}"
                                class="${A_INPUT}">
                        </div>

                    </div>

                    <div>
                        <label class="${A_LABEL}">Meta Description</label>

                        <textarea
                            name="metaDescription"
                            rows="3"
                            class="${A_INPUT}">${esc(post.metaDescription || '')}</textarea>
                    </div>

                    <div>
                        <label class="${A_LABEL}">Publication Date</label>

                        <input
                            name="date"
                            type="text"
                            value="${esc(post.date || '')}"
                            class="${A_INPUT}">
                    </div>

                    <label class="flex items-center gap-2 text-sm text-[#3B2923]">
                        <input
                            type="checkbox"
                            name="published"
                            ${post.published !== false ? 'checked' : ''}>
                        Publish this post
                    </label>

                    <div class="flex flex-wrap gap-3 pt-4 border-t border-[#E8D6C0]">

                        <button type="submit" class="${A_BTN} px-6 py-3">
                            <i class="fas fa-save mr-2"></i>
                            Save Changes
                        </button>

                        <button
                            type="button"
                            onclick="setAdminTab('posts')"
                            class="bg-gray-200 text-gray-800 px-5 py-3 rounded-xl text-xs font-semibold">
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>
    `;
}


function handleUpdatePost(event) {

    event.preventDefault();

    const post = db.posts.find(
        p => String(p.id) === String(activePostEditId)
    );

    if (!post) {
        showToast('Post not found.');
        return;
    }

    const form = event.target;

    const getValue = name =>
        form.elements[name].value.trim();

    const previousPost = { ...post };

    Object.assign(post, {

        title: getValue('title'),

        slug: getValue('slug') || slugify(getValue('title')),

        category: getValue('category'),

        author: getValue('author'),

        excerpt: getValue('excerpt'),

        content: form.elements.content.value,

        image: getValue('image') || null,

        tags: getValue('tags')
            .split(',')
            .map(tag => tag.trim())
            .filter(Boolean),

        focusKeyword: getValue('focusKeyword'),

        seoTitle: getValue('seoTitle'),

        metaDescription: getValue('metaDescription'),

        date: getValue('date'),

        published: form.elements.published.checked

    });

    try {

        saveDB();

        showToast('Post updated successfully!');

        activePostEditId = null;

        setAdminTab('posts');

    } catch (error) {

        Object.assign(post, previousPost);

        console.error('Post update error:', error);

        showToast('Could not save post. Browser storage may be full.');
    }
}
