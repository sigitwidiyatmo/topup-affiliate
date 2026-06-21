// Game data with affiliate links
const gameData = {
    'mobile-legends': {
        name: 'Mobile Legends',
        desc: 'Diamonds & Starlight',
        icon: 'fa-chess-knight',
        items: [
            { name: '86 Diamonds', price: 'Rp 19.000' },
            { name: '172 Diamonds', price: 'Rp 38.000' },
            { name: '257 Diamonds', price: 'Rp 57.000' },
            { name: '344 Diamonds', price: 'Rp 76.000' },
            { name: '514 Diamonds', price: 'Rp 114.000' },
            { name: '706 Diamonds', price: 'Rp 152.000' },
            { name: 'Starlight Pass', price: 'Rp 149.000' },
            { name: 'Twilight Pass', price: 'Rp 249.000' }
        ],
        platforms: [
            { name: 'UniPin', url: 'https://www.unipin.com/id/mobile-legends-affiliate', price: 'Rp 19.000' },
            { name: 'Codashop', url: 'https://www.codashop.com/id/mobile-legends-affiliate', price: 'Rp 19.500' },
            { name: 'BangJeFF', url: 'https://www.bangjeff.com/mobile-legends-affiliate', price: 'Rp 18.500' }
        ]
    },
    'free-fire': {
        name: 'Free Fire',
        desc: 'Diamonds & Membership',
        icon: 'fa-fire',
        items: [
            { name: '100 Diamonds', price: 'Rp 15.000' },
            { name: '310 Diamonds', price: 'Rp 46.000' },
            { name: '520 Diamonds', price: 'Rp 77.000' },
            { name: '1060 Diamonds', price: 'Rp 154.000' },
            { name: '2180 Diamonds', price: 'Rp 308.000' },
            { name: 'Weekly Membership', price: 'Rp 28.000' },
            { name: 'Monthly Membership', price: 'Rp 85.000' }
        ],
        platforms: [
            { name: 'UniPin', url: 'https://www.unipin.com/id/free-fire-affiliate', price: 'Rp 15.500' },
            { name: 'Codashop', url: 'https://www.codashop.com/id/free-fire-affiliate', price: 'Rp 15.000' },
            { name: 'BangJeFF', url: 'https://www.bangjeff.com/free-fire-affiliate', price: 'Rp 14.500' }
        ]
    },
    'genshin-impact': {
        name: 'Genshin Impact',
        desc: 'Genesis Crystals',
        icon: 'fa-star',
        items: [
            { name: '60 Genesis Crystals', price: 'Rp 16.000' },
            { name: '300+30 Genesis Crystals', price: 'Rp 79.000' },
            { name: '980+110 Genesis Crystals', price: 'Rp 249.000' },
            { name: '1980+260 Genesis Crystals', price: 'Rp 479.000' },
            { name: '3280+600 Genesis Crystals', price: 'Rp 799.000' },
            { name: '6480+1600 Genesis Crystals', price: 'Rp 1.599.000' },
            { name: 'Blessing of the Welkin Moon', price: 'Rp 75.000' }
        ],
        platforms: [
            { name: 'UniPin', url: 'https://www.unipin.com/id/genshin-impact-affiliate', price: 'Rp 16.500' },
            { name: 'Codashop', url: 'https://www.codashop.com/id/genshin-impact-affiliate', price: 'Rp 16.000' },
            { name: 'BangJeFF', url: 'https://www.bangjeff.com/genshin-impact-affiliate', price: 'Rp 15.500' }
        ]
    },
    'pubg-mobile': {
        name: 'PUBG Mobile',
        desc: 'UC (Unknown Cash)',
        icon: 'fa-crosshairs',
        items: [
            { name: '60 UC', price: 'Rp 15.000' },
            { name: '325 UC', price: 'Rp 75.000' },
            { name: '660 UC', price: 'Rp 150.000' },
            { name: '1800 UC', price: 'Rp 375.000' },
            { name: '3850 UC', price: 'Rp 750.000' },
            { name: '8100 UC', price: 'Rp 1.500.000' },
            { name: 'Royale Pass', price: 'Rp 150.000' }
        ],
        platforms: [
            { name: 'UniPin', url: 'https://www.unipin.com/id/pubg-mobile-affiliate', price: 'Rp 15.500' },
            { name: 'Codashop', url: 'https://www.codashop.com/id/pubg-mobile-affiliate', price: 'Rp 15.000' },
            { name: 'BangJeFF', url: 'https://www.bangjeff.com/pubg-mobile-affiliate', price: 'Rp 14.500' }
        ]
    },
    'valorant': {
        name: 'Valorant',
        desc: 'VP (Valorant Points)',
        icon: 'fa-shield-alt',
        items: [
            { name: '475 VP', price: 'Rp 55.000' },
            { name: '1000 VP', price: 'Rp 110.000' },
            { name: '2050 VP', price: 'Rp 220.000' },
            { name: '3650 VP', price: 'Rp 375.000' },
            { name: '5350 VP', price: 'Rp 550.000' },
            { name: '11000 VP', price: 'Rp 1.100.000' },
            { name: 'Battle Pass', price: 'Rp 110.000' }
        ],
        platforms: [
            { name: 'UniPin', url: 'https://www.unipin.com/id/valorant-affiliate', price: 'Rp 55.000' },
            { name: 'Codashop', url: 'https://www.codashop.com/id/valorant-affiliate', price: 'Rp 56.000' },
            { name: 'BangJeFF', url: 'https://www.bangjeff.com/valorant-affiliate', price: 'Rp 54.000' }
        ]
    },
    'honor-of-kings': {
        name: 'Honor of Kings',
        desc: 'Tokens',
        icon: 'fa-crown',
        items: [
            { name: '60 Tokens', price: 'Rp 15.000' },
            { name: '180 Tokens', price: 'Rp 45.000' },
            { name: '360 Tokens', price: 'Rp 89.000' },
            { name: '600 Tokens', price: 'Rp 149.000' },
            { name: '1200 Tokens', price: 'Rp 299.000' },
            { name: '2400 Tokens', price: 'Rp 599.000' },
            { name: 'Weekly Card', price: 'Rp 28.000' }
        ],
        platforms: [
            { name: 'UniPin', url: 'https://www.unipin.com/id/honor-of-kings-affiliate', price: 'Rp 15.500' },
            { name: 'Codashop', url: 'https://www.codashop.com/id/honor-of-kings-affiliate', price: 'Rp 15.000' },
            { name: 'BangJeFF', url: 'https://www.bangjeff.com/honor-of-kings-affiliate', price: 'Rp 14.500' }
        ]
    },
    'cod-mobile': {
        name: 'Call of Duty Mobile',
        desc: 'CP (COD Points)',
        icon: 'fa-fighter-jet',
        items: [
            { name: '80 CP', price: 'Rp 15.000' },
            { name: '400 CP', price: 'Rp 75.000' },
            { name: '800 CP', price: 'Rp 150.000' },
            { name: '2000 CP', price: 'Rp 375.000' },
            { name: '4000 CP', price: 'Rp 750.000' },
            { name: '10000 CP', price: 'Rp 1.500.000' },
            { name: 'Battle Pass', price: 'Rp 150.000' }
        ],
        platforms: [
            { name: 'UniPin', url: 'https://www.unipin.com/id/cod-mobile-affiliate', price: 'Rp 15.500' },
            { name: 'Codashop', url: 'https://www.codashop.com/id/cod-mobile-affiliate', price: 'Rp 15.000' },
            { name: 'BangJeFF', url: 'https://www.bangjeff.com/cod-mobile-affiliate', price: 'Rp 14.500' }
        ]
    },
    'lol-wild-rift': {
        name: 'Wild Rift',
        desc: 'Wild Cores',
        icon: 'fa-dragon',
        items: [
            { name: '425 Wild Cores', price: 'Rp 55.000' },
            { name: '725 Wild Cores', price: 'Rp 89.000' },
            { name: '1450 Wild Cores', price: 'Rp 175.000' },
            { name: '2500 Wild Cores', price: 'Rp 299.000' },
            { name: '5000 Wild Cores', price: 'Rp 599.000' },
            { name: 'Battle Pass', price: 'Rp 175.000' }
        ],
        platforms: [
            { name: 'UniPin', url: 'https://www.unipin.com/id/lol-wild-rift-affiliate', price: 'Rp 55.000' },
            { name: 'Codashop', url: 'https://www.codashop.com/id/lol-wild-rift-affiliate', price: 'Rp 56.000' },
            { name: 'BangJeFF', url: 'https://www.bangjeff.com/lol-wild-rift-affiliate', price: 'Rp 54.000' }
        ]
    },
    'steam': {
        name: 'Steam Wallet',
        desc: 'IDR & USD',
        icon: 'fab fa-steam',
        items: [
            { name: 'Rp 12.000', price: 'Rp 12.500' },
            { name: 'Rp 45.000', price: 'Rp 46.500' },
            { name: 'Rp 60.000', price: 'Rp 62.000' },
            { name: 'Rp 90.000', price: 'Rp 93.000' },
            { name: 'Rp 120.000', price: 'Rp 124.000' },
            { name: 'Rp 250.000', price: 'Rp 258.000' },
            { name: 'Rp 400.000', price: 'Rp 412.000' },
            { name: 'Rp 600.000', price: 'Rp 620.000' }
        ],
        platforms: [
            { name: 'UniPin', url: 'https://www.unipin.com/id/steam-wallet-affiliate', price: 'Rp 12.500' },
            { name: 'Codashop', url: 'https://www.codashop.com/id/steam-wallet-affiliate', price: 'Rp 12.500' },
            { name: 'BangJeFF', url: 'https://www.bangjeff.com/steam-wallet-affiliate', price: 'Rp 12.000' }
        ]
    },
    'unipin': {
        name: 'UniPin Voucher',
        desc: 'Various Games',
        icon: 'fa-ticket-alt',
        items: [
            { name: 'Rp 10.000', price: 'Rp 10.500' },
            { name: 'Rp 20.000', price: 'Rp 21.000' },
            { name: 'Rp 50.000', price: 'Rp 52.000' },
            { name: 'Rp 100.000', price: 'Rp 104.000' },
            { name: 'Rp 200.000', price: 'Rp 208.000' },
            { name: 'Rp 500.000', price: 'Rp 520.000' }
        ],
        platforms: [
            { name: 'UniPin', url: 'https://www.unipin.com/id/voucher-affiliate', price: 'Rp 10.500' },
            { name: 'Codashop', url: 'https://www.codashop.com/id/unipin-voucher-affiliate', price: 'Rp 10.500' },
            { name: 'BangJeFF', url: 'https://www.bangjeff.com/unipin-voucher-affiliate', price: 'Rp 10.000' }
        ]
    }
};

