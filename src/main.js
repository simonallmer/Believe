// BELIEVE — the table app for the V2 deck.
//
// The app does as little as possible so the table can look at the storyteller, not the phone:
// draw face down (tap the deck, up to three times) → turn the cards over one by one, before or while telling
// → one sheet for the vote and the truth → whatever is still face down turns over for everyone → next.
// Turning the first card over ends the drawing.

// The computer can take a seat. It has no life to tell about, so it tells cases from its library
// (STORIES, built from "Believe Computer Stories.md"): true ones you can look up afterwards, and made-up ones.

// DEMO (edition.js), CARDS (cards.js), PATTERN_SIZE (patterns.js), STORIES (stories.js), LANGS and TEXT (i18n.js) are loaded before this file.
(() => {

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const MAX_PLAYERS = DEMO ? 4 : 8; // Free Play (the DEMO edition) seats four; Arcade seats eight
const MIN_PLAYERS = 2;
const MAX_HAND = 3;
const KEY = { lang: 'believe.v2.lang', names: 'believe.v2.names', target: 'believe.v2.target', game: 'believe.v2.game', bot: 'believe.v2.botSeat', heard: 'believe.v2.heard' };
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
let botSeat = +(localStorage.getItem(KEY.bot) ?? -1); // which seat is the computer, or -1
if (!(botSeat >= 0 && botSeat < names.length)) botSeat = -1;
// game = { players:[{name, won:[id], bot?}], target, deck:[id], discard:[id], teller, hand:[id], up:[id] (turned over), phase, votes:{i:'b'|'d'},
//          tale:{id, shown} (the computer's story this turn), pair (a second card the computer has a story for, or 0), history:[json], last, winner }

const save = () => localStorage.setItem(KEY.game, JSON.stringify(game));

// ---------- who is at the table ----------
const isBot = (i) => !!game?.players[i]?.bot;
const botAt = () => game.players.findIndex((p) => p.bot);
const humans = () => game.players.map((_, i) => i).filter((i) => !isBot(i));
const solo = () => !!game && botAt() >= 0 && humans().length === 1; // one player against the computer: only the computer tells
const pname = (p) => (p.bot ? t('computer') : p.name);
const isPhantom = (id) => CARDS[id - 1].key === 'phantom';

function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function newGame(list) {
    // list: [{name, bot?}]
    game = {
        players: list.map(({ name, bot }) => (bot ? { name: '', won: [], bot: true } : { name, won: [] })),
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
    if (solo()) game.teller = botAt();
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
// Every seat is a player by default; the small screen next to a name turns that seat into the computer (one at a time).
function renderNames(focusLast) {
    const list = $('#names');
    const rows = names.slice(0, MAX_PLAYERS);
    const toggle = (i, on) => `<button type="button" class="as-bot${on ? ' on' : ''}" data-bot="${i}" aria-pressed="${on}" title="${esc(t('asComputer'))}" aria-label="${esc(t('asComputer'))}">${CHIP}</button>`;
    const html = rows.map((n, i) => i === botSeat
        ? `<li class="bot"><span class="bot-seat">${esc(t('computer'))}</span>${toggle(i, true)}<button type="button" class="remove" data-i="${i}" aria-label="${esc(t('removePlayer'))}">×</button></li>`
        : `<li><input value="${esc(n)}" data-i="${i}" maxlength="18" aria-label="${esc(t('players'))} ${i + 1}">${toggle(i, false)}<button type="button" class="remove" data-i="${i}" aria-label="${esc(t('removePlayer'))}">×</button></li>`);
    if (rows.length < MAX_PLAYERS) html.push(`<li class="empty"><input data-i="new" maxlength="18" placeholder="${esc(t('addPlayer'))}" aria-label="${esc(t('addPlayer'))}">${toggle('new', false)}<button type="button" class="remove" tabindex="-1">×</button></li>`);
    else if (DEMO) html.push(`<li class="locked"><button type="button" class="seat-arcade">${LOCK}<span>${esc(t('seatLocked'))}</span></button></li>`);
    list.innerHTML = html.join('');
    if (focusLast) $('input[data-i="new"]', list)?.focus();
    updateStart();
    $('#btn-resume').hidden = !(game && game.phase !== 'over');
}
// who sits down: named players and the computer, in seat order
const seatList = () => names.slice(0, MAX_PLAYERS).map((n, i) => (i === botSeat ? { bot: true } : { name: n.trim() })).filter((s) => s.bot || s.name);
const tableReady = () => { const s = seatList(); return s.length >= MIN_PLAYERS && s.some((p) => !p.bot); };
function updateStart() {
    $('#btn-start').disabled = !tableReady();
    $('#btn-start').title = tableReady() ? '' : t('needPlayers');
}
const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>';
const CHIP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H4z M9 20h6 M12 16v4 M8 10.5h2 M14 10.5h2"/></svg>'; // the computer: a small screen
const saveNames = () => { localStorage.setItem(KEY.names, JSON.stringify(names)); localStorage.setItem(KEY.bot, botSeat); };
function dropSeat(i) {
    names.splice(i, 1);
    if (botSeat === i) botSeat = -1;
    else if (botSeat > i) botSeat--;
    saveNames();
    renderNames(false);
}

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
    updateStart();
});
$('#names').addEventListener('focusout', (e) => {
    // an emptied seat closes up when you leave it (unless you are turning it into the computer)
    const inp = e.target;
    if (inp.dataset.i !== 'new' && inp.dataset.i !== undefined && !inp.value.trim()) {
        if (e.relatedTarget?.closest?.(`[data-bot="${inp.dataset.i}"]`)) return;
        setTimeout(() => { if (+inp.dataset.i !== botSeat) dropSeat(+inp.dataset.i); });
    }
});
$('#names').addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || !e.target.matches('input')) return;
    e.preventDefault();
    const inputs = $$('#names input');
    const i = inputs.indexOf(e.target);
    if (e.target.dataset.i === 'new' && !e.target.value.trim()) { if (!$('#btn-start').disabled) start(); return; }
    (inputs[i + 1] || inputs[i]).focus();
});
$('#names').addEventListener('click', (e) => {
    if (e.target.closest('.seat-arcade')) { openArcade(); return; }
    const tog = e.target.closest('[data-bot]');
    if (tog) {
        const i = tog.dataset.bot;
        if (i === 'new') { names.push(''); botSeat = names.length - 1; } // the empty seat becomes the computer
        else if (+i === botSeat) botSeat = -1; // back to a player: the name typed before is still there
        else botSeat = +i; // only one computer: it moves to this seat
        saveNames();
        renderNames(false);
        const back = i !== 'new' && botSeat === -1 && $(`#names input[data-i="${i}"]`);
        if (back && !back.value.trim()) back.focus();
        return;
    }
    const b = e.target.closest('.remove');
    if (!b || b.dataset.i === undefined) return;
    dropSeat(+b.dataset.i);
});
$('#target-down').onclick = () => { target = Math.max(3, target - 1); localStorage.setItem(KEY.target, target); applyText(); };
$('#target-up').onclick = () => { target = Math.min(25, target + 1); localStorage.setItem(KEY.target, target); applyText(); };

