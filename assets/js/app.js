/**
 * ==========================================
 *             APP LOGIC
 * ==========================================
 *
 * This file handles the interactivity of the website:
 * - Routing between sections (Home, Projects, Resume, Blog) via ?section=…&id=…
 * - Theme toggling (Dark/Light mode)
 * - Command palette search (press "/" or Ctrl+K)
 * - Mobile menu
 *
 * You generally do not need to edit this file unless you want to change HOW the site works.
 * All content lives in data.js, with its Spanish version in data.es.js.
 */

const app = document.getElementById('app');

// ==========================================
//             HELPERS
// ==========================================

const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const icon = (name, cls = '') => `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const stripTags = html => html.replace(/<[^>]+>/g, ' ');
const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // "criptografia" finds "criptografía"

// ==========================================
//             LANGUAGE
// ==========================================
// index.html loads data.es.js only when the page should be in Spanish. Whatever has no Spanish text stays in English.

// Links are built from the English titles, so they are the same in both languages
[...projects, ...blogPosts, ...blogPosts.flatMap(post => post.entries)].forEach(x => { x.slug = slugify(x.title); });

const spanish = typeof es !== 'undefined' ? es : null;
const t = s => spanish?.text[s] ?? s;
const translateAll = v => typeof v === 'string' ? t(v)
    : Array.isArray(v) ? v.map(translateAll)
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, translateAll(x)]))
    : v;

if (spanish) {
    document.documentElement.lang = 'es';
    Object.assign(profile, spanish.profile);
    if (profile.currentFocus) Object.assign(profile.currentFocus, spanish.currentFocus);
    projects.forEach(p => Object.assign(p, spanish.projects[p.code]));
    experience.forEach(job => Object.assign(job, spanish.education[job.company]));
    skills.forEach(s => Object.assign(s, translateAll(s)));
    blogPosts.forEach(post => {
        post.entries.forEach(e => Object.assign(e, spanish.entries[e.title]));
        if (post.topology) post.topology = translateAll(post.topology);
        Object.assign(post, spanish.posts[post.id]);
    });

    // Text already in index.html: navigation, search box and their labels
    document.querySelectorAll('body *').forEach(el => {
        ['aria-label', 'placeholder'].forEach(a => { if (el.hasAttribute(a)) el.setAttribute(a, t(el.getAttribute(a))); });
        el.childNodes.forEach(n => { if (n.nodeType === Node.TEXT_NODE) n.data = n.data.replace(/\S.*\S/, t); });
    });
}

// The button offers the other language
document.querySelectorAll('[data-lang-toggle]').forEach(b => {
    if (spanish) b.lang = 'en';
    b.addEventListener('click', () => {
        try { localStorage.setItem('lang', spanish ? 'en' : 'es'); } catch (e) { }
        location.reload();
    });
});

const postSlug = post => post.slug;
const postDate = post => post.entries.reduce((max, e) => e.date > max ? e.date : max, '');
const entryId = entry => entry.slug;
const findPost = id => blogPosts.find(p => postSlug(p) === String(id) || p.id === Number(id));
const postHref = id => { const p = findPost(id); return p ? `?section=blog&id=${postSlug(p)}` : '?section=blog'; };
const entryHref = (post, entry) => `?section=blog&id=${postSlug(post)}#${entryId(entry)}`;
const projectHref = project => `?section=projects#${project.slug}`;
const sortedPosts = () => [...blogPosts].sort((a, b) => postDate(b).localeCompare(postDate(a)));
const latestEntries = n => blogPosts
    .flatMap(post => post.entries.map(entry => ({ post, entry })))
    .sort((a, b) => b.entry.date.localeCompare(a.entry.date))
    .slice(0, n);

// Status dot colours; the status text is always shown next to the dot
const statusDot = { 'ongoing': 'bg-emerald-500', 'in progress': 'bg-sky-500', 'shipped': 'bg-stone-700 dark:bg-stone-300' };