// Selected item and platform state
let selectedGame = null;
let selectedItem = null;
let selectedPlatform = null;

function showGameModal(gameKey) {
    const game = gameData[gameKey];
    if (!game) return;

    selectedGame = gameKey;
    selectedItem = null;
    selectedPlatform = null;

    // Update modal content
    document.getElementById('modalGameIcon').innerHTML = `<i class="fas ${game.icon}"></i>`;
    document.getElementById('modalGameTitle').textContent = game.name;
    document.getElementById('modalGameDesc').textContent = game.desc;

    // Clear previous selections
    document.getElementById('userId').value = '';
    document.getElementById('zoneId').value = '';

    // Populate items
    const itemsGrid = document.getElementById('itemsGrid');
    itemsGrid.innerHTML = '';

    game.items.forEach((item, index) => {
        const itemCard = document.createElement('div');
        itemCard.className = 'item-card';
        itemCard.innerHTML = `
            <span class="amount">${item.name}</span>
            <span class="price">${item.price}</span>
        `;
        itemCard.addEventListener('click', () => selectItem(index, itemCard));
        itemsGrid.appendChild(itemCard);
    });

    // Clear platforms
    const platformsContainer = document.getElementById('platformsComparison');
    platformsContainer.innerHTML = '';

    // Disable top-up button
    document.getElementById('topUpBtn').disabled = true;

    // Show modal
    document.getElementById('gameModal').classList.add('active');
}

