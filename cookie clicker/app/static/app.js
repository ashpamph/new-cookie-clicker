/* =========================
   ELEMENT REFERENCES
   ========================= */

const els = {
    cookieCountText: document.getElementById("cookieCountText"),
    addCookieBtn: document.getElementById("addCookieBtn"),
    clickCookie: document.getElementById("clickCookie"),

    grandmaCountText: document.getElementById("grandmaCountText"),
    purchaseGrandmaBtn: document.getElementById("purchaseGrandmaBtn"),

    diamondSwordCountText: document.getElementById("diamondSwordCountText"),
    purchaseDiamondSwordBtn: document.getElementById("purchaseDiamondSwordBtn"),

    heartCountText: document.getElementById("heartCountText"),
    purchaseHeartBtn: document.getElementById("purchaseHeartBtn"),

    resetGameBtn: document.getElementById("resetGameBtn")
};

/* =========================
   DEFAULT GAME STATE
   ========================= */

const defaultGame = {
    cookies: 0,

    grandmas: 0,
    grandmaPrice: 50,
    cookiesPerGrandma: 2,

    diamondSwords: 0,
    diamondSwordPrice: 200,
    cookiesPerDiamondSword: 5,

    hearts: 0,
    heartPrice: 500,
    cookiesPerHeart: 15
};

let game = { ...defaultGame };

/* =========================
   SAVE / LOAD
   ========================= */

function loadGame() {
    const saved = localStorage.getItem("cookieGame");
    if (saved) game = JSON.parse(saved);
}

function saveGame() {
    localStorage.setItem("cookieGame", JSON.stringify(game));
}

/* =========================
   UI RENDERING
   ========================= */

function render() {
    if (els.cookieCountText)
        els.cookieCountText.textContent = `Cookies: ${Math.floor(game.cookies)}`;

    if (els.grandmaCountText)
        els.grandmaCountText.textContent = `Grandmas: ${game.grandmas}`;

    if (els.purchaseGrandmaBtn) {
        els.purchaseGrandmaBtn.textContent =
            `Purchase for ${game.grandmaPrice} cookies`;
        els.purchaseGrandmaBtn.disabled = game.cookies < game.grandmaPrice;
    }

    if (els.diamondSwordCountText)
        els.diamondSwordCountText.textContent =
            `Diamond Swords: ${game.diamondSwords}`;

    if (els.purchaseDiamondSwordBtn) {
        els.purchaseDiamondSwordBtn.textContent =
            `Purchase for ${game.diamondSwordPrice} cookies`;
        els.purchaseDiamondSwordBtn.disabled =
            game.cookies < game.diamondSwordPrice;
    }

    if (els.heartCountText)
        els.heartCountText.textContent = `Hearts: ${game.hearts}`;

    if (els.purchaseHeartBtn) {
        els.purchaseHeartBtn.textContent =
            `Purchase for ${game.heartPrice} cookies`;
        els.purchaseHeartBtn.disabled = game.cookies < game.heartPrice;
    }
}

/* =========================
   GAME ACTIONS
   ========================= */

function addCookie() {
    game.cookies++;
    saveGame();
    render();
}

function purchase(priceKey, countKey) {
    if (game.cookies >= game[priceKey]) {
        game.cookies -= game[priceKey];
        game[countKey]++;
        saveGame();
        render();
    }
}

function playSound() {
    if (els.clickCookie) {
        els.clickCookie.currentTime = 0;
        els.clickCookie.play();
    }
}

/* =========================
   RESET GAME
   ========================= */

function resetGame() {
    if (!confirm("Reset your entire game?")) return;
    game = { ...defaultGame };
    localStorage.removeItem("cookieGame");
    saveGame();
    render();
}

/* =========================
   EVENT LISTENERS
   ========================= */

els.addCookieBtn?.addEventListener("click", () => {
    addCookie();
    playSound();
});

els.purchaseGrandmaBtn?.addEventListener("click", () =>
    purchase("grandmaPrice", "grandmas")
);

els.purchaseDiamondSwordBtn?.addEventListener("click", () =>
    purchase("diamondSwordPrice", "diamondSwords")
);

els.purchaseHeartBtn?.addEventListener("click", () =>
    purchase("heartPrice", "hearts")
);

els.resetGameBtn?.addEventListener("click", resetGame);

/* =========================
   PASSIVE INCOME
   ========================= */

setInterval(() => {
    game.cookies += game.grandmas * game.cookiesPerGrandma;
    game.cookies += game.diamondSwords * game.cookiesPerDiamondSword;
    game.cookies += game.hearts * game.cookiesPerHeart;

    saveGame();
    render();
}, 1000);

/* =========================
   BOUNCING COOKIE BUTTON
   ========================= */

if (els.addCookieBtn) {
    const btn = els.addCookieBtn;
    btn.style.position = "fixed";

    let x = Math.random() * (window.innerWidth - btn.offsetWidth);
    let y = Math.random() * (window.innerHeight - btn.offsetHeight);
    let dx = 3;
    let dy = 3;

    function bounce() {
        x += dx;
        y += dy;

        if (x <= 0 || x + btn.offsetWidth >= window.innerWidth) dx *= -1;
        if (y <= 0 || y + btn.offsetHeight >= window.innerHeight) dy *= -1;

        btn.style.left = `${x}px`;
        btn.style.top = `${y}px`;

        requestAnimationFrame(bounce);
    }

    bounce();
}

/* =========================
   INIT
   ========================= */

loadGame();
render();
``