// "Site" links from profile: GitHub, LinkedIn, and email when set
function profileLinks(cls) {
    return [
        profile.github && `<a href="${profile.github}" aria-label="GitHub" class="${cls}">${icon('github')}</a>`,
        profile.linkedin && `<a href="${profile.linkedin}" aria-label="LinkedIn" class="${cls}">${icon('linkedin')}</a>`,
        profile.email && `<a href="mailto:${profile.email}" aria-label="${t('Email')}" class="${cls}">${icon('mail')}</a>`,
    ].filter(Boolean).join('');
}

document.getElementById('footer-links').innerHTML = profileLinks(
    'w-11 h-11 inline-flex items-center justify-center text-stone-500 dark:text-stone-400 hover:text-brand-600 dark:hover:text-brand-500 transition');

// ==========================================
//             THEME MANAGEMENT
// ==========================================
// The initial theme is applied by the inline script in <head> to avoid a flash.

function syncThemeUI() {
    const isDark = document.documentElement.classList.contains('dark');
    document.querySelectorAll('.theme-icon').forEach(u => u.setAttribute('href', isDark ? '#i-sun' : '#i-moon'));
    document.querySelectorAll('[data-theme-toggle]').forEach(b => b.setAttribute('aria-label', t(`Switch to ${isDark ? 'light' : 'dark'} theme`)));
}

function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) { }
    syncThemeUI();
}

document.querySelectorAll('[data-theme-toggle]').forEach(b => b.addEventListener('click', toggleTheme));
syncThemeUI();

// Always print in the light theme
let printedDark = false;
addEventListener('beforeprint', () => {
    printedDark = document.documentElement.classList.contains('dark');
    document.documentElement.classList.remove('dark');
});
addEventListener('afterprint', () => document.documentElement.classList.toggle('dark', printedDark));

// ==========================================
//             ROUTING
// ==========================================

const sections = ['home', 'projects', 'resume', 'blog'];
let renderedSearch = null;

function route() {
    // Only re-render when the page changed; a hash change (e.g. a table-of-contents link) just scrolls
    const fresh = location.search !== renderedSearch;
    if (fresh) {
        const params = new URLSearchParams(location.search);
        let section = params.get('section') || 'home';
        if (section === 'cv') section = 'resume'; // keep old links working
        if (!sections.includes(section)) section = 'home';
        renderSection(section, params.get('id'));
        renderedSearch = location.search;
    }

    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
    else if (fresh) window.scrollTo(0, 0);
}

function navigate(url) {
    history.pushState(null, '', url);
    closeMenu();
    if (palette.open) palette.close();
    route();
    // Tell screen readers the page changed, and count the view (GoatCounter only counts the first load itself)
    app.querySelector('h1')?.focus({ preventScroll: true });
    window.goatcounter?.count?.({ path: location.pathname + location.search });
}

// Internal links are plain <a href="?section=…"> so middle-click / new tab work;
// a normal left click is handled here without a page reload.
document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="?"]');
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(a.href);
});

window.addEventListener('popstate', route);

function renderSection(section, id) {
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.dataset.section === section) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    });

    app.classList.remove('fade-in');
    void app.offsetWidth; // restart the fade animation
    app.classList.add('fade-in');

    const title = { home: renderHome, projects: renderProjects, resume: renderResume, blog: renderBlog }[section](id);
    document.title = title ? `${title} · ${profile.name}` : `${profile.name} · ${t('Embedded & Hardware Security')}`;
}

// ==========================================
//             MOBILE MENU
// ==========================================

const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

function setMenu(open) {
    mobileMenu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', t(open ? 'Close menu' : 'Open menu'));
    document.getElementById('menu-icon').setAttribute('href', open ? '#i-close' : '#i-menu');
}
const closeMenu = () => setMenu(false);

menuBtn.addEventListener('click', () => setMenu(mobileMenu.hidden));
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !mobileMenu.hidden) { closeMenu(); menuBtn.focus(); }
});

// ==========================================
//             COMMAND PALETTE
// ==========================================