function closeGameModal() {
    document.getElementById('gameModal').classList.remove('active');
    selectedGame = null;
    selectedItem = null;
    selectedPlatform = null;
}

function selectItem(index, element) {
    // Remove previous selection
    document.querySelectorAll('.item-card').forEach(card => card.classList.remove('selected'));

    // Add selection
    element.classList.add('selected');
    selectedItem = index;

    // Show platforms comparison
    showPlatforms();
}

function showPlatforms() {
    if (!selectedGame || selectedItem === null) return;

    const game = gameData[selectedGame];
    const platformsContainer = document.getElementById('platformsComparison');
    platformsContainer.innerHTML = '';

    // Find cheapest platform
    let cheapestIndex = 0;
    let cheapestPrice = Number.MAX_SAFE_INTEGER;

    game.platforms.forEach((platform, index) => {
        const priceValue = parseInt(platform.price.replace(/[^0-9]/g, ''));
        if (priceValue < cheapestPrice) {
            cheapestPrice = priceValue;
            cheapestIndex = index;
        }
    });

    // Add title
    const title = document.createElement('h3');
    title.textContent = 'Perbandingan Harga';
    platformsContainer.appendChild(title);

    // Add platform cards
    game.platforms.forEach((platform, index) => {
        const card = document.createElement('div');
        card.className = 'platform-card';
        if (index === cheapestIndex) {
            card.classList.add('cheapest-platform');
        }

        card.innerHTML = `
            <div class="platform-info">
                <span class="platform-name">${platform.name}</span>
                ${index === cheapestIndex ? '<span class="cheapest">TERMURAH</span>' : ''}
            </div>
            <div class="platform-price">${platform.price}</div>
        `;

        card.addEventListener('click', () => selectPlatform(index, card));
        platformsContainer.appendChild(card);
    });

    // Enable top-up button
    document.getElementById('topUpBtn').disabled = false;
}

