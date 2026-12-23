/* Timber — the Vellops managed support agent, running on the Trail & Timber
   sample storefront. Fully client-side demo build: answers come from the
   store's own data file (products.js) — order lookups, returns/exchanges,
   product and shipping answers, and human handoff by email capture.
   On a live store, Vellops hosts and manages this agent and connects it to
   the store's real catalog, policies, and order data. */
(function () {
  'use strict';
  var S = window.TT_STORE, PRODUCTS = window.TT_PRODUCTS, ORDERS = window.TT_ORDERS;
  var ACCENT = '#1d3b2a';

  // ---------- DOM ----------
  function el(tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html !== undefined) d.innerHTML = html; return d; }
  var style = el('style');
  style.textContent =
    '.tt-hidden{display:none!important}' +
    '.tt-bubble{position:fixed;right:20px;bottom:20px;z-index:9999;display:flex;align-items:center;gap:9px;background:' + ACCENT + ';color:#fff;border:none;border-radius:999px;padding:13px 19px;font:600 15px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;cursor:pointer;box-shadow:0 8px 28px rgba(20,40,28,.4)}' +
    '.tt-bubble:hover{background:#26503a}.tt-dot{width:9px;height:9px;border-radius:50%;background:#7ee2a8;animation:tt-pulse 1.8s infinite}@keyframes tt-pulse{0%,100%{opacity:1}50%{opacity:.35}}' +
    '.tt-teaser{position:fixed;right:20px;bottom:80px;z-index:9999;background:#fffdf8;color:#21302a;border:1px solid #e3dccb;border-radius:14px 14px 4px 14px;padding:11px 15px;font:500 14px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 8px 28px rgba(20,40,28,.22);cursor:pointer;max-width:262px}' +
    '.tt-panel{position:fixed;right:20px;bottom:20px;z-index:10000;width:384px;max-width:calc(100vw - 24px);height:580px;max-height:calc(100vh - 96px);display:flex;flex-direction:column;background:#fffdf8;border:1px solid #ddd5c0;border-radius:18px;box-shadow:0 16px 52px rgba(20,40,28,.35);overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}' +
    '.tt-head{display:flex;justify-content:space-between;align-items:center;background:' + ACCENT + ';padding:14px 16px;color:#fff}' +
    '.tt-id{display:flex;align-items:center;gap:11px}.tt-av{width:38px;height:38px;border-radius:50%;background:#e8a33d;color:#2a1c02;font-weight:800;font-size:17px;display:flex;align-items:center;justify-content:center}' +
    '.tt-title{font-weight:700;font-size:16px}.tt-sub{color:#a9d8ba;font-size:12px;margin-top:1px}' +
    '.tt-close{background:none;border:none;color:#cfe3d4;font-size:26px;cursor:pointer;line-height:1;padding:0 2px}.tt-close:hover{color:#fff}' +
    '.tt-msgs{flex:1;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:9px;background:#faf7f1}' +
    '.tt-msg{max-width:86%;padding:10px 13px;border-radius:14px;font-size:14.5px;line-height:1.45;white-space:pre-wrap;word-wrap:break-word}' +
    '.tt-bot{background:#fff;border:1px solid #e7dfca;border-bottom-left-radius:4px;align-self:flex-start;color:#21302a}' +
    '.tt-user{background:' + ACCENT + ';color:#fff;border-bottom-right-radius:4px;align-self:flex-end}' +
    '.tt-typing{color:#8a968e;letter-spacing:2px}' +
    '.tt-chips{display:flex;gap:7px;flex-wrap:wrap;padding:10px 14px 2px;background:#faf7f1}' +
    '.tt-chip{background:#fff;border:1.5px solid ' + ACCENT + ';color:' + ACCENT + ';border-radius:999px;padding:6px 12px;font-size:13px;font-weight:600;cursor:pointer}.tt-chip:hover{background:' + ACCENT + ';color:#fff}' +
    '.tt-inputrow{display:flex;gap:8px;padding:12px;border-top:1px solid #e7dfca;background:#fffdf8}' +
    '.tt-input{flex:1;border:1.5px solid #ddd5c0;border-radius:999px;padding:11px 15px;font-size:14.5px;outline:none}.tt-input:focus{border-color:' + ACCENT + '}' +
    '.tt-send{background:' + ACCENT + ';color:#fff;border:none;border-radius:50%;width:42px;height:42px;font-size:16px;cursor:pointer;flex-shrink:0}.tt-send:hover{background:#26503a}' +
    '.tt-foot{padding:0 14px 10px;font-size:11px;color:#93a198;text-align:center;background:#fffdf8}' +
    '.tt-alert{align-self:stretch;background:#0b1220;color:#dbe6ff;border-radius:12px;padding:13px 14px;font-size:13px;line-height:1.5}' +
    '.tt-alert .tag{color:#3ddc84;font-weight:700;font-size:11px;letter-spacing:.6px;text-transform:uppercase;margin-bottom:7px}' +
    '.tt-alert .row span{color:#8b98b8}.tt-alert .note{color:#8b98b8;font-size:11.5px;margin-top:8px}';
  document.head.appendChild(style);

  var bubble = el('button', 'tt-bubble', '<span class="tt-dot"></span>Chat with Timber');
  bubble.setAttribute('aria-label', 'Open store support chat');
  var teaser = el('div', 'tt-teaser tt-hidden', 'Questions about an order, a return, or a product? I answer in seconds.');
  var panel = el('div', 'tt-panel tt-hidden');
  panel.innerHTML =
    '<div class="tt-head"><div class="tt-id"><div class="tt-av">T</div><div><div class="tt-title">Timber — ' + S.name + '</div>' +
    '<div class="tt-sub">Support agent · replies instantly, day and night</div></div></div>' +
    '<button class="tt-close" aria-label="Close chat">×</button></div>' +
    '<div class="tt-msgs"></div><div class="tt-chips"></div>' +
    '<form class="tt-inputrow"><input class="tt-input" type="text" placeholder="Ask about an order, return, product…" maxlength="500" aria-label="Chat message">' +
    '<button class="tt-send" aria-label="Send">➤</button></form>' +
    '<div class="tt-foot">Demo store — sample data only. Agent by <strong>Vellops</strong>.</div>';
  document.body.appendChild(teaser); document.body.appendChild(bubble); document.body.appendChild(panel);
  var msgs = panel.querySelector('.tt-msgs'), chipsBox = panel.querySelector('.tt-chips'),
      form = panel.querySelector('.tt-inputrow'), input = panel.querySelector('.tt-input');

  // ---------- conversation state ----------
  var state = { mode: null, order: null }; // mode: 'handoff' | 'return' | 'exchange' | 'warranty' | 'status'
  var opened = false, greeted = false;

  function scrollDown() { msgs.scrollTop = msgs.scrollHeight; }
  function addMsg(who, text) { var m = el('div', 'tt-msg tt-' + who); m.textContent = text; msgs.appendChild(m); scrollDown(); }
  function typing(on) {
    var t = panel.querySelector('.tt-typing');
    if (on && !t) { t = el('div', 'tt-msg tt-bot tt-typing', '···'); msgs.appendChild(t); scrollDown(); }
    else if (!on && t) t.remove();
  }
  function setChips(list) {
    chipsBox.innerHTML = '';
    (list || []).forEach(function (label) {
      var b = el('button', 'tt-chip', label); b.type = 'button';
      b.addEventListener('click', function () { sendUser(label); });
      chipsBox.appendChild(b);
    });
  }
  var HOME_CHIPS = ["Where's my order?", 'Start a return', 'Shipping times', 'Talk to a person'];

  function ownerAlert(subject, lines) {
    var d = el('div', 'tt-alert');
    d.innerHTML = '<div class="tag">Demo preview — the email the store team receives</div>' +
      '<div class="row"><span>To:</span> ' + S.supportEmail + '</div>' +
      '<div class="row"><span>Subject:</span> ' + subject + '</div>' +
      '<div style="margin-top:7px">' + lines.join('<br>') + '</div>' +
      '<div class="note">The full chat transcript is attached to the real alert. Demo only — no email was actually sent.</div>';
    msgs.appendChild(d); scrollDown();
  }

  // ---------- the brain ----------
  function findOrder(text) {
    var m = String(text).match(/#?\b(\d{4})\b/);
    return m ? m[1] : null;
  }
  function findEmail(text) {
    var m = String(text).match(/[\w.+-]+@[\w-]+\.[\w.]+/);
    return m ? m[0] : null;
  }
  function orderAnswer(num) {
    var o = ORDERS[num];
    if (!o) return null;
    return 'Order #' + num + ' — ' + o.items + ' (' + o.total + '), placed ' + o.placed + '.\n\n' + o.detail;
  }
  function matchProduct(text) {
    var t = text.toLowerCase(), best = null, bestScore = 0;
    PRODUCTS.forEach(function (p) {
      var score = 0;
      p.keywords.forEach(function (kw) { if (t.indexOf(kw) !== -1) score += 2; });
      if (score > bestScore) { bestScore = score; best = p; }
    });
    return bestScore >= 2 ? best : null;
  }

  function reply(text) {
    var raw = text, t = ' ' + text.toLowerCase() + ' ';
    var has = function (list) { return list.some(function (n) { return t.indexOf(n) !== -1; }); };
    var email = findEmail(raw), ordNum = findOrder(raw);

    // --- pending flows first ---
    if (state.mode === 'handoff') {
      if (email) { state.mode = null;
        ownerAlert('Customer asked for a human — chat handoff', ['<strong>Email:</strong> ' + email, '<strong>Topic:</strong> general support handoff']);
        return "Thank you! I've passed this conversation to the Trail & Timber team with your email (" + email + ") — a person will reply there, usually within one business day. Anything else I can help with in the meantime?";
      }
      if (has(['never mind', 'no thanks', 'skip', 'forget it'])) { state.mode = null; return 'No problem at all — happy to keep helping right here. What would you like to know?'; }
      return "I just need an email address to hand this to the team — what's the best one to reach you at?";
    }
    if ((state.mode === 'return' || state.mode === 'exchange' || state.mode === 'warranty') && !state.order) {
      if (ordNum) {
        if (!ORDERS[ordNum]) return "I can't find order #" + ordNum + " in this store's orders. Could you double-check the number on your confirmation email? It is a 4-digit number like #1042. Or type 'human' and I'll pass you to the team.";
        state.order = ordNum;
        var verb = state.mode === 'return' ? 'return' : (state.mode === 'exchange' ? 'exchange' : 'warranty claim');
        return 'Found it — order #' + ordNum + ' (' + ORDERS[ordNum].items + '). Last step: what email should we send the ' +
          (state.mode === 'return' ? 'prepaid return label' : state.mode === 'exchange' ? 'prepaid return label and exchange confirmation' : 'claim instructions') + ' to?';
      }
      if (has(['never mind', 'cancel', 'forget it'])) { state.mode = null; return 'No problem — nothing was started. What else can I do for you?'; }
      return 'Happy to help with that — what is the 4-digit order number? It is on your confirmation email (for example #1042).';
    }
    if ((state.mode === 'return' || state.mode === 'exchange' || state.mode === 'warranty') && state.order) {
      if (email) {
        var mode = state.mode, num = state.order; state.mode = null; state.order = null;
        var label = mode === 'return' ? 'Return started' : mode === 'exchange' ? 'Exchange started' : 'Warranty claim opened';
        ownerAlert(label + ' — order #' + num, ['<strong>Order:</strong> #' + num + ' — ' + ORDERS[num].items, '<strong>Customer email:</strong> ' + email]);
        if (mode === 'return') return "Done — your return for order #" + num + " is started. A prepaid return label is on its way to " + email + ". Drop the package with the carrier, and your refund lands 5–7 business days after the return reaches us. Anything else?";
        if (mode === 'exchange') return "Done — your exchange for order #" + num + " is started. A prepaid return label is on its way to " + email + ", and your replacement ships as soon as the carrier scans the return. Anything else?";
        return "Done — a warranty claim for order #" + num + " is open. The team will email " + email + " within one business day with the repair-or-replace next step. Anything else?";
      }
      return 'Almost there — what email should we send it to?';
    }
    if (state.mode === 'status') {
      if (ordNum) {
        state.mode = null;
        var a = orderAnswer(ordNum);
        return a || ("I can't find order #" + ordNum + " in this store's orders. Could you double-check the number on your confirmation email? Or type 'human' and I'll pass you to the team with everything you've told me.");
      }
      if (has(['never mind', 'cancel', 'forget it'])) { state.mode = null; return 'No problem. What else can I help with?'; }
      return 'Just need the 4-digit order number from your confirmation email (for example #1042).';
    }

    // --- identity, always honest ---
    if (/\b(are|r) (you|u)\b.{0,30}\b(human|robot|ai|bot|real)\b|\bwho are you\b|\bis this a (real )?(human|person)\b/i.test(raw)) {
      return "I'm Timber, the AI support agent for " + S.name + " — not a person, and I won't pretend to be. I can look up orders, start returns and exchanges, and answer product and shipping questions right here. If I can't help, I'll hand you to a human on the team by email.";
    }
    // --- human handoff ---
    if (has(['talk to a person', 'real person', 'speak with', 'human', 'representative', 'agent please', 'customer service rep', 'call me'])) {
      if (email) { ownerAlert('Customer asked for a human — chat handoff', ['<strong>Email:</strong> ' + email, '<strong>Topic:</strong> general support handoff']);
        return "Thank you! I've passed this conversation to the Trail & Timber team with your email (" + email + ") — a person will reply there, usually within one business day. Anything else I can help with in the meantime?"; }
      state.mode = 'handoff';
      return "Of course — a person on the Trail & Timber team can take this from here. What's the best email address for them to reach you at? They reply by email, usually within one business day, and they'll have this whole conversation in front of them.";
    }
    // --- order status ---
    if (ordNum && has(['order', 'where', 'track', 'status', 'package', 'delivery', 'shipped', '#'])) {
      var ans = orderAnswer(ordNum);
      return ans ? ans + '\n\nAnything else about this order — a return, an exchange, a question about an item?' :
        "I can't find order #" + ordNum + " in this store's orders. Could you double-check the number on your confirmation email? It is a 4-digit number like #1042.";
    }
    if (has(['where is my order', "where's my order", 'wheres my order', 'track my order', 'order status', 'tracking', 'my package', 'track order', 'track a package'])) {
      if (ordNum) { var a2 = orderAnswer(ordNum); if (a2) return a2; }
      state.mode = 'status';
      return 'I can look that up right now — what is the 4-digit order number from your confirmation email? (Try #1042, #1037, #1051, or #1029 — this demo store has sample orders.)';
    }
    // --- returns & exchanges ---
    if (has(['exchange', 'swap', 'different size', 'wrong size'])) {
      if (ordNum) { state.mode = 'exchange'; state.order = ORDERS[ordNum] ? ordNum : null;
        if (state.order) return 'Found order #' + ordNum + ' (' + ORDERS[ordNum].items + '). ' + S.policies.exchange + '\n\nWhat email should we send the prepaid label and exchange confirmation to?';
        return "I can't find order #" + ordNum + " — could you double-check it? It is a 4-digit number like #1042."; }
      state.mode = 'exchange';
      return S.policies.exchange + '\n\nWant me to start one? Just give me your 4-digit order number.';
    }
    if (has(['return', 'refund', 'send back', 'money back'])) {
      if (has(['policy', 'how do', 'how does', 'work', 'long do i have', 'window']) && !has(['start', 'begin', 'want to', 'need to'])) {
        return S.policies.returns + '\n\nIf you would like to start one, just say "start a return" and give me your order number.';
      }
      if (ordNum) { state.mode = 'return'; state.order = ORDERS[ordNum] ? ordNum : null;
        if (state.order) return 'Found order #' + ordNum + ' (' + ORDERS[ordNum].items + '). What email should we send the prepaid return label to?';
        return "I can't find order #" + ordNum + " — could you double-check it? It is a 4-digit number like #1042."; }
      state.mode = 'return';
      return 'I can start that for you right here. ' + S.policies.returns + '\n\nWhat is the 4-digit order number for the item you are returning?';
    }
    // --- warranty ---
    if (has(['warranty', 'broke', 'broken', 'defect', 'repair', 'ripped', 'torn', 'leaking', 'stopped working'])) {
      state.mode = 'warranty';
      return S.policies.warranty + '\n\nWant me to open a claim? Give me your 4-digit order number.';
    }
    // --- shipping ---
    if (has(['ship', 'delivery time', 'how long', 'arrive', 'international', 'canada', 'shipping cost', 'free shipping'])) {
      return S.policies.shipping;
    }
    // --- promo / discount ---
    if (has(['discount', 'promo', 'coupon', 'code', 'sale', '% off', 'offer'])) {
      return S.policies.promo;
    }
    // --- product answers ---
    var p = matchProduct(raw);
    if (p) {
      return p.name + ' — $' + p.price + '. ' + p.facts + (p.stock <= 5 ? '\n\nHeads up: stock is low on this one right now (' + p.stock + ' left).' : '');
    }
    if (has(['price', 'cost', 'how much'])) {
      return 'Here is the current lineup: ' + PRODUCTS.map(function (x) { return x.name + ' $' + x.price; }).join(' · ') + '. Ask me about any of them and I will pull up the details.';
    }
    if (has(['recommend', 'suggest', 'gift', 'best'])) {
      return 'Happy to help you choose. The two things customers love most: the Ridgeline 65L Backpack ($148) for trips, and the Meridian Trail Boots ($176) for everyday trail days — they run half a size small, so size up. Shopping for yourself or a gift, and for what kind of trip?';
    }
    if (/^\s*(hi|hey|hello|yo|morning|afternoon)\b/i.test(raw)) {
      return 'Hello! Great to meet you. I can look up an order, start a return or exchange, or answer questions about anything we sell — what can I do for you?';
    }
    if (has(['thank', 'thanks', 'great', 'perfect', 'awesome'])) {
      return "You're very welcome! Anything else — an order to check, a return to start, a product question?";
    }
    // --- fallback: never guess, offer the human ---
    return "I don't want to guess on that one — it's not something I have in this store's information. I can pass it to a person on the Trail & Timber team instead: just type 'human' and give me your email, and they'll reply with the answer. Or ask me about an order, a return, shipping, or any product above.";
  }

  // ---------- wiring ----------
  function sendUser(text) {
    text = String(text || '').trim();
    if (!text) return;
    addMsg('user', text);
    input.value = '';
    typing(true);
    setTimeout(function () {
      typing(false);
      addMsg('bot', reply(text));
      setChips(HOME_CHIPS);
    }, 450 + Math.random() * 350);
  }
  function setOpen(v) {
    opened = v;
    panel.classList.toggle('tt-hidden', !v);
    bubble.classList.toggle('tt-hidden', v);
    teaser.classList.add('tt-hidden');
    if (v && !greeted) {
      greeted = true;
      typing(true);
      setTimeout(function () {
        typing(false);
        addMsg('bot', "Hi there! I'm Timber, the AI support agent for " + S.name + " — I'm an AI assistant, not a person. I can look up your order, start a return or exchange, and answer product and shipping questions — right here, in seconds. What can I do for you?");
        setChips(HOME_CHIPS);
      }, 500);
      input.focus();
    }
  }
  bubble.addEventListener('click', function () { setOpen(true); });
  teaser.addEventListener('click', function () { setOpen(true); });
  panel.querySelector('.tt-close').addEventListener('click', function () { setOpen(false); });
  form.addEventListener('submit', function (e) { e.preventDefault(); sendUser(input.value); });
  setTimeout(function () { if (!opened) teaser.classList.remove('tt-hidden'); }, 2600);

  window.TimberChat = { open: function () { setOpen(true); }, say: function (t) { setOpen(true); sendUser(t); } };
})();