const palette = document.getElementById('palette');
const paletteInput = document.getElementById('palette-input');
const paletteList = document.getElementById('palette-list');
let paletteItems = [];
let activeIndex = 0;

function allPaletteEntries() {
    return [
        ...sections.map(s => ({ label: t(`~/${s}`), kind: 'section', href: `?section=${s}`, text: `${s} ${t(`~/${s}`)}` })),
        ...projects.map(p => ({ label: p.title, kind: 'project', href: projectHref(p), text: `${p.title} ${p.description} ${Object.values(p.specs || {}).join(' ')}` })),
        ...sortedPosts().map(p => ({ label: p.title, kind: 'post', href: postHref(p.id), text: `${p.title} ${p.excerpt}` })),
        ...latestEntries(Infinity).map(({ post, entry }) => ({ label: entry.title, kind: 'entry', href: entryHref(post, entry), text: `${entry.title} ${stripTags(entry.body)}` })),
    ];
}

function renderPalette() {
    const terms = fold(paletteInput.value).split(/\s+/).filter(Boolean);
    paletteItems = allPaletteEntries().filter(item => terms.every(term => fold(item.text).includes(term)));
    activeIndex = Math.min(activeIndex, Math.max(paletteItems.length - 1, 0));

    if (paletteItems.length === 0) {
        paletteList.innerHTML = `<li class="px-3 py-6 text-center text-sm text-stone-500 dark:text-stone-400">${t('No matches')}</li>`;
        paletteInput.removeAttribute('aria-activedescendant');
        return;
    }

    paletteList.innerHTML = paletteItems.map((item, i) => `
        <li id="pal-${i}" role="option" aria-selected="${i === activeIndex}" data-index="${i}"
            class="flex items-center justify-between gap-3 px-3 py-2 rounded cursor-pointer text-sm ${i === activeIndex ? 'bg-brand-900 text-brand-700 dark:text-brand-500' : 'text-stone-700 dark:text-stone-300'}">
            <span class="truncate">${item.label}</span>
            <span class="font-mono text-xs text-stone-500 dark:text-stone-400 shrink-0">${t(item.kind)}</span>
        </li>`).join('');
    paletteInput.setAttribute('aria-activedescendant', `pal-${activeIndex}`);
    document.getElementById(`pal-${activeIndex}`).scrollIntoView({ block: 'nearest' });
}

function openPalette() {
    closeMenu();
    paletteInput.value = '';
    activeIndex = 0;
    renderPalette();
    palette.showModal();
    paletteInput.focus();
}

paletteInput.addEventListener('input', () => { activeIndex = 0; renderPalette(); });
paletteInput.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!paletteItems.length) return;
        activeIndex = (activeIndex + (e.key === 'ArrowDown' ? 1 : -1) + paletteItems.length) % paletteItems.length;
        renderPalette();
    } else if (e.key === 'Enter' && paletteItems[activeIndex]) {
        e.preventDefault();
        navigate(paletteItems[activeIndex].href);
    }
});
paletteList.addEventListener('click', e => {
    const li = e.target.closest('[data-index]');
    if (li) navigate(paletteItems[Number(li.dataset.index)].href);
});
palette.addEventListener('click', e => { if (e.target === palette) palette.close(); }); // backdrop click

document.querySelectorAll('[data-open-palette]').forEach(b => b.addEventListener('click', openPalette));
document.addEventListener('keydown', e => {
    const typing = e.target.closest('input, textarea, [contenteditable="true"]');
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        if (!palette.open) openPalette();
    }
});

// ==========================================
//             RENDERING
// ==========================================
// Each render function fills #app and returns the page title (or nothing for the default title).

// "$ ls ~/path" prompt above the page heading
function pageHeader(title, command, intro = '') {
    return `
        <header class="mb-10 pb-6 border-b border-stone-200 dark:border-stone-800">
            <p class="prompt mb-2">${command}</p>
            <h1 tabindex="-1" class="text-3xl font-semibold tracking-tight text-stone-900 dark:text-white focus:outline-none">${title}</h1>
            ${intro ? `<p class="mt-2 text-stone-600 dark:text-stone-400">${intro}</p>` : ''}
        </header>
    `;
}

