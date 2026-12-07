// BELIEVE — the table app for the V2 deck.
//
// The app does as little as possible so the table can look at the storyteller, not the phone:
// draw face down (tap the deck, up to three times) → turn the cards over one by one, before or while telling
// → one sheet for the vote and the truth → next. Turning the first card over ends the drawing.

// DEMO (edition.js), CARDS (cards.js), PATTERN_SIZE (patterns.js), LANGS and TEXT (i18n.js) are loaded before this file.
(() => {

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const MAX_PLAYERS = DEMO ? 4 : 8; // Free Play (the DEMO edition) seats four; Arcade seats eight
const MIN_PLAYERS = 2;
const MAX_HAND = 3;
const KEY = { lang: 'believe.v2.lang', names: 'believe.v2.names', target: 'believe.v2.target', game: 'believe.v2.game' };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- language ----------
let lang = localStorage.getItem(KEY.lang) || (navigator.language || 'en').slice(0, 2).toLowerCase();
if (!LANGS.includes(lang)) lang = 'en';

function t(key, vars = {}) {
    let s = TEXT[lang][key] ?? TEXT.en[key];
    if (Array.isArray(s) && typeof s[0] === 'string') s = vars.n === 1 ? s[0] : s[1];
    if (typeof s !== 'string') return s;
    return s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : ''));
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- state ----------
let names = JSON.parse(localStorage.getItem(KEY.names) || '[]');
let target = +localStorage.getItem(KEY.target) || 10;
let game = JSON.parse(localStorage.getItem(KEY.game) || 'null');
if (names.length > MAX_PLAYERS) names = names.slice(0, MAX_PLAYERS);
if (game && game.players.length > MAX_PLAYERS) game = null; // a bigger table saved by the full edition
if (game && !game.up) game.up = game.hand.slice(); // saved before cards were turned one by one
// game = { players:[{name, won:[id]}], target, deck:[id], discard:[id], teller, hand:[id], up:[id] (turned over), phase, votes:{i:'b'|'d'}, history:[json], last }

const save = () => localStorage.setItem(KEY.game, JSON.stringify(game));

function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function newGame(list) {
    game = {
        players: list.map((name) => ({ name, won: [] })),
        target,
        deck: shuffle(CARDS.map((c) => c.id)),
        discard: [],
        teller: 0,
        hand: [],
        up: [],
        phase: 'draw',
        votes: {},
        history: [],
        last: null,
    };
    save();
}

const listeners = () => game.players.map((_, i) => i).filter((i) => i !== game.teller);

// ---------- cards ----------
function nameSize(name) {
    const longest = Math.max(...name.split(/[\s-]+/).map((w) => w.length));
    return Math.min(10.6, 86 / (longest * 0.8)).toFixed(2) + 'cqw';
}

function cardEl(id) {
    const c = CARDS[id - 1];
    const L = c[lang];
    const el = document.createElement('div');
    el.className = 'card' + (c.key === 'phantom' ? ' phantom' : '');
    el.dataset.id = id;
    const [pw] = PATTERN_SIZE[c.key];
    const art = `background-image:url(assets/patterns/${c.key}.svg);background-size:${((pw / 574) * 100).toFixed(3)}% auto`;
    const phantom = c.key === 'phantom';
    el.innerHTML = `
        <div class="face front">
            <div class="art" style="${art}"></div>
            ${phantom ? '' : `<div class="cat">${esc(L.cat)}</div>`}
            <div class="name" style="--name-size:${nameSize(L.name)}">${esc(L.name)}</div>
            ${L.mid ? `<div class="mid"><b>${esc(L.mid[0])}</b>${esc(L.mid[1])}</div>` : ''}
            ${L.foot ? `<div class="foot"><b>${esc(L.foot[0])}</b>${esc(L.foot[1])}</div>` : ''}
            <div class="tag">${c.n}/${c.of} ${esc(L.cat)}<br>© 2026 Simon Allmer</div>
        </div>
        <div class="face back"><img src="assets/card-back.svg" alt=""></div>`;
    return el;
}

// ---------- screens ----------
function setState(s) {
    document.body.className = document.body.className.replace(/\bstate-\S+/g, '').trim() + ' state-' + s;
}

function applyText() {
    document.documentElement.lang = lang;
    $$('[data-t]').forEach((el) => { el.textContent = t(el.dataset.t); });
    $$('.langs').forEach((seg) => {
        seg.innerHTML = LANGS.map((l) => `<button type="button" data-lang="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join('');
    });
    $('#target-label').textContent = t('winAt', { n: target });
    $('#deck').setAttribute('aria-label', t('hintDraw'));
    renderRules();
    renderNames(false);
    if (game && !document.body.classList.contains('state-intro')) renderTable(true);
}

function setLang(l) {
    lang = l;
    localStorage.setItem(KEY.lang, l);
    applyText();
}

// ---------- 1 · intro: names, always one empty seat ----------
function renderNames(focusLast) {
    const list = $('#names');
    const rows = names.slice(0, MAX_PLAYERS);
    const html = rows.map((n, i) => `<li><input value="${esc(n)}" data-i="${i}" maxlength="18" aria-label="${esc(t('players'))} ${i + 1}"><button type="button" class="remove" data-i="${i}" aria-label="${esc(t('removePlayer'))}">×</button></li>`);
    if (rows.length < MAX_PLAYERS) html.push(`<li class="empty"><input data-i="new" maxlength="18" placeholder="${esc(t('addPlayer'))}" aria-label="${esc(t('addPlayer'))}"><button type="button" class="remove" tabindex="-1">×</button></li>`);
    else if (DEMO) html.push(`<li class="locked"><button type="button" class="seat-arcade">${LOCK}<span>${esc(t('seatLocked'))}</span></button></li>`);
    list.innerHTML = html.join('');
    if (focusLast) $('input[data-i="new"]', list)?.focus();
    $('#btn-start').disabled = cleanNames().length < MIN_PLAYERS;
    $('#btn-start').title = cleanNames().length < MIN_PLAYERS ? t('needPlayers') : '';
    $('#btn-resume').hidden = !(game && game.phase !== 'over');
}
const cleanNames = () => names.slice(0, MAX_PLAYERS).map((n) => n.trim()).filter(Boolean);
const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>';
const saveNames = () => localStorage.setItem(KEY.names, JSON.stringify(names));

$('#names').addEventListener('input', (e) => {
    const inp = e.target;
    if (inp.dataset.i === 'new') {
        if (!inp.value.trim()) return;
        names.push(inp.value);
        saveNames();
        const caret = inp.selectionStart;
        renderNames(false);
        const fresh = $(`#names input[data-i="${names.length - 1}"]`);
        fresh.focus();
        fresh.setSelectionRange(caret, caret);
        return;
    }
    names[+inp.dataset.i] = inp.value;
    saveNames();
    $('#btn-start').disabled = cleanNames().length < MIN_PLAYERS;
});
$('#names').addEventListener('focusout', (e) => {
    // an emptied seat closes up when you leave it
    const inp = e.target;
    if (inp.dataset.i !== 'new' && inp.dataset.i !== undefined && !inp.value.trim()) {
        setTimeout(() => {
            names.splice(+inp.dataset.i, 1);
            saveNames();
            renderNames(false);
        });
    }
});
$('#names').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const inputs = $$('#names input');
    const i = inputs.indexOf(e.target);
    if (e.target.dataset.i === 'new' && !e.target.value.trim()) { if (!$('#btn-start').disabled) start(); return; }
    (inputs[i + 1] || inputs[i]).focus();
});
$('#names').addEventListener('click', (e) => {
    if (e.target.closest('.seat-arcade')) { openArcade(); return; }
    const b = e.target.closest('.remove');
    if (!b || b.dataset.i === undefined) return;
    names.splice(+b.dataset.i, 1);
    saveNames();
    renderNames(false);
});
$('#target-down').onclick = () => { target = Math.max(3, target - 1); localStorage.setItem(KEY.target, target); applyText(); };
$('#target-up').onclick = () => { target = Math.min(25, target + 1); localStorage.setItem(KEY.target, target); applyText(); };