function start() {
    if (!tableReady()) return;
    const seats = seatList();
    names = seats.map((s) => (s.bot ? '' : s.name));
    botSeat = seats.findIndex((s) => s.bot);
    saveNames();
    newGame(seats);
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
    const bot = isBot(game.teller);
    $('#teller-name').innerHTML = esc(t('tells', { name: '\u0000' })).replace('\u0000', `<em>${esc(pname(p))}</em>`);
    document.body.classList.toggle('bot-turn', bot);
    renderHint();
    renderDeck();
    if (full) { renderHand(); renderTale(false); }
    renderRail();
    $('#btn-told').textContent = t(bot ? 'toVote' : 'told');
    $('#btn-told').disabled = game.hand.length === 0 || game.phase !== 'draw' || (bot && !taleDone());
    $('#m-undo').disabled = !game.history.length;
    if (bot) botStep();
}

function renderHint() {
    const h = $('#teller-hint');
    const n = game.hand.length;
    const up = game.up.length;
    const phantomUp = game.up.some(isPhantom); // only a turned card tells the table
    h.className = '';
    if (game.phase !== 'draw') h.textContent = '';
    else if (isBot(game.teller)) h.textContent = t(!game.tale ? 'hintBotDraw' : taleDone() ? 'hintBotDone' : 'hintBotTell');
    else if (n === 0) h.textContent = t('hintDraw');
    else if (phantomUp) { h.textContent = t('phantom'); h.className = 'phantom'; }
    else if (up === 0) h.textContent = n < MAX_HAND ? t('hintMore') : t('hintFull');
    else h.textContent = up < n ? t('hintTurn') : t('hintTell');
    document.body.classList.toggle('can-draw', game.phase === 'draw' && n === 0 && !isBot(game.teller));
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

// cards come face down; turning the first one over ends the drawing. The computer draws for itself.
const canDraw = () => !!game && game.phase === 'draw' && game.hand.length < MAX_HAND && game.up.length === 0 && !isBot(game.teller);
const buzz = (ms) => { if (navigator.vibrate && navigator.userActivation?.hasBeenActive) navigator.vibrate(ms); }; // a small tick on phones that have it

function turnOver(card, delay = 0) {
    // lift, turn, land: the one moment the table sees the card
    const hovered = card.matches(':hover');
    card.style.transition = 'none'; // before anything reads its style, so no CSS transition starts (it would win over the animation)
    card.classList.remove('down');
    if (reduced) { void card.offsetWidth; card.style.transition = ''; return; }
    card.classList.add('turning'); // the hover lift waits until it has landed
    const tilt = getComputedStyle(card).getPropertyValue('--tilt').trim() || '0deg';
    // the same functions in every keyframe, so it turns about one axis instead of blending matrices
    const pose = (y, t, s, r) => `translateY(${y}px) rotate(${t}) scale(${s}) rotateY(${r}deg)`;
    card.animate([
        { transform: hovered ? pose(-6, '0deg', 1.02, 180) : pose(0, tilt, 1, 180) },
        { transform: pose(-26, '0deg', 1.08, 90), offset: 0.45 },
        { transform: pose(0, tilt, 1, 0) },
    ], { duration: 620, delay, easing: 'cubic-bezier(0.3, 0, 0.2, 1)', fill: 'backwards' }).finished.then(() => {
        card.style.transition = ''; // from here a hover eases in rather than jumping
        card.classList.remove('turning');
    });
}

function turnAll() {
    // the reveal: whatever is still face down turns up for everyone
    $$('#hand .card.down').forEach((c, k) => turnOver(c, 120 * k));
}

function markSlots() {
    const slots = $$('#hand .slot');
    slots.forEach((s, i) => s.classList.toggle('future', i > game.hand.length));
    $('#hand').classList.toggle('full', game.phase !== 'draw' || game.hand.length === MAX_HAND || !!game.tale);
}

function renderRail() {
    $('#rail').innerHTML = game.players.map((p, i) => {
        const n = p.won.length;
        const piles = n ? [0, 1, 2].slice(0, Math.min(3, n)).map((k) => `<i style="transform:translate(${k * 2}px,${-k * 2}px)"></i>`).join('') : '<i></i>';
        return `<li class="${i === game.teller ? 'now' : ''} ${p.bot ? 'bot' : ''}" data-i="${i}"><span class="pile ${n ? '' : 'empty'}">${piles}</span><span>${esc(pname(p))}</span><span class="count">${n}</span></li>`;
    }).join('');
}

function draw(forBot = false) {
    if (forBot ? !(game.phase === 'draw' && game.hand.length < MAX_HAND) : !canDraw()) return;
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
    $('#btn-told').disabled = forBot;
    if (!forBot) buzz(8);

    const to = slot.getBoundingClientRect();
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    const s = from.width / to.width;
    if (reduced) { card.classList.add('settled'); return; }
    // lift off the deck and settle in the slot, still face down, landing at the slot's own tilt so nothing snaps after
    const tilt = getComputedStyle(card).getPropertyValue('--tilt').trim() || '0deg';
    const pose = (x, y, sc, rx, rz, r = '180deg') => `translate(${x}px, ${y}px) scale(${sc}) rotateX(${rx}) rotateZ(${rz}) rotateY(${r})`;
    card.animate([
        { transform: pose(dx, dy, s, '50deg', '-9deg'), easing: 'cubic-bezier(0.3, 0.5, 0.5, 1)' },
        { transform: pose(dx * 0.45, dy * 0.45 - 80, (s + 1.25) / 2, '14deg', '-4deg'), offset: 0.45, easing: 'cubic-bezier(0.35, 0, 0.2, 1)' },
        { transform: pose(0, 0, 1, '0deg', tilt) },
    ], { duration: 900 }).finished.then(() => {
        // settle without a transition: some browsers would otherwise animate from face up back to face down
        card.style.transition = 'none';
        card.classList.add('settled');
        void card.offsetWidth;
        card.style.transition = '';
    });
}
$('#deck').addEventListener('click', () => draw());

$('#hand').addEventListener('click', (e) => {
    const c = e.target.closest('.card');
    if (!c) return;
    if (c.classList.contains('down')) {
        if (isBot(game.teller)) return; // the computer turns its own cards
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

// ---------- the computer's turn ----------
// It draws one card face down (a Phantom is its free point: it draws again), sometimes a second card when it
// has a story for that pair, then tells the story line by line, like someone talking. Its cards stay down until after the vote.
let botTimer = null;
const stopBot = () => { clearTimeout(botTimer); botTimer = null; };
const later = (fn, ms) => { stopBot(); botTimer = setTimeout(fn, reduced ? Math.min(ms, 250) : ms); };
const storyKey = (ids) => ids.slice().sort((a, b) => a - b).join('+');
const taleStory = () => game.tale && STORIES.find((s) => s.id === game.tale.id);
const taleDone = () => { const s = taleStory(); return !!s && game.tale.shown >= s.lines.length; };
const heard = () => JSON.parse(localStorage.getItem(KEY.heard) || '[]');

function botStep() {
    stopBot();
    if (!game || game.phase !== 'draw' || !isBot(game.teller) || !document.body.classList.contains('state-table')) return;
    if (game.tale) { if (!taleDone()) later(tellOn, 900); return; }
    // its cards stay face down: nobody hands the phone to the computer. They turn over for everyone after the vote.
    const hand = game.hand;
    const real = hand.filter((id) => !isPhantom(id)); // a Phantom is its free point: it draws again
    if (!real.length && !(game.deck.length + game.discard.length)) {
        // nothing left to draw: Phantoms are still free points, and the turn passes
        game.players[game.teller].won.push(...hand);
        later(nextTurn, 600);
        return;
    }
    if (!real.length) { later(botDraw, hand.length ? 700 : 1000); return; }
    if (game.pair === undefined) { game.pair = choosePair(real[0]); save(); }
    if (game.pair && !hand.includes(game.pair)) { later(() => botDraw(game.pair), 700); return; }
    game.tale = { id: pickStory(real), shown: 0 };
    save();
    renderTale(false);
    renderTable(false);
}

function botDraw(want) {
    if (want) {
        // the second card of a pair it knows a story for
        const k = game.deck.indexOf(want);
        if (k >= 0) game.deck.push(...game.deck.splice(k, 1));
        else { game.pair = 0; save(); botStep(); return; }
    } else if (game.hand.length === MAX_HAND - 1 && !game.deck.length) {
        game.deck = shuffle(game.discard); game.discard = [];
    }
    if (!want && game.hand.length === MAX_HAND - 1) {
        // last slot and only Phantoms so far: it needs a card to tell about
        const k = game.deck.map(isPhantom).lastIndexOf(false);
        if (k >= 0) game.deck.push(...game.deck.splice(k, 1));
    }
    draw(true);
    later(botStep, reduced ? 100 : 1000);
}

function choosePair(a) {
    // only when it has a story for the pair, and the second card is still in the deck; then half the time
    if (game.hand.length >= MAX_HAND) return 0;
    const others = [...new Set(STORIES.filter((s) => s.cards.length === 2 && s.cards.includes(a)).map((s) => s.cards.find((id) => id !== a)))]
        .filter((id) => game.deck.includes(id));
    return others.length && Math.random() < 0.5 ? others[Math.floor(Math.random() * others.length)] : 0;
}

function pickStory(real) {
    let pool = STORIES.filter((s) => s.cards.join('+') === storyKey(real));
    if (!pool.length) pool = STORIES.filter((s) => s.cards.length === 1 && real.includes(s.cards[0]));
    const old = heard();
    let fresh = pool.filter((s) => !old.includes(s.id));
    if (!fresh.length) {
        // heard them all for this card: start over
        localStorage.setItem(KEY.heard, JSON.stringify(old.filter((id) => !pool.some((s) => s.id === id))));
        fresh = pool;
    }
    const truth = Math.random() < 0.5; // true or made up, half and half
    const side = fresh.filter((s) => s.truth === truth);
    const from = side.length ? side : fresh;
    return from[Math.floor(Math.random() * from.length)].id;
}

function tellOn() {
    // one more line; the next follows after about the time it takes to read this one
    stopBot();
    const s = taleStory();
    if (!s || game.phase !== 'draw' || taleDone()) return;
    game.tale.shown++;
    save();
    renderTale(true);
    if (taleDone()) { renderTable(false); return; }
    const said = s.lines[game.tale.shown - 1];
    later(tellOn, Math.min(7000, 1100 + said.length * 48));
}

function renderTale(fresh) {
    const box = $('#tale');
    const s = isBot(game.teller) && taleStory();
    box.hidden = !s;
    document.body.classList.toggle('telling', !!s);
    markSlots();
    if (!s) return;
    const lines = s.lines.slice(0, game.tale.shown);
    $('#tale-lines').innerHTML = lines.map((l, i) => `<p class="${fresh && i === lines.length - 1 ? 'fresh' : ''}">${esc(l)}</p>`).join('');
    box.classList.toggle('talking', !taleDone());
    $('#tale-note').hidden = lang === 'en';
    $('#tale-lines').scrollTop = 1e6;
}
// tap the story to hurry it along
$('#tale').addEventListener('click', () => { if (game && game.tale && !taleDone()) tellOn(); });

// ---------- 3 · the verdict ----------
const THUMB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V20H4v-9.5zM7.5 10.5 11.2 3.6c1.4 0 2.4 1.1 2 2.6L12.4 9.5h5.9c1.2 0 2.1 1.1 1.8 2.3l-1.5 6.6c-.2.9-1 1.6-2 1.6H7.5"/></svg>';

$('#btn-told').onclick = () => {
    if (!game.hand.length) return;
    if (isBot(game.teller) && !taleDone()) return;
    stopBot();
    game.phase = 'vote';
    game.votes = {};
    listeners().forEach((i) => { game.votes[i] = isBot(i) ? (Math.random() < 0.5 ? 'd' : 'b') : 'b'; }); // the computer listens too: a coin it won't take back
    followVote();
    save(); // cards still face down stay down until after the vote
    renderTable(false);
    markSlots();
    openVerdict();
};

function openVerdict() {
    const bot = isBot(game.teller);
    renderVotes();
    $('#ask-truth').textContent = bot ? t('askBot') : t('askTruth', { name: pname(game.players[game.teller]) });
    $('#reveal-human').hidden = bot;
    $('#reveal-bot').hidden = !bot;
    $('#verdict').hidden = false;
}

// With one other listener, a coin would decide half the rounds (half the votes is enough to keep the cards),
// so the computer goes with that player. With two or more other listeners it votes at random.
function follows() {
    const ls = listeners();
    const people = ls.filter((i) => !isBot(i));
    return ls.some(isBot) && people.length === 1 ? people[0] : -1;
}
function followVote() {
    const who = follows();
    if (who >= 0) game.votes[botAt()] = game.votes[who] || 'b';
}

function renderVotes() {
    followVote();
    const who = follows();
    $('#votes').innerHTML = listeners().map((i) => {
        const v = game.votes[i] || 'b';
        const bot = isBot(i);
        const note = bot && who >= 0 ? t('goesWith', { name: pname(game.players[who]) }) : t(v === 'b' ? 'believes' : 'doubts');
        return `<li><button type="button" class="${v}${bot ? ' bot' : ''}" data-i="${i}" aria-pressed="${v === 'd'}"${bot ? ' disabled' : ''}>${THUMB}<span>${esc(pname(game.players[i]))}</span><small>${esc(note)}</small></button></li>`;
    }).join('');
}
$('#votes').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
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
    renderTable(false); // the cards stay as they are
    markSlots();
};

function reveal(truth) {
    followVote();
    const ls = listeners();
    const fooled = ls.filter((i) => (truth ? game.votes[i] === 'd' : game.votes[i] !== 'd')).length;
    const kept = fooled * 2 >= ls.length;
    game.history.push(JSON.stringify({ ...game, history: [] }));
    if (game.history.length > 12) game.history.shift();
    const cards = game.hand.slice();
    // fooled at least half: the storyteller keeps the cards. Against the computer alone, seeing through it wins them instead.
    const to = kept ? game.teller : solo() ? humans()[0] : -1;
    if (to >= 0) game.players[to].won.push(...cards);
    else game.discard.push(...cards);
    const tale = taleStory();
    if (tale) localStorage.setItem(KEY.heard, JSON.stringify([...new Set([...heard(), tale.id])]));
    game.last = { truth, fooled, of: ls.length, kept, to, cards, tale: tale ? tale.id : null };
    game.winner = to >= 0 && game.players[to].won.length >= game.target ? to : null;
    game.phase = game.winner !== null ? 'over' : 'result';
    const hidden = $$('#hand .card.down').length;
    game.up = game.hand.slice(); // the reveal: every card turns over for the whole table
    save();
    $('#verdict').hidden = true;
    turnAll();
    const look = hidden && !reduced ? 620 + 120 * (hidden - 1) + 1100 : 0; // a moment to see the cards before they go
    setTimeout(() => flyAway(cards, to).then(() => {
        renderRail();
        if (to >= 0) $(`#rail li[data-i="${to}"] .count`)?.classList.add('bump');
        if (game.phase === 'over') showWin();
        else showResult(true);
    }), look);
}
$('#btn-truth').onclick = () => reveal(true);
$('#btn-lie').onclick = () => reveal(false);
$('#btn-reveal').onclick = () => { const s = taleStory(); if (s) reveal(s.truth); };

function flyAway(ids, to) {
    const cards = $$('#hand .card');
    if (reduced || !cards.length) return Promise.resolve();
    const dest = to >= 0 && $(`#rail li[data-i="${to}"] .pile`)?.getBoundingClientRect();
    const anims = cards.map((c, k) => {
        const r = c.getBoundingClientRect();
        let frames;
        if (dest) {
            const dx = dest.left + dest.width / 2 - (r.left + r.width / 2);
            const dy = dest.top + dest.height / 2 - (r.top + r.height / 2);
            const s = dest.width / r.width;
            frames = [{ transform: 'none' }, { transform: `translate(${dx * 0.3}px, ${dy * 0.3 - 40}px) scale(0.8)`, offset: 0.35 }, { transform: `translate(${dx}px, ${dy}px) scale(${s})` }];
        } else {
            frames = [{ transform: 'none' }, { transform: `translateY(40px) rotate(${(k - 1) * 9}deg) scale(0.92)` }];
        }
        const timing = { duration: dest ? 760 : 620, delay: k * 90, easing: 'cubic-bezier(0.5, 0, 0.3, 1)', fill: 'forwards' };
        // fade the slot, not the card: opacity on a 3D card flattens it, and Safari then shows the wrong face
        c.parentElement.animate([{ opacity: 1 }, { opacity: dest ? 0.2 : 0 }], { ...timing, easing: 'ease-in' });
        return c.animate(frames, timing).finished;
    });
    return Promise.all(anims);
}

const wiki = (title) => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(title.replace(/ /g, '_'));

function showResult(fresh) {
    const r = game.last;
    const word = $('#result-word');
    word.className = 'verdict-word' + (r.truth ? '' : ' lie');
    word.textContent = r.truth ? t('wasTrue') : t('wasLie');
    $('#result-fooled').textContent = t('fooled', { k: r.fooled, n: r.of });
    const teller = game.players[game.teller];
    const to = r.to ?? (r.kept ? game.teller : -1); // saved before the computer could hand cards to a solo player
    $('#result-outcome').textContent = r.kept ? t('keeps', { name: pname(teller), n: r.cards.length })
        : to >= 0 ? t('sawThrough', { name: pname(game.players[to]), n: r.cards.length }) : t('caught');
    // the computer's story: where to read the true ones
    const src = $('#result-source');
    const tale = r.tale && STORIES.find((s) => s.id === r.tale);
    src.hidden = !tale;
    if (tale) {
        src.innerHTML = tale.truth
            ? `${esc(t('readMore'))} <a href="${wiki(tale.source)}" target="_blank" rel="noopener">${esc(tale.source)}</a>`
            : esc(t('madeUp'));
    }
    $('#btn-next').textContent = solo() ? t('nextStory') : t('next', { name: pname(game.players[(game.teller + 1) % game.players.length]) });
    $('#result').hidden = false;
    if (!fresh) $$('#hand .slot').forEach((sl) => { sl.style.opacity = 0; });
}

function nextTurn() {
    $('#result').hidden = true;
    if (!solo()) game.teller = (game.teller + 1) % game.players.length;
    game.hand = [];
    game.up = [];
    game.votes = {};
    delete game.tale;
    delete game.pair;
    game.phase = 'draw';
    save();
    renderTable(true);
}
$('#btn-next').onclick = nextTurn;

function undo() {
    if (!game.history.length) return;
    stopBot();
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
    const p = game.players[game.winner ?? game.teller];
    $('#win-name').textContent = t('wins', { name: pname(p) });
    $('#win-line').textContent = t(solo() && !p.bot ? 'winSolo' : 'winLine', { n: p.won.length });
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
    newGame(game.players.map(({ name, bot }) => ({ name, bot })));
    closeAll();
    renderTable(true);
};
$('#btn-newplayers').onclick = () => {
    stopBot();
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
    stopBot();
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