// Heading row for a block on the home page, with a "see all" link
function blockHeader(title, href, linkText) {
    return `
        <div class="flex items-baseline justify-between gap-4 mb-4">
            <h2 class="label">${title}</h2>
            <a href="${href}" class="link font-mono text-xs inline-flex items-center gap-1 py-3.5 -my-3.5">${linkText} ${icon('arrow-right')}</a>
        </div>
    `;
}

function statusBadge(status) {
    if (!status) return '';
    return `<span class="inline-flex items-center gap-1.5 font-mono text-xs text-stone-600 dark:text-stone-400">
        <span class="w-1.5 h-1.5 rounded-full ${statusDot[status] || 'bg-stone-400'}" aria-hidden="true"></span>${t(status)}
    </span>`;
}

function renderHome() {
    const focus = profile.currentFocus;
    const focusPost = focus && findPost(focus.linkTarget);

    app.innerHTML = `
        <!-- Intro -->
        <section class="flex flex-col sm:flex-row gap-6 sm:gap-10 sm:items-center mb-14">
            <img src="${profile.avatar}" alt="${t('Portrait of')} ${profile.name}" width="224" height="224"
                class="w-36 h-36 sm:w-56 sm:h-56 object-cover rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-800 shrink-0">
            <div>
                <p class="prompt mb-2">whoami</p>
                <h1 tabindex="-1" class="text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900 dark:text-white focus:outline-none">${profile.name}</h1>
                <p class="mt-1 text-lg text-stone-600 dark:text-stone-400">${profile.title}</p>
                <p class="mt-4 max-w-2xl leading-relaxed text-stone-700 dark:text-stone-300">${profile.shortBio}</p>
                <div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                    ${profile.location ? `<span class="inline-flex items-center gap-1.5">${icon('pin')} ${profile.location}</span>` : ''}
                    <span class="flex -ml-3">${profileLinks('w-11 h-11 inline-flex items-center justify-center text-base hover:text-brand-600 dark:hover:text-brand-500 transition')}</span>
                </div>
            </div>
        </section>

        ${focus ? `
        <!-- Now -->
        <section class="mb-14" aria-labelledby="now-title">
            <a href="${postHref(focus.linkTarget)}" class="card group block p-6">
                <p class="font-mono text-xs uppercase tracking-wider flex items-center gap-2 mb-3 text-brand-700 dark:text-brand-500">
                    <span class="status-dot w-2 h-2 rounded-full bg-brand-500" aria-hidden="true"></span> ${t('Now')}
                </p>
                <h2 id="now-title" class="text-xl font-semibold text-stone-900 dark:text-white mb-2">${focus.title}</h2>
                <p class="text-sm leading-relaxed text-stone-600 dark:text-stone-400 mb-4 max-w-2xl">${focus.description}</p>
                <span class="inline-flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-500">
                    ${focus.linkText} ${icon('arrow-right', 'transition-transform group-hover:translate-x-1 motion-reduce:transition-none')}
                </span>
            </a>
        </section>` : ''}

        <!-- Projects: the ones with a photo as cards, the rest as rows -->
        <section class="mb-14">
            ${blockHeader(t('Projects'), '?section=projects', t('all projects'))}
            <ul class="grid md:grid-cols-3 gap-4 mb-4">
                ${projects.filter(p => p.image).map(p => `
                <li>
                    <a href="${projectHref(p)}" class="card group flex flex-col h-full overflow-hidden">
                        <img src="${p.image}" alt="" width="1600" height="800" loading="lazy" class="w-full aspect-[2/1] object-cover border-b border-stone-200 dark:border-stone-800">
                        <span class="flex flex-col flex-1 gap-2 p-4">
                            <span class="font-medium text-stone-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-500 transition-colors">${p.title}</span>
                            <span class="text-sm leading-relaxed text-stone-600 dark:text-stone-400">${p.summary}</span>
                            <span class="mt-auto pt-1">${statusBadge(p.status)}</span>
                        </span>
                    </a>
                </li>`).join('')}
            </ul>
            <ul class="border-t border-stone-200 dark:border-stone-800">
                ${projects.filter(p => !p.image).map(p => `
                <li class="border-b border-stone-200 dark:border-stone-800">
                    <a href="${projectHref(p)}" class="group grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-3 items-baseline">
                        <span class="font-medium text-stone-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-500 transition-colors">${p.title}</span>
                        ${statusBadge(p.status)}
                        <span class="col-span-2 text-sm text-stone-600 dark:text-stone-400">${p.summary}</span>
                    </a>
                </li>`).join('')}
            </ul>
        </section>

        <!-- Latest log entries -->
        <section>
            ${blockHeader(t('Latest log entries'), '?section=blog', t('all posts'))}
            <ul class="border-t border-stone-200 dark:border-stone-800">
                ${latestEntries(4).map(({ post, entry }) => `
                <li class="border-b border-stone-200 dark:border-stone-800">
                    <a href="${entryHref(post, entry)}" class="group grid sm:grid-cols-[6.5rem_1fr] gap-x-4 gap-y-0.5 py-3 items-baseline">
                        <span class="font-mono text-xs text-stone-500 dark:text-stone-400">${entry.date}</span>
                        <span>
                            <span class="font-medium text-stone-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-500 transition-colors">${entry.title}</span>
                            <span class="block sm:inline sm:ml-2 text-sm text-stone-500 dark:text-stone-400">${post.title}</span>
                        </span>
                    </a>
                </li>`).join('')}
            </ul>
        </section>
    `;
}