function start() {
    names = cleanNames();
    saveNames();
    if (names.length < MIN_PLAYERS) return;
    newGame(names);
    enterTable();
}
$('#setup').addEventListener('submit', (e) => { e.preventDefault(); start(); });
$('#btn-resume').onclick = () => enterTable();

// ---------- 2 · the table ----------
function enterTable() {
    closeAll();
    setState('table');
    renderTable(true);
    if (game.phase === 'vote') openVerdict();
    if (game.phase === 'result') showResult(false);
    if (game.phase === 'over') showWin();
}

function renderTable(full) {
    const p = game.players[game.teller];
    $('#teller-name').innerHTML = esc(t('tells', { name: '\u0000' })).replace('\u0000', `<em>${esc(p.name)}</em>`);
    renderHint();
    renderDeck();
    if (full) renderHand();
    renderRail();
    $('#btn-told').disabled = game.hand.length === 0 || game.phase !== 'draw';
    $('#m-undo').disabled = !game.history.length;
}

function renderHint() {
    const h = $('#teller-hint');
    const n = game.hand.length;
    const up = game.up.length;
    const phantomUp = game.up.some((id) => CARDS[id - 1].key === 'phantom'); // only a turned card tells the table
    h.className = '';
    if (game.phase !== 'draw') h.textContent = '';
    else if (n === 0) h.textContent = t('hintDraw');
    else if (phantomUp) { h.textContent = t('phantom'); h.className = 'phantom'; }
    else if (up === 0) h.textContent = n < MAX_HAND ? t('hintMore') : t('hintFull');
    else h.textContent = up < n ? t('hintTurn') : t('hintTell');
    document.body.classList.toggle('can-draw', game.phase === 'draw' && n === 0);
}

