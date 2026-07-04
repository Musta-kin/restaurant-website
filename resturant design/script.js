(function() {
    "use strict";

    // ---------- menu data ----------
    const menuItems = [
        { id: 1, name: 'burrata & fig', desc: 'toasted sourdough · honey · black pepper', price: '$18', tag: 'starter', category: 'appetizers', badge: '🔥 new', img: '' },
        { id: 2, name: 'grilled octopus', desc: 'chickpea puree · smoked paprika · salsa verde', price: '$32', tag: 'main', category: 'mains', badge: '★ signature', img: '' },
        { id: 3, name: 'lamb rack', desc: 'herb crust · mint jelly · seasonal roots', price: '$44', tag: 'main', category: 'mains', badge: '', img: '' },
        { id: 4, name: 'dark chocolate tart', desc: 'sea salt · olive oil · vanilla bean', price: '$14', tag: 'dessert', category: 'desserts', badge: '🍫 house', img: '' },
        { id: 5, name: 'smoked old fashioned', desc: 'rye · orange · cherry · smoked glass', price: '$16', tag: 'cocktail', category: 'cocktails', badge: '🥃 barrel', img: '' },
        { id: 6, name: 'truffle fries', desc: 'parmesan · garlic aioli · parsley', price: '$12', tag: 'starter', category: 'appetizers', badge: '', img: '' },
        { id: 7, name: 'wagyu steak', desc: 'charred · bone marrow butter · roasted garlic', price: '$68', tag: 'main', category: 'mains', badge: '🥩 prime', img: '' },
        { id: 8, name: 'negroni', desc: 'gin · campari · sweet vermouth · orange', price: '$14', tag: 'cocktail', category: 'cocktails', badge: '🍊 classic', img: '' },
    ];

    const wineList = [
        { name: 'Château Margaux', region: 'Bordeaux, France', price: '$320', type: 'red' },
        { name: 'Domaine de la Romanée-Conti', region: 'Burgundy, France', price: '$480', type: 'red' },
        { name: 'Sassicaia', region: 'Tuscany, Italy', price: '$180', type: 'red' },
        { name: 'Cloudy Bay Sauvignon Blanc', region: 'Marlborough, NZ', price: '$55', type: 'white' },
        { name: 'Opus One', region: 'Napa Valley, USA', price: '$280', type: 'red' },
        { name: 'Château d\'Yquem', region: 'Sauternes, France', price: '$220', type: 'dessert' },
    ];

    // ---------- DOM refs ----------
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    const themeToggle = document.getElementById('themeToggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = {
        menu: document.getElementById('page-menu'),
        wine: document.getElementById('page-wine'),
        reserve: document.getElementById('page-reserve'),
        story: document.getElementById('page-story'),
    };
    const menuGrid = document.getElementById('menuGrid');
    const wineGrid = document.getElementById('wineGrid');
    const stripItems = document.querySelectorAll('.strip-item');
    const reserveForm = document.getElementById('reserveForm');

    // ---------- theme management ----------
    let currentTheme = localStorage.getItem('noir_theme') || 'dark';

    function setTheme(theme) {
        document.body.setAttribute('data-theme', theme);
        currentTheme = theme;
        localStorage.setItem('noir_theme', theme);
        const icon = themeToggle.querySelector('i');
        icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }

    themeToggle.addEventListener('click', () => {
        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    // load saved theme
    setTheme(currentTheme);

    // ---------- custom cursor ----------
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
    });

    function animateRing() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        requestAnimationFrame(animateRing);
    }
    animateRing();

    const interactives = document.querySelectorAll('a, button, .menu-card, .strip-item, .nav-link, .wine-card, .info-card');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            dot.classList.add('active');
            ring.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            dot.classList.remove('active');
            ring.classList.remove('active');
        });
    });

    if ('ontouchstart' in window) {
        dot.style.display = 'none';
        ring.style.display = 'none';
        document.body.style.cursor = 'auto';
    }

    // ---------- magnetic button ----------
    document.querySelectorAll('[data-magnetic]').forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            const strength = 20;
            this.style.transform = `translate(${x / strength}px, ${y / strength}px)`;
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0)';
        });
    });

    // ---------- render menu ----------
    function renderMenu(filter = 'all') {
        const filtered = filter === 'all' ? menuItems : menuItems.filter(item => item.category === filter);
        menuGrid.innerHTML = '';
        filtered.forEach((item, index) => {
            const card = document.createElement('article');
            card.className = 'menu-card';
            card.dataset.category = item.category;
            card.style.animationDelay = (index * 0.05) + 's';

            const colors = ['#222', '#333', '#444', '#555', '#666', '#777', '#222', '#333'];
            const color = colors[index % colors.length];
            const imgUrl = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='${color}'/%3E%3Ccircle cx='200' cy='150' r='60' fill='%23b8860b' opacity='0.2'/%3E%3C/svg%3E`;

            card.innerHTML = `
                <div class="card-media" style="background-image: url('${imgUrl}');">
                    ${item.badge ? `<div class="card-badge">${item.badge}</div>` : ''}
                </div>
                <div class="card-content">
                    <h3 class="dish-name">${item.name}</h3>
                    <p class="dish-desc">${item.desc}</p>
                    <div class="dish-meta">
                        <span class="dish-price">${item.price}</span>
                        <span class="dish-tag">${item.tag}</span>
                    </div>
                </div>
            `;
            menuGrid.appendChild(card);
        });

        // trigger reveal
        setTimeout(() => {
            document.querySelectorAll('.menu-card').forEach(card => {
                card.classList.add('revealed');
            });
        }, 50);
    }

    // ---------- render wine ----------
    function renderWine() {
        wineGrid.innerHTML = '';
        wineList.forEach((wine, index) => {
            const card = document.createElement('div');
            card.className = 'wine-card';
            card.style.animationDelay = (index * 0.08) + 's';
            const icon = wine.type === 'red' ? 'fa-wine-glass-alt' : 
                         wine.type === 'white' ? 'fa-wine-bottle' : 'fa-glass-cheers';
            card.innerHTML = `
                <i class="fas ${icon}"></i>
                <h3>${wine.name}</h3>
                <div class="wine-region">${wine.region}</div>
                <div class="wine-price">${wine.price}</div>
            `;
            wineGrid.appendChild(card);
        });

        setTimeout(() => {
            document.querySelectorAll('.wine-card').forEach(card => {
                card.classList.add('revealed');
            });
        }, 50);
    }

    // ---------- page navigation ----------
    function showPage(pageId) {
        // hide all pages
        Object.keys(pages).forEach(key => {
            pages[key].classList.remove('active');
        });
        // show target
        if (pages[pageId]) {
            pages[pageId].classList.add('active');
        }

        // update nav
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageId) {
                link.classList.add('active');
            }
        });

        // render content if needed
        if (pageId === 'menu') renderMenu(getActiveFilter());
        if (pageId === 'wine') renderWine();
    }

    function getActiveFilter() {
        const active = document.querySelector('.strip-item.active');
        return active ? active.dataset.filter : 'all';
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            if (page) showPage(page);
        });
    });

    // ---------- category filter ----------
    stripItems.forEach(item => {
        item.addEventListener('click', function() {
            stripItems.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            const filter = this.dataset.filter;
            renderMenu(filter);
        });
    });

    // ---------- reserve form ----------
    reserveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reserveName').value;
        const email = document.getElementById('reserveEmail').value;
        const date = document.getElementById('reserveDate').value;
        const guests = document.getElementById('reserveGuests').value;
        const notes = document.getElementById('reserveNotes').value;

        if (name && email && date && guests) {
            alert(`✨ Thank you ${name}! Your reservation for ${guests} on ${date} has been received. We'll email you at ${email} to confirm.`);
            reserveForm.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });

    // ---------- scroll parallax (menu only) ----------
    function handleParallax() {
        const scrollY = window.scrollY;
        const hero = document.querySelector('.menu-hero');
        if (hero && pages.menu.classList.contains('active')) {
            hero.style.transform = `translateY(${scrollY * 0.03}px)`;
        }
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                handleParallax();
                ticking = false;
            });
            ticking = true;
        }
    });

    // ---------- init ----------
    renderMenu('all');
    renderWine();
    showPage('menu');

    // ensure theme toggle icon is correct
    setTheme(currentTheme);

    console.log('✦ NOIR · light/dark theme, wine, reserve, story pages active');
})();