function renderProjects() {
    // Cards without a photo sit two per row; if one is left over, it spans the row so no gap is left
    const plain = projects.filter(p => !p.image);
    const lastOdd = plain.length % 2 ? plain.at(-1) : null;

    const cards = projects.map(project => {
        const wide = project === lastOdd || Boolean(project.image);
        const slug = project.slug;
        const hasRepo = project.github && project.github.startsWith('http');
        const post = project.relatedPostId && findPost(project.relatedPostId);
        const specs = Object.entries(project.specs || {});

        const body = `
            <div class="p-6 flex flex-col flex-1 ${wide ? 'md:grid md:grid-cols-2 md:gap-x-8' : ''}">
                <div>
                <div class="flex justify-between items-center gap-3 mb-4">
                    <span class="font-mono text-xs text-brand-700 dark:text-brand-500">${project.code || ''}</span>
                    ${statusBadge(project.status)}
                </div>
                <h2 class="text-lg font-semibold text-stone-900 dark:text-white mb-2">
                    ${post ? `<a href="${postHref(post.id)}" class="stretched hover:text-brand-600 dark:hover:text-brand-500 transition-colors">${project.title}</a>` : project.title}
                </h2>
                <p class="text-sm leading-relaxed text-stone-600 dark:text-stone-400 mb-5">${project.description}</p>
                </div>
                <div class="flex flex-col mt-auto ${wide ? 'md:mt-0 md:justify-center' : ''}">
                ${specs.length ? `
                <dl class="mt-auto grid grid-cols-[6rem_1fr] text-sm border-t border-stone-200 dark:border-stone-800">
                    ${specs.map(([k, v]) => `
                        <dt class="label py-2 border-b border-stone-100 dark:border-stone-800/60">${k}</dt>
                        <dd class="py-2 border-b border-stone-100 dark:border-stone-800/60 text-stone-700 dark:text-stone-300">${v}</dd>
                    `).join('')}
                </dl>` : ''}
                <div class="flex items-center justify-between gap-4 mt-4 text-sm">
                    ${post ? `<span class="inline-flex items-center gap-1 font-medium text-brand-600 dark:text-brand-500">${t('Read the log')} ${icon('arrow-right')}</span>` : '<span></span>'}
                    ${hasRepo ? `<a href="${project.github}" target="_blank" rel="noopener" class="relative z-10 inline-flex items-center gap-1.5 py-3 -my-3 text-stone-600 dark:text-stone-400 hover:text-brand-600 dark:hover:text-brand-500">${icon('github')} ${t('Source')}</a>` : ''}
                </div>
                </div>
            </div>
        `;

        // A project with a photo gets a full-width card, photo on top (width/height only reserve the 2:1 box the class crops to)
        return project.image ? `
            <article id="${slug}" class="card relative scroll-mt-24 overflow-hidden md:col-span-2 flex flex-col">
                <img src="${project.image}" alt="${project.imageAlt || ''}" width="1600" height="800" loading="lazy" class="w-full aspect-[2/1] object-cover border-b border-stone-200 dark:border-stone-800">
                ${body}
            </article>`
            : `<article id="${slug}" class="card relative scroll-mt-24 flex flex-col ${wide ? 'md:col-span-2' : ''}">${body}</article>`;
    }).join('');

    app.innerHTML = pageHeader(t('Projects'), `ls ${t('~/projects')}`, t('Discover what I am fiddling with.'))
        + `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">${cards}</div>`;
    return t('Projects');
}