function renderDeck() {
    const deck = $('#deck');
    const left = game.deck.length + game.discard.length; // the discard is shuffled back in when the deck runs dry
    const layers = Math.max(1, Math.min(16, Math.ceil(game.deck.length / 6)));
    let html = '<div class="shadow"></div>';
    for (let i = 0; i < layers - 1; i++) html += `<div class="layer" style="transform:translateZ(${(i * 1.1).toFixed(1)}px)"></div>`;
    const z = ((layers - 1) * 1.1).toFixed(1);
    html += `<div class="layer top" style="--z:${z}px;transform:translateZ(${z}px)"><img src="assets/card-back.svg" alt=""></div>`;
    deck.innerHTML = html;
    deck.disabled = !canDraw() || left === 0;
    $('#deck-count').textContent = t('deckLeft', { n: game.deck.length });
}

function renderHand() {
    const hand = $('#hand');
    hand.innerHTML = '';
    for (let i = 0; i < MAX_HAND; i++) {
        const slot = document.createElement('div');
        slot.className = 'slot';
        const id = game.hand[i];
        if (id) {
            slot.classList.add('filled');
            const c = cardEl(id);
            c.classList.add('settled');
            c.classList.toggle('down', !game.up.includes(id));
            slot.append(c);
        }
        hand.append(slot);
    }
    markSlots();
}

