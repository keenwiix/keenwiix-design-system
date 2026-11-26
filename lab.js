/* ============================================
   KEENWIIX LAB — DATA + INTERACTIONS
   Loaded after ds.js on lab pages
   ============================================ */

(function () {
    'use strict';

    /* ----------------------------------------
       DATA — 30 palettes
       ---------------------------------------- */
    const palettes = [
        { name: 'Cloud Dancer',      tags: ['Calm', 'Dark'],      colors: ['#0B0B0B', '#2B2B2B', '#A8A29A', '#E6E2D8', '#F2F0EA'] },
        { name: 'Walnut Retro',      tags: ['Earthy', 'Retro'],   colors: ['#2B1D16', '#6B4A33', '#C49A6C', '#E8D8C3', '#F5EEE4'] },
        { name: 'Sage & Stone',      tags: ['Calm', 'Earthy'],    colors: ['#1F2621', '#4A5D4E', '#8FA98B', '#D9E0D2', '#F4F1E8'] },
        { name: 'Dusty Pink × Camel',tags: ['Pastel', 'Earthy'],  colors: ['#2A2320', '#8C6A56', '#C99A8A', '#E8CFC2', '#F6EFE8'] },
        { name: 'Neon Shock',        tags: ['Bold', 'Digital'],   colors: ['#0E0E0E', '#1B1B1B', '#AAFF00', '#FFE000', '#FF3D81'] },
        { name: 'Mermaidcore',       tags: ['Digital', 'Pastel'], colors: ['#191970', '#00CED1', '#8A2BE2', '#C7D6E8', '#E6F7F5'] },
        { name: 'Soft Surrealism',   tags: ['Pastel', 'Digital'], colors: ['#1A1A2E', '#E6E6FA', '#FFCB9A', '#A8C8EC', '#F7F2EC'] },
        { name: 'Clubroom Contrast', tags: ['Dark', 'Editorial'], colors: ['#0A0A0A', '#1C1A17', '#C9A227', '#EDE3CF', '#7A1F2B'] },
        { name: 'Thermal Glow',      tags: ['Bold', 'Digital'],   colors: ['#12061E', '#6D28D9', '#F43F5E', '#FB923C', '#FDE68A'] },
        { name: 'Tangerine Disco',   tags: ['Retro', 'Bold'],      colors: ['#2B0F0A', '#E2481F', '#FF8A3D', '#9AD8B6', '#F6E7D2'] },
        { name: 'Olive Ink',         tags: ['Earthy', 'Editorial'],colors: ['#141A12', '#3E4A32', '#7C8B5A', '#B9BF9E', '#EFEFE2'] },
        { name: 'Clay & Cream',      tags: ['Earthy', 'Calm'],     colors: ['#2E211B', '#8B5E45', '#C68F6A', '#EBD3BB', '#FBEFE2'] },
        { name: 'Moss Fog',          tags: ['Calm', 'Earthy'],     colors: ['#18201B', '#3F5247', '#7E9B87', '#BFCFBF', '#F0F2EA'] },
        { name: 'Lavender Dusk',     tags: ['Pastel', 'Calm'],     colors: ['#1C1830', '#4B3F72', '#9A86C4', '#D8CDEA', '#F4F0F8'] },
        { name: 'Butter & Ink',      tags: ['Editorial', 'Bold'],  colors: ['#111111', '#3A3320', '#E8C95C', '#F1E3B0', '#FAF6E8'] },
        { name: 'Coral Reef',        tags: ['Bold', 'Pastel'],     colors: ['#14202B', '#2E6F82', '#6FC2B8', '#FFB39A', '#FFF0E4'] },
        { name: 'Cobalt Paper',      tags: ['Digital', 'Editorial'],colors:['#0C1A33', '#1E4FA3', '#5B8FE6', '#C6D9F5', '#F2F6FC'] },
        { name: 'Espresso Tonic',    tags: ['Dark', 'Earthy'],     colors: ['#17100C', '#3B241A', '#A86B45', '#D9B48C', '#F4E6D4'] },
        { name: 'Pistachio Dream',   tags: ['Pastel', 'Calm'],     colors: ['#1B2417', '#5A7A46', '#A9C47F', '#DDE9C6', '#F6F8ED'] },
        { name: 'Berry Sorbet',      tags: ['Bold', 'Pastel'],     colors: ['#241226', '#6E2A5B', '#C25A92', '#F0AEC4', '#FCE8EE'] },
        { name: 'Slate Blue',        tags: ['Calm', 'Digital'],    colors: ['#0F1720', '#25384A', '#5D7C94', '#A9BECD', '#EAF1F5'] },
        { name: 'Cherry Cola',       tags: ['Retro', 'Dark'],      colors: ['#16090B', '#4A121B', '#9E2333', '#E36A72', '#F6D9D2'] },
        { name: 'Sunwashed Soft',    tags: ['Pastel', 'Calm'],     colors: ['#2A2620', '#7B705C', '#C4B49B', '#E4D8C6', '#F6F1E7'] },
        { name: 'Electric Bloom',    tags: ['Bold', 'Digital'],    colors: ['#100A1A', '#7C2AE8', '#FF4FB8', '#FFD23F', '#E9F7FF'] },
        { name: 'Sepia Archive',     tags: ['Editorial', 'Retro'], colors: ['#1A1510', '#5A4432', '#A78462', '#DCC3A3', '#F4EAD9'] },
        { name: 'Copper Rain',       tags: ['Dark', 'Earthy'],     colors: ['#1A1110', '#5A332B', '#B46A52', '#E0A88F', '#F8E6D9'] },
        { name: 'Glacier Mint',      tags: ['Calm', 'Digital'],    colors: ['#0C1A1B', '#1E4A4D', '#55A6A3', '#BFE3DF', '#F0FAF7'] },
        { name: 'Powder & Steel',    tags: ['Pastel', 'Calm'],     colors: ['#1C2126', '#4A5866', '#8DA0B3', '#CBD6E0', '#F2F6F9'] },
        { name: 'Marigold',          tags: ['Bold', 'Retro'],      colors: ['#211507', '#7A4A0B', '#E29B1E', '#F5C85A', '#FDF0CF'] },
        { name: 'Ink & Blush',       tags: ['Editorial', 'Pastel'],colors: ['#12100F', '#3D3532', '#C69B8E', '#E9D2C9', '#FAF1EB'] }
    ];

    /* ----------------------------------------
       DATA — 33 typefaces
       ---------------------------------------- */
    const fonts = [
        { name: 'Inter',                 cat: 'Sans',        stack: "'Inter', sans-serif",                 sample: 'Clarity at every size.' },
        { name: 'Geist',                 cat: 'Sans',        stack: "'Geist', sans-serif",                 sample: 'Built for the screen.' },
        { name: 'DM Sans',               cat: 'Sans',        stack: "'DM Sans', sans-serif",               sample: 'Friendly, never loud.' },
        { name: 'Manrope',               cat: 'Sans',        stack: "'Manrope', sans-serif",               sample: 'Modern with manners.' },
        { name: 'Onest',                 cat: 'Sans',        stack: "'Onest', sans-serif",                 sample: 'Warm and quiet.' },
        { name: 'Figtree',               cat: 'Sans',        stack: "'Figtree', sans-serif",               sample: 'Soft edges, sharp mind.' },
        { name: 'Plus Jakarta Sans',     cat: 'Sans',        stack: "'Plus Jakarta Sans', sans-serif",     sample: 'Structure with warmth.' },
        { name: 'Outfit',                cat: 'Sans',        stack: "'Outfit', sans-serif",                sample: 'Geometric and open.' },
        { name: 'Work Sans',             cat: 'Sans',        stack: "'Work Sans', sans-serif",             sample: 'Made to work hard.' },
        { name: 'Poppins',               cat: 'Sans',        stack: "'Poppins', sans-serif",               sample: 'Circles with confidence.' },
        { name: 'Space Grotesk',         cat: 'Display',     stack: "'Space Grotesk', sans-serif",         sample: 'A system, not a style guide.', cls: 'lg' },
        { name: 'Bricolage Grotesque',   cat: 'Display',     stack: "'Bricolage Grotesque', sans-serif",   sample: 'Built with opinion.', cls: 'xl' },
        { name: 'Syne',                  cat: 'Display',     stack: "'Syne', sans-serif",                  sample: 'SHIP WITH CHARACTER', cls: 'lg upper' },
        { name: 'Unbounded',             cat: 'Display',     stack: "'Unbounded', sans-serif",             sample: 'Future-facing form.', cls: 'lg' },
        { name: 'Oswald',                cat: 'Display',     stack: "'Oswald', sans-serif",                sample: 'TIGHT AND DRAMA', cls: 'lg upper' },
        { name: 'Anton',                 cat: 'Display',     stack: "'Anton', sans-serif",                 sample: 'ONE LINE. ALL IN.', cls: 'lg upper' },
        { name: 'Instrument Serif',      cat: 'Serif',       stack: "'Instrument Serif', serif",           sample: 'Quietly loud.', cls: 'xl' },
        { name: 'Fraunces',              cat: 'Serif',       stack: "'Fraunces', serif",                   sample: 'Made by human hands.', cls: 'lg' },
        { name: 'Playfair Display',      cat: 'Serif',       stack: "'Playfair Display', serif",           sample: 'Editorial authority.', cls: 'lg' },
        { name: 'Lora',                  cat: 'Serif',       stack: "'Lora', serif",                       sample: 'A slower read.' },
        { name: 'Newsreader',            cat: 'Serif',       stack: "'Newsreader', serif",                 sample: 'softly, with intent', cls: 'lg', extra: 'font-style:italic;' },
        { name: 'Gloock',                cat: 'Serif',       stack: "'Gloock', serif",                     sample: 'Permanent, not nostalgic.', cls: 'lg' },
        { name: 'DM Serif Display',      cat: 'Serif',       stack: "'DM Serif Display', serif",           sample: 'High contrast, low noise.', cls: 'lg' },
        { name: 'Crimson Pro',           cat: 'Serif',       stack: "'Crimson Pro', serif",                sample: 'Books, but make it web.' },
        { name: 'Geist Mono',            cat: 'Mono',        stack: "'Geist Mono', monospace",             sample: '#AAFF00 · 01 · TOKENS', cls: 'sm' },
        { name: 'JetBrains Mono',        cat: 'Mono',        stack: "'JetBrains Mono', monospace",         sample: 'const calm = true;', cls: 'sm' },
        { name: 'IBM Plex Mono',         cat: 'Mono',        stack: "'IBM Plex Mono', monospace",          sample: '--token: value;', cls: 'sm' },
        { name: 'Space Mono',            cat: 'Mono',        stack: "'Space Mono', monospace",             sample: 'LAB / 2026', cls: 'sm' },
        { name: 'Atkinson Hyperlegible', cat: 'Accessible',  stack: "'Atkinson Hyperlegible', sans-serif", sample: 'Readable is beautiful.' },
        { name: 'Inclusive Sans',        cat: 'Accessible',  stack: "'Inclusive Sans', sans-serif",        sample: 'Designed for every reader.' },
        { name: 'Lexend',                cat: 'Accessible',  stack: "'Lexend', sans-serif",                sample: 'Focus without friction.' },
        { name: 'Caveat',                cat: 'Handwritten', stack: "'Caveat', cursive",                   sample: 'a little human touch', cls: 'xl' },
        { name: 'Shantell Sans',         cat: 'Handwritten', stack: "'Shantell Sans', cursive",            sample: 'handmade, not messy', cls: 'lg' }
    ];

    const pairings = [
        { a: 'Instrument Serif', b: 'Geist',             note: 'Editorial headline, quiet product UI.' },
        { a: 'Bricolage Grotesque', b: 'Inter',           note: 'Character only in the headline.' },
        { a: 'Syne', b: 'Onest',                          note: 'Graphic display, warm body.' },
        { a: 'Geist', b: 'Geist Mono',                    note: 'Product and code, one voice.' },
        { a: 'Fraunces', b: 'DM Sans',                    note: 'Warm editorial with a friendly body.' },
        { a: 'Gloock', b: 'Figtree',                      note: 'High contrast softened by rounded Sans.' },
        { a: 'Space Grotesk', b: 'Inter',                 note: 'The current Keenwiix system.' },
        { a: 'Playfair Display', b: 'Lora',               note: 'Two serifs, different weights of history.' },
        { a: 'Anton', b: 'Atkinson Hyperlegible',         note: 'Loud statement, accessible reading.' },
        { a: 'Caveat', b: 'Manrope',                      note: 'Handwritten accent over calm structure.' },
        { a: 'Unbounded', b: 'Figtree',                   note: 'Futuristic display, soft companion.' },
        { a: 'Newsreader Italic', b: 'Work Sans',         note: 'Emphasis word, workhorse body.' }
    ];

    /* ----------------------------------------
       SHARED HELPERS
       ---------------------------------------- */
    const toast = document.getElementById('lab-toast');
    let toastTimer = null;

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 1600);
    }

    async function copyText(text, message) {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                throw new Error('Clipboard API unavailable');
            }
        } catch (err) {
            const area = document.createElement('textarea');
            area.value = text;
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            try { document.execCommand('copy'); } catch (e) { /* ignore */ }
            document.body.removeChild(area);
        }
        showToast(message || 'Copied');
    }

    function observeReveals(nodes) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || !('IntersectionObserver' in window)) {
            nodes.forEach(el => el.classList.add('animate'));
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
        nodes.forEach(el => observer.observe(el));
    }

    function slug(value) {
        return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    function cssForPalette(p) {
        return [
            ':root {',
            `  --bg: ${p.colors[0]};`,
            `  --surface: ${p.colors[1]};`,
            `  --border: ${p.colors[2]};`,
            `  --accent: ${p.colors[3]};`,
            `  --text: ${p.colors[4]};`,
            '}'
        ].join('\n');
    }

    function buildFilters(container, values, active, onSelect) {
        if (!container) return;
        container.innerHTML = values.map(value =>
            `<button class="filter-btn${value === active ? ' active' : ''}" data-filter="${value}">${value}</button>`
        ).join('');
        container.addEventListener('click', (event) => {
            const button = event.target.closest('.filter-btn');
            if (!button) return;
            active = button.dataset.filter;
            container.querySelectorAll('.filter-btn').forEach(el => el.classList.toggle('active', el === button));
            onSelect(active);
        });
    }

    /* ----------------------------------------
       COLOR LAB PAGE
       ---------------------------------------- */
    const paletteGrid = document.getElementById('palette-grid');

    if (paletteGrid) {
        const preview = document.getElementById('palette-preview');
        const previewBars = document.getElementById('preview-bars');
        const previewName = document.getElementById('preview-name');
        const paletteSearch = document.getElementById('palette-search');
        const filterBar = document.getElementById('palette-filters');

        let activeFilter = 'All';
        let query = '';
        const moods = ['All'].concat(Array.from(new Set(palettes.reduce((all, p) => all.concat(p.tags), []))));

        buildFilters(filterBar, moods, activeFilter, (value) => {
            activeFilter = value;
            renderPalettes();
        });

        function renderPalettes() {
            const list = palettes.filter((p) => {
                const matchesFilter = activeFilter === 'All' || p.tags.includes(activeFilter);
                const haystack = (p.name + ' ' + p.tags.join(' ') + ' ' + p.colors.join(' ')).toLowerCase();
                return matchesFilter && haystack.includes(query);
            });

            paletteGrid.innerHTML = list.map((p) => {
                const index = palettes.indexOf(p);
                return `
                <article class="palette-card" data-index="${index}" tabindex="0" role="button" aria-label="Preview ${p.name}">
                    <div class="palette-card-head">
                        <span class="idx">${String(index + 1).padStart(2, '0')}</span>
                        <h3>${p.name}</h3>
                    </div>
                    <div class="palette-tags">
                        ${p.tags.map(tag => `<span class="palette-tag">${tag}</span>`).join('')}
                    </div>
                    <div class="palette-strip">
                        ${p.colors.map(color => `<span style="background:${color}"></span>`).join('')}
                    </div>
                    <div class="palette-hexes">
                        ${p.colors.map(color => `<button class="hex-btn" data-hex="${color}">${color}</button>`).join('')}
                    </div>
                    <div class="palette-actions">
                        <button class="mini-btn" data-action="copy-css" data-index="${index}">Copy CSS variables</button>
                        <button class="mini-btn" data-action="copy-name" data-index="${index}">Copy name</button>
                    </div>
                </article>`;
            }).join('');

            if (!list.length) {
                paletteGrid.innerHTML = '<p class="lab-note">No palettes match that search. Try another mood or hex.</p>';
                return;
            }

            observeReveals(Array.from(paletteGrid.querySelectorAll('.palette-card')));
            if (preview && list.length) applyPreview(palettes.indexOf(list[0]));
        }

        function applyPreview(index) {
            const p = palettes[index];
            if (!p || !preview) return;

            preview.style.setProperty('--pv-bg', p.colors[0]);
            preview.style.setProperty('--pv-surface', p.colors[1]);
            preview.style.setProperty('--pv-accent', p.colors[4]);
            preview.style.setProperty('--pv-text', p.colors[4]);
            preview.style.setProperty('--pv-muted', p.colors[3]);

            if (previewBars) {
                Array.from(previewBars.children).forEach((bar, i) => {
                    bar.style.background = p.colors[i];
                });
            }
            if (previewName) previewName.textContent = p.name;

            paletteGrid.querySelectorAll('.palette-card').forEach(card => {
                card.classList.toggle('active', Number(card.dataset.index) === index);
            });
        }

        paletteGrid.addEventListener('click', (event) => {
            const hexButton = event.target.closest('.hex-btn');
            if (hexButton) {
                event.stopPropagation();
                copyText(hexButton.dataset.hex, `${hexButton.dataset.hex} copied`);
                hexButton.classList.add('copied');
                setTimeout(() => hexButton.classList.remove('copied'), 1200);
                return;
            }

            const actionButton = event.target.closest('[data-action]');
            if (actionButton) {
                event.stopPropagation();
                const index = Number(actionButton.dataset.index);
                if (actionButton.dataset.action === 'copy-css') {
                    copyText(cssForPalette(palettes[index]), `CSS copied — ${palettes[index].name}`);
                } else {
                    copyText(palettes[index].name, 'Name copied');
                }
                return;
            }

            const card = event.target.closest('.palette-card');
            if (card) applyPreview(Number(card.dataset.index));
        });

        paletteGrid.addEventListener('keydown', (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            const card = event.target.closest('.palette-card');
            if (card) {
                event.preventDefault();
                applyPreview(Number(card.dataset.index));
            }
        });

        if (paletteSearch) {
            paletteSearch.addEventListener('input', () => {
                query = paletteSearch.value.toLowerCase().trim();
                renderPalettes();
            });
        }

        renderPalettes();
    }

    /* ----------------------------------------
       TYPE LAB PAGE
       ---------------------------------------- */
    const typeGrid = document.getElementById('type-grid');

    if (typeGrid) {
        const typeSearch = document.getElementById('type-search');
        const typeFilterBar = document.getElementById('type-filters');
        const liveInput = document.getElementById('type-live-input');
        const pairingGrid = document.getElementById('pairing-grid');

        let activeTypeFilter = 'All';
        let typeQuery = '';
        let liveText = null;
        const categories = ['All'].concat(Array.from(new Set(fonts.map(font => font.cat))));

        buildFilters(typeFilterBar, categories, activeTypeFilter, (value) => {
            activeTypeFilter = value;
            renderTypes();
        });

        function renderTypes() {
            const list = fonts.filter((font) => {
                const matchesFilter = activeTypeFilter === 'All' || font.cat === activeTypeFilter;
                const haystack = (font.name + ' ' + font.cat + ' ' + font.stack).toLowerCase();
                return matchesFilter && haystack.includes(typeQuery);
            });

            typeGrid.innerHTML = list.map((font) => {
                const index = fonts.indexOf(font);
                return `
                <article class="type-card">
                    <div class="type-card-head">
                        <span class="idx">${String(index + 1).padStart(2, '0')}</span>
                        <h3>${font.name}</h3>
                        <span class="role">${font.cat}</span>
                    </div>
                    <div class="type-sample ${font.cls || ''}" style="font-family:${font.stack}; ${font.extra || ''}">${liveText || font.sample}</div>
                    <div class="type-card-foot">
                        <code>${font.stack}</code>
                        <button class="mini-btn" data-copy-font="${index}">Copy CSS</button>
                    </div>
                </article>`;
            }).join('');

            if (!list.length) {
                typeGrid.innerHTML = '<p class="lab-note">No typeface matches that search.</p>';
                return;
            }

            observeReveals(Array.from(typeGrid.querySelectorAll('.type-card')));
        }

        typeGrid.addEventListener('click', (event) => {
            const button = event.target.closest('[data-copy-font]');
            if (!button) return;
            const font = fonts[Number(button.dataset.copyFont)];
            copyText(`font-family: ${font.stack};`, `${font.name} CSS copied`);
        });

        if (typeSearch) {
            typeSearch.addEventListener('input', () => {
                typeQuery = typeSearch.value.toLowerCase().trim();
                renderTypes();
            });
        }

        if (liveInput) {
            liveInput.addEventListener('input', () => {
                liveText = liveInput.textContent.trim() || 'Design is how it feels.';
                typeGrid.querySelectorAll('.type-sample').forEach(el => {
                    el.textContent = liveText;
                });
            });
        }

        if (pairingGrid) {
            pairingGrid.innerHTML = pairings.map(pair => `
                <div class="pairing-card">
                    <span class="pair-title">Pairing</span>
                    <span class="pair-a">${pair.a}</span>
                    <span class="pair-b">${pair.b}</span>
                    <p class="lab-note">${pair.note}</p>
                </div>
            `).join('');
        }

        renderTypes();
    }
})();