function renderResume() {
    const jobs = experience.map(job => `
        <li class="relative pl-6 pb-8 last:pb-0 break-inside-avoid border-l border-stone-200 dark:border-stone-800">
            <span class="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-brand-500 ring-4 ring-white dark:ring-dark-bg" aria-hidden="true"></span>
            <div class="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                <h3 class="text-lg font-semibold text-stone-900 dark:text-white">${job.role}</h3>
                <span class="font-mono text-xs text-stone-500 dark:text-stone-400 whitespace-nowrap">${job.period}</span>
            </div>
            <p class="text-stone-700 dark:text-stone-300 mb-2">${job.company}</p>
            <p class="rich text-sm leading-relaxed text-stone-600 dark:text-stone-400">${job.details}</p>
            ${job.relatedPostId ? `<a href="${postHref(job.relatedPostId)}" class="link print:hidden inline-flex items-center gap-1.5 mt-2 py-2 text-sm">${icon('book')} ${t('Read the log')}</a>` : ''}
        </li>
    `).join('');

    const skillRows = (typeof skills !== 'undefined' ? skills : []).map(s => `
        <dt class="label py-3 border-b border-stone-200 dark:border-stone-800">${s.group}</dt>
        <dd class="py-3 border-b border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300">${s.items.join(' · ')}</dd>
    `).join('');

    const contact = [
        profile.email && ['mail', `mailto:${profile.email}`, profile.email],
        profile.github && ['github', profile.github, profile.github.replace(/^https?:\/\/(www\.)?/, '')],
        profile.linkedin && ['linkedin', profile.linkedin, profile.linkedin.replace(/^https?:\/\/(www\.)?/, '')],
    ].filter(Boolean).map(([logo, href, text]) => `<li><a href="${href}" class="link inline-flex items-center gap-2 py-1.5 print:py-0.5 break-all">${icon(logo, 'text-base')} ${text}</a></li>`).join('');

    const projectRows = projects.map(p => `
        <li class="py-3 break-inside-avoid border-b border-stone-200 dark:border-stone-800">
            <div class="flex justify-between items-baseline gap-4">
                <h3 class="font-medium"><a href="${projectHref(p)}" class="text-stone-900 dark:text-white hover:text-brand-600 dark:hover:text-brand-500 transition-colors">${p.title}</a></h3>
                ${statusBadge(p.status)}
            </div>
            <p class="mt-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">${p.summary}</p>
        </li>
    `).join('');

    app.innerHTML = `<div class="hidden print:block mb-4"><p class="text-3xl font-semibold">${profile.name}</p><p class="text-lg">${profile.title}</p></div>
        <div class="print:hidden">${pageHeader(t('Resume'), `cat ${t('~/resume')}`)}</div>`
        + `
        <div class="mb-12 max-w-2xl flex flex-col sm:flex-row sm:justify-between items-start gap-4">
            <ul class="font-mono text-xs tracking-tight sm:tracking-normal" aria-label="${t('Contact')}">${contact}</ul>
            <button type="button" onclick="print()"
                class="print:hidden shrink-0 min-h-11 px-4 rounded border border-stone-300 dark:border-stone-700 font-mono text-xs text-stone-700 dark:text-stone-300 hover:border-brand-500 dark:hover:border-brand-500 transition">${t('Save as PDF')}</button>
        </div>

        <section class="mb-12">
            <h2 class="label mb-4">${t('About')}</h2>
            <p class="max-w-2xl leading-relaxed text-stone-700 dark:text-stone-300">${profile.bio}</p>
            ${profile.quote ? `<p class="print:hidden mt-4 text-sm text-stone-500 dark:text-stone-400">“${profile.quote}” — ${profile.quoteAuthor}</p>` : ''}
        </section>

        <section class="mb-12">
            <h2 class="label mb-6">${t('Education')}</h2>
            <ol class="max-w-2xl">${jobs}</ol>
        </section>

        <section class="mb-12">
            <h2 class="label mb-4">${t('Projects')}</h2>
            <ul class="max-w-2xl border-t border-stone-200 dark:border-stone-800">${projectRows}</ul>
        </section>

        ${skillRows ? `
        <section class="break-inside-avoid">
            <h2 class="label mb-4">${t('Skills & languages')}</h2>
            <dl class="max-w-2xl grid grid-cols-[8rem_1fr] sm:grid-cols-[10rem_1fr] text-sm border-t border-stone-200 dark:border-stone-800">${skillRows}</dl>
        </section>` : ''}
    `;
    return t('Resume');
}