// cards come face down; turning the first one over ends the drawing
const canDraw = () => !!game && game.phase === 'draw' && game.hand.length < MAX_HAND && game.up.length === 0;
const buzz = (ms) => { if (navigator.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate(ms); }; // a small tick on phones that have it

function turnOver(card, delay = 0) {
    // lift, turn, land: the one moment the table sees the card
    card.classList.toggle('down', false);
    if (reduced) return;
    const tilt = getComputedStyle(card).getPropertyValue('--tilt').trim() || '0deg';
    card.style.transition = 'none';
    card.animate([
        { transform: `rotate(${tilt}) rotateY(180deg)` },
        { transform: 'translateY(-26px) scale(1.08) rotateY(90deg)', offset: 0.45 },
        { transform: `rotate(${tilt})` },
    ], { duration: 620, delay, easing: 'cubic-bezier(0.3, 0, 0.2, 1)', fill: 'backwards' }).finished.then(() => { card.style.transition = ''; });
}

function turnAll() {
    // telling is over: whatever is still face down turns up for the vote
    $$('#hand .card.down').forEach((c, k) => turnOver(c, 120 * k));
}

function markSlots() {
    const slots = $$('#hand .slot');
    slots.forEach((s, i) => s.classList.toggle('future', i > game.hand.length));
    $('#hand').classList.toggle('full', game.phase !== 'draw' || game.hand.length === MAX_HAND);
}

function renderRail() {
    $('#rail').innerHTML = game.players.map((p, i) => {
        const n = p.won.length;
        const piles = n ? [0, 1, 2].slice(0, Math.min(3, n)).map((k) => `<i style="transform:translate(${k * 2}px,${-k * 2}px)"></i>`).join('') : '<i></i>';
        return `<li class="${i === game.teller ? 'now' : ''}" data-i="${i}"><span class="pile ${n ? '' : 'empty'}">${piles}</span><span>${esc(p.name)}</span><span class="count">${n}</span></li>`;
    }).join('');
}

function draw() {
    if (!canDraw()) return;
    if (!game.deck.length) { game.deck = shuffle(game.discard); game.discard = []; }
    if (!game.deck.length) return;
    const from = $('#deck .layer.top').getBoundingClientRect();
    const id = game.deck.pop();
    game.hand.push(id);
    save();

    const slot = $$('#hand .slot')[game.hand.length - 1];
    const card = cardEl(id);
    card.classList.add('down');
    slot.classList.add('filled');
    slot.append(card);
    markSlots();
    renderDeck();
    renderHint();
    $('#btn-told').disabled = false;
    buzz(8);

    const to = slot.getBoundingClientRect();
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const s = from.width / to.width;
    if (reduced) { card.classList.add('settled'); return; }
    // lift off the deck and settle in the slot, still face down
    card.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(${s}) rotateX(50deg) rotateZ(-9deg) rotateY(180deg)`, easing: 'cubic-bezier(0.3, 0.5, 0.5, 1)' },
        { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 80}px) scale(${(s + 1.25) / 2}) rotateX(14deg) rotateZ(-4deg) rotateY(180deg)`, offset: 0.45, easing: 'cubic-bezier(0.35, 0, 0.2, 1)' },
        { transform: 'rotateY(180deg)' },
    ], { duration: 900 }).finished.then(() => card.classList.add('settled'));
}
$('#deck').addEventListener('click', draw);

$('#hand').addEventListener('click', (e) => {
    const c = e.target.closest('.card');
    if (!c) return;
    if (c.classList.contains('down')) {
        // tap a face-down card: turn it over for everyone; from now on nobody draws
        game.up.push(+c.dataset.id);
        save();
        turnOver(c);
        buzz(14);
        renderDeck();
        renderHint();
        return;
    }
    const z = $('#zoom');
    z.innerHTML = '';
    const big = cardEl(+c.dataset.id);
    z.append(big);
    z.hidden = false;
});
$('#zoom').addEventListener('click', () => { $('#zoom').hidden = true; });

// ---------- 3 · the verdict ----------
const THUMB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V20H4v-9.5zM7.5 10.5 11.2 3.6c1.4 0 2.4 1.1 2 2.6L12.4 9.5h5.9c1.2 0 2.1 1.1 1.8 2.3l-1.5 6.6c-.2.9-1 1.6-2 1.6H7.5"/></svg>';

$('#btn-told').onclick = () => {
    if (!game.hand.length) return;
    game.phase = 'vote';
    game.votes = {};
    listeners().forEach((i) => { game.votes[i] = 'b'; });
    save();
    game.up = game.hand.slice();
    save();
    renderTable(false);
    markSlots();
    turnAll();
    openVerdict();
};

function openVerdict() {
    renderVotes();
    $('#ask-truth').textContent = t('askTruth', { name: game.players[game.teller].name });
    $('#verdict').hidden = false;
}