function selectPlatform(index, element) {
    // Remove previous selection
    document.querySelectorAll('.platform-card').forEach(card => card.classList.remove('selected'));

    // Add selection
    element.classList.add('selected');
    selectedPlatform = index;
}

// Top up button click handler
document.getElementById('topUpBtn').addEventListener('click', function() {
    if (!selectedGame || selectedItem === null || selectedPlatform === null) {
        alert('Pilih item dan platform terlebih dahulu!');
        return;
    }

    const userId = document.getElementById('userId').value.trim();
    if (!userId) {
        alert('Masukkan User ID terlebih dahulu!');
        return;
    }

    const game = gameData[selectedGame];
    const item = game.items[selectedItem];
    const platform = game.platforms[selectedPlatform];

    // Track click (for affiliate commission)
    trackClick(selectedGame, selectedItem, selectedPlatform);

    // Open affiliate link
    window.open(platform.url, '_blank');

    // Show confirmation
    alert(`Anda akan diarahkan ke ${platform.name} untuk top-up:\n${item.name}\nHarga: ${platform.price}`);

    closeGameModal();
});

// Track affiliate click
function trackClick(gameKey, itemIndex, platformIndex) {
    const data = {
        game: gameKey,
        item: itemIndex,
        platform: platformIndex,
        timestamp: new Date().toISOString()
    };

    // Send to backend for tracking
    fetch('/api/track-click', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    }).catch(err => console.log('Tracking error:', err));
}

// Close modal on outside click
document.getElementById('gameModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeGameModal();
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            document.querySelector('.nav-links').classList.remove('active');
        }
    });
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'var(--darker)';
    } else {
        header.style.background = 'transparent';
    }
});