function renderBlog(postId = null) {
    const post = postId && findPost(postId);
    if (post) return renderPost(post);

    const cards = sortedPosts().map(p => `
        <a href="${postHref(p.id)}" class="card group block p-6">
            <div class="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-2">
                <h2 class="text-lg font-semibold text-stone-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-500 transition-colors">${p.title}</h2>
                <span class="font-mono text-xs text-stone-500 dark:text-stone-400 whitespace-nowrap">${postDate(p)}</span>
            </div>
            <p class="text-sm leading-relaxed text-stone-600 dark:text-stone-400 mb-3">${p.excerpt}</p>
            <p class="font-mono text-xs text-stone-500 dark:text-stone-400">${p.entries.length} ${t(p.entries.length === 1 ? 'entry' : 'entries')}</p>
        </a>
    `).join('');

    app.innerHTML = pageHeader(t('Logs & Notes'), 'ls ~/blog', t('Running logs of what I build and learn, newest first.'))
        + `<div class="space-y-4">${cards}</div>`;
    return 'Blog';
}

// Network map for a post's `topology` (see the HomeLab post in data.js)
function renderTopology(map) {
    const chips = items => `<ul class="nm-chips">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

    const pool = p => {
        const parity = Number((p.layout.match(/Z(\d)/) || [0, 1])[1]); // RAID-Z1 → 1 disk's worth of parity
        const disks = Array.from({ length: p.disks }, (_, i) =>
            `<span class="nm-disk ${i >= p.disks - parity ? 'is-parity' : ''}"></span>`).join('');
        return `
            <div>
                <p class="nm-label">Pool “${p.name}” · ${p.layout}</p>
                <div class="nm-disks" aria-hidden="true">${disks}</div>
                <p class="nm-small">${p.disks} × ${p.diskSize}, ${p.usable} ${t('usable')}, ${parity === 1 ? t('one disk') : `${parity} ${t('disks')}`} ${t('of parity')} · ${spanish ? `snapshots ${p.snapshots}` : `${p.snapshots} snapshots`}</p>
            </div>`;
    };

    const node = n => `
        <div class="nm-node">
            <div>
                <p class="nm-role">${n.role}</p>
                <h3 class="nm-name">${n.name}</h3>
                <p class="nm-small">${n.hw}</p>
                <p class="nm-os">${n.os}</p>
            </div>
            ${n.gpu ? `<p class="nm-gpu">${n.gpu}</p>` : ''}
            ${n.pool ? pool(n.pool) : ''}
            ${(n.groups || []).map(g => `<div><p class="nm-label">${g.label}</p>${chips(g.items)}</div>`).join('')}
            ${n.attached ? `
            <div class="nm-attached">
                <span class="nm-link">${n.attached.link}</span>
                <p class="nm-name text-sm">${n.attached.name}</p>
                <ul class="nm-list">${n.attached.items.map(i => `<li>${i}</li>`).join('')}</ul>
            </div>` : ''}
        </div>`;

    return `
        <figure class="netmap" aria-label="${t('Network map')}">
            <ol class="nm-uplink">${map.uplink.map(u => `<li>${u}</li>`).join('')}</ol>
            <div class="nm-nodes">${map.nodes.map(node).join('')}</div>
            ${map.note ? `<p class="nm-note"><span class="nm-label inline">${t('Power')}</span> ${map.note}</p>` : ''}
        </figure>`;
}

function renderPost(post) {
    const slug = postSlug(post);
    const project = projects.find(p => p.relatedPostId === post.id);
    const n = post.entries.length;

    const toc = n > 2 ? `
        <nav aria-label="${t('Entries')}" class="mb-10 p-4 rounded-lg border border-stone-200 dark:border-stone-800">
            <p class="label mb-2">${t('Entries')}</p>
            <ol class="text-sm">
                ${post.entries.map(e => `
                <li><a href="#${entryId(e)}" class="group grid grid-cols-[6.5rem_1fr] gap-3 py-1.5">
                    <span class="font-mono text-xs text-stone-500 dark:text-stone-400 pt-0.5">${e.date}</span>
                    <span class="text-stone-700 dark:text-stone-300 group-hover:text-brand-600 dark:group-hover:text-brand-500">${e.title}</span>
                </a></li>`).join('')}
            </ol>
        </nav>` : '';

    const entries = post.entries.map(e => `
        <section id="${entryId(e)}" class="scroll-mt-24 py-10 border-t border-stone-200 dark:border-stone-800">
            <p class="font-mono text-xs text-stone-500 dark:text-stone-400 mb-1">${e.date}</p>
            <h2 class="group text-xl font-semibold text-stone-900 dark:text-white mb-4">
                ${e.title}
                <a href="#${entryId(e)}" aria-label="${t('Link to this entry')}" class="ml-1 inline-flex align-middle text-base text-stone-400 dark:text-stone-500 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-brand-600 dark:hover:text-brand-500">${icon('hash')}</a>
            </h2>
            <div class="post-body">${e.body}</div>
        </section>
    `).join('');

    app.innerHTML = `
        <a href="?section=blog" class="link inline-flex items-center gap-2 mb-6 py-2 font-mono text-sm">${icon('arrow-left')} cd ~/blog</a>
        <article>
            <header class="mb-8 max-w-2xl">
                <p class="prompt mb-2 break-all">cat ~/blog/${slug}.md</p>
                <h1 tabindex="-1" class="text-3xl font-semibold tracking-tight text-stone-900 dark:text-white mb-3 focus:outline-none">${post.title}</h1>
                <p class="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                    <span>${t('updated')} ${postDate(post)}</span>
                    <span>${n} ${t(n === 1 ? 'entry' : 'entries')}</span>
                    ${project ? `<a href="${projectHref(project)}" class="link">${t('~/projects')}/${project.slug}</a>` : ''}
                </p>
            </header>
            ${post.intro ? `<p class="max-w-2xl text-lg leading-relaxed text-stone-700 dark:text-stone-300 mb-8">${post.intro}</p>` : ''}
            ${post.topology ? `<section class="mb-12" aria-labelledby="overview-title"><h2 id="overview-title" class="label mb-3">${t('System overview')}</h2>${renderTopology(post.topology)}</section>` : ''}
            <div class="max-w-2xl">
                ${toc}
                ${entries}
            </div>
        </article>
    `;
    return post.title;
}

route();