function renderVotes() {
    $('#votes').innerHTML = listeners().map((i) => {
        const v = game.votes[i] || 'b';
        return `<li><button type="button" class="${v}" data-i="${i}" aria-pressed="${v === 'd'}">${THUMB}<span>${esc(game.players[i].name)}</span><small>${esc(t(v === 'b' ? 'believes' : 'doubts'))}</small></button></li>`;
    }).join('');
}
$('#votes').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const i = +b.dataset.i;
    game.votes[i] = game.votes[i] === 'd' ? 'b' : 'd';
    save();
    renderVotes();
});
$('#verdict-close').onclick = () => {
    // back to the table: forgot a card, or the story isn't finished
    game.phase = 'draw';
    save();
    $('#verdict').hidden = true;
    renderTable(false); // the cards stay turned up: the table has seen them
    markSlots();
};

function reveal(truth) {
    const ls = listeners();
    const fooled = ls.filter((i) => (truth ? game.votes[i] === 'd' : game.votes[i] !== 'd')).length;
    const kept = fooled * 2 >= ls.length;
    game.history.push(JSON.stringify({ ...game, history: [] }));
    if (game.history.length > 12) game.history.shift();
    const cards = game.hand.slice();
    const teller = game.players[game.teller];
    if (kept) teller.won.push(...cards);
    else game.discard.push(...cards);
    game.last = { truth, fooled, of: ls.length, kept, cards };
    game.phase = teller.won.length >= game.target ? 'over' : 'result';
    save();
    $('#verdict').hidden = true;
    flyAway(cards, kept).then(() => {
        renderRail();
        if (kept) $(`#rail li[data-i="${game.teller}"] .count`)?.classList.add('bump');
        if (game.phase === 'over') showWin();
        else showResult(true);
    });
}
$('#btn-truth').onclick = () => reveal(true);
$('#btn-lie').onclick = () => reveal(false);

function flyAway(ids, kept) {
    const cards = $$('#hand .card');
    if (reduced || !cards.length) return Promise.resolve();
    const dest = $(`#rail li[data-i="${game.teller}"] .pile`)?.getBoundingClientRect();
    const anims = cards.map((c, k) => {
        const r = c.getBoundingClientRect();
        let frames;
        if (kept && dest) {
            const dx = dest.left + dest.width / 2 - (r.left + r.width / 2);
            const dy = dest.top + dest.height / 2 - (r.top + r.height / 2);
            const s = dest.width / r.width;
            frames = [{ transform: 'none' }, { transform: `translate(${dx * 0.3}px, ${dy * 0.3 - 40}px) scale(0.8)`, offset: 0.35 }, { transform: `translate(${dx}px, ${dy}px) scale(${s})`, opacity: 0.2 }];
        } else {
            frames = [{ transform: 'none' }, { transform: `translateY(40px) rotate(${(k - 1) * 9}deg) scale(0.92)`, opacity: 0 }];
        }
        return c.animate(frames, { duration: kept ? 760 : 620, delay: k * 90, easing: 'cubic-bezier(0.5, 0, 0.3, 1)', fill: 'forwards' }).finished;
    });
    return Promise.all(anims);
}

function showResult(fresh) {
    const r = game.last;
    const word = $('#result-word');
    word.className = 'verdict-word' + (r.truth ? '' : ' lie');
    word.textContent = r.truth ? t('wasTrue') : t('wasLie');
    $('#result-fooled').textContent = t('fooled', { k: r.fooled, n: r.of });
    $('#result-outcome').textContent = r.kept ? t('keeps', { name: game.players[game.teller].name, n: r.cards.length }) : t('caught');
    const nextName = game.players[(game.teller + 1) % game.players.length].name;
    $('#btn-next').textContent = t('next', { name: nextName });
    $('#result').hidden = false;
    if (!fresh) $$('#hand .card').forEach((c) => { c.style.opacity = 0; });
}

$('#btn-next').onclick = () => {
    $('#result').hidden = true;
    game.teller = (game.teller + 1) % game.players.length;
    game.hand = [];
    game.up = [];
    game.votes = {};
    game.phase = 'draw';
    save();
    renderTable(true);
};

function undo() {
    if (!game.history.length) return;
    const history = game.history.slice(0, -1);
    game = { ...JSON.parse(game.history[game.history.length - 1]), history };
    game.phase = 'vote';
    save();
    closeAll();
    setState('table');
    renderTable(true);
    markSlots();
    openVerdict();
}

// ---------- the end ----------
function showWin() {
    const p = game.players[game.teller];
    $('#win-name').textContent = t('wins', { name: p.name });
    $('#win-line').textContent = t('winLine', { n: p.won.length });
    const box = $('#win-cards');
    box.innerHTML = '';
    p.won.forEach((id, k) => {
        const c = cardEl(id);
        c.style.animationDelay = `${0.15 + k * 0.07}s`;
        box.append(c);
    });
    $('#win').hidden = false;
}
$('#btn-again').onclick = () => {
    newGame(game.players.map((p) => p.name));
    closeAll();
    renderTable(true);
};
$('#btn-newplayers').onclick = () => {
    game = null;
    localStorage.removeItem(KEY.game);
    closeAll();
    setState('intro');
    renderNames(false);
};

// ---------- rules, menu, language ----------
function renderRules() {
    $('#rules-list').innerHTML = t('rulesBody').map(([h, body], i, all) =>
        `<li class="${i === all.length - 1 ? 'phantom' : ''}"><b>${esc(h)}</b><span>${esc(body.replace('{n}', game ? game.target : target))}</span></li>`).join('');
    $('#rules-tip').textContent = t('rulesTip');
}
function openRules() { renderRules(); $('#menu').hidden = true; $('#rules').hidden = false; }
$('#btn-rules').onclick = openRules;
$('#m-rules').onclick = openRules;
$('#rules-close').onclick = () => { $('#rules').hidden = true; };
$('#rules').addEventListener('click', (e) => { if (e.target.id === 'rules') $('#rules').hidden = true; });

$('#btn-menu').onclick = (e) => { e.stopPropagation(); $('#menu').hidden = !$('#menu').hidden; };
document.addEventListener('click', (e) => { if (!$('#menu').hidden && !e.target.closest('#menu')) $('#menu').hidden = true; });
$('#m-undo').onclick = () => { $('#menu').hidden = true; undo(); };
function home() {
    // back to the front door; the game stays saved behind "Continue the game"
    closeAll();
    setState('intro');
    renderNames(false);
}
$('#m-restart').onclick = home;
$('#mark').onclick = home;

// ---------- Free Play's one sign: what Arcade adds ----------
function openArcade() { $('#menu').hidden = true; $('#arcade').hidden = false; }
const closeArcade = () => { $('#arcade').hidden = true; };
$('#demo-badge').onclick = openArcade;
$('#m-arcade').onclick = openArcade;
$('#arcade-close').onclick = closeArcade;
$('#arcade-later').onclick = closeArcade;
$('#arcade').addEventListener('click', (e) => { if (e.target.id === 'arcade') closeArcade(); });
document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang]');
    if (b) setLang(b.dataset.lang);
});

function closeAll() {
    ['#verdict', '#result', '#win', '#rules', '#zoom', '#menu', '#arcade'].forEach((s) => { $(s).hidden = true; });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (!$('#zoom').hidden) $('#zoom').hidden = true;
        else if (!$('#arcade').hidden) closeArcade();
        else if (!$('#rules').hidden) $('#rules').hidden = true;
        else if (!$('#menu').hidden) $('#menu').hidden = true;
    }
    if (document.body.classList.contains('state-table') && e.target === document.body && (e.key === ' ' || e.key === 'd')) {
        e.preventDefault();
        draw();
    }
});

// ---------- go ----------
if (DEMO) { document.body.classList.add('demo'); document.title = 'Believe · Free Play'; }
applyText();
if (game && game.phase !== 'over' && new URLSearchParams(location.search).has('resume')) enterTable();
else { setState('intro'); renderNames(false); }
})();
