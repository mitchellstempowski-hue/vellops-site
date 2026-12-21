/* Trail & Timber Supply Co. — sample store data.
   The support agent (agent.js) answers ONLY from this file: products,
   policies, and the sample order book. On a real store, Vellops trains
   the agent on that store's own catalog, policies, and live order data. */
window.TT_STORE = {
  name: 'Trail & Timber Supply Co.',
  agentName: 'Timber',
  supportEmail: 'support@trailandtimber.example',
  shipsFrom: 'Portland, Oregon',
  policies: {
    shipping: 'Standard US shipping is free on orders over $75 — otherwise a flat $6.95. Orders placed by 2 PM PT ship the same business day from our Portland, Oregon warehouse, and standard delivery takes 2–5 business days. Express 2-day is $14.95 at checkout. We also ship to Canada, the UK, and the EU (duties calculated at checkout).',
    returns: 'You have 60 days from delivery to return anything, for any reason — take it outside and actually try it. US returns are free: we email you a prepaid label, you drop the package off, and your refund lands on your original payment method 5–7 business days after the return arrives at our warehouse. Items should be clean; worn-on-the-trail is fine, worn-out is not.',
    exchange: 'Exchanges are free and fast. Tell me your order number and the size or item you want instead, and we will email you a prepaid return label. The replacement ships as soon as your return is scanned by the carrier — you do not have to wait for it to reach us.',
    warranty: 'Every pack, tent, and boot is covered for a full year against defects in materials and workmanship. If something fails that should not have, we repair it first when we can and replace it when we cannot. Warranty claims just need an order number — start one right here in chat.',
    promo: 'Yes — code TRAIL10 takes 10% off your first order. And US shipping is free on any order over $75, code or no code.'
  }
};

window.TT_PRODUCTS = [
  { id: 'ridgeline-65', name: 'Ridgeline 65L Backpack', price: 148, icon: 'pack', tag: 'Best seller', stock: 34,
    blurb: 'Our flagship 65-litre pack with an adjustable torso, included rain cover, and a frame that carries heavy loads kindly.',
    facts: 'The Ridgeline 65L is a 65-litre pack (3.4 lb) with an adjustable torso that fits 17–19 inch backs, a ventilated foam back panel, hip-belt pockets, and a rain cover included in the lid. It carries comfortably up to about 45 lb and is covered by our 1-year trail-tested warranty.',
    keywords: ['ridgeline', 'backpack', 'pack', '65l', '65'] },
  { id: 'summit-2p', name: 'Summit 2P Tent', price: 289, icon: 'tent', tag: 'New', stock: 12,
    blurb: 'A 3-season, two-person tent that pitches in under five minutes and shrugs off Cascade rain.',
    facts: 'The Summit 2P is a 3-season, two-person tent: 4.1 lb trail weight, 2.9 lb minimum weight, two doors and two vestibules, and a 40-denier ripstop fly. The footprint is sold separately ($39). It is not a winter/mountaineering tent — for four-season use look at a dedicated expedition shelter.',
    keywords: ['summit', 'tent', '2p', 'shelter'] },
  { id: 'meridian-boots', name: 'Meridian Trail Boots', price: 176, icon: 'boot', tag: '', stock: 58,
    blurb: 'Waterproof leather hikers with a grippy outsole, broken-in comfort, and a fit runners love.',
    facts: 'The Meridian Trail Boots are waterproof full-grain leather hikers (sizes 7–14, including half sizes) with a sealed membrane and a high-traction rubber outsole. Fit note: they run about half a size small — most customers size up half a size, especially with thick socks. They are covered by the 1-year warranty, and exchanges for size are free.',
    keywords: ['meridian', 'boot', 'boots', 'shoe', 'shoes', 'hiker', 'footwear'] },
  { id: 'ember-jacket', name: 'Ember Down Jacket', price: 198, icon: 'jacket', tag: '', stock: 41,
    blurb: '800-fill down warmth that packs into its own pocket. The layer our staff reaches for first.',
    facts: 'The Ember Down Jacket uses 800-fill responsibly sourced down, weighs 11 oz, and packs into its own chest pocket. Sizes XS–XXL. It is a mid-layer/belay layer comfortable to about 25°F on its own; below that, pair it with a shell like the Cascade. Machine wash cold, tumble dry low with tennis balls to restore loft.',
    keywords: ['ember', 'down', 'jacket', 'puffy', 'coat', 'insulation'] },
  { id: 'cascade-shell', name: 'Cascade Rain Shell', price: 164, icon: 'shell', tag: '', stock: 3,
    blurb: 'A 3-layer, 20k/20k waterproof shell with pit zips — built for sideways rain.',
    facts: 'The Cascade Rain Shell is a 3-layer waterproof-breathable jacket rated 20k waterproof / 20k breathable, with fully taped seams, pit zips, and an adjustable hood that fits over a helmet. Sizes XS–XXL. Low stock right now — only a few left in most sizes.',
    keywords: ['cascade', 'rain', 'shell', 'waterproof', 'jacket'] },
  { id: 'basecamp-stove', name: 'Basecamp Duo Stove', price: 86, icon: 'stove', tag: '', stock: 73,
    blurb: 'A two-burner camp stove with real simmer control — coffee and pancakes at the same time.',
    facts: 'The Basecamp Duo Stove is a two-burner propane camp stove, 10,000 BTU per burner, with simmer control, wind screens, and a push-button ignition. It runs on standard 1 lb propane canisters (not included) and folds flat to 3.5 inches.',
    keywords: ['basecamp', 'stove', 'burner', 'cook', 'propane'] },
  { id: 'trek-socks', name: 'Wool Trek Socks (3-Pack)', price: 28, icon: 'socks', tag: '', stock: 210,
    blurb: 'Merino-blend hiking socks with a cushioned sole. Buy the 3-pack, thank yourself on day three.',
    facts: 'The Wool Trek Socks are a 3-pack of merino-wool blend (62% merino) crew socks with a cushioned sole and arch support. Sizes S/M (shoe 5–9) and L/XL (shoe 9.5–13). Machine wash warm, lay flat to dry.',
    keywords: ['sock', 'socks', 'wool', 'merino'] },
  { id: 'aurora-lamp', name: 'Aurora 400 Headlamp', price: 42, icon: 'lamp', tag: '', stock: 96,
    blurb: '400 lumens, USB-C rechargeable, with a red mode that saves your night vision (and your tentmate).',
    facts: 'The Aurora 400 Headlamp puts out 400 lumens on high (7 hours), 40 lumens on low (60 hours), recharges over USB-C in about 2 hours, and has a red-light mode. It is IPX6 water-resistant — fine in heavy rain, not for swimming.',
    keywords: ['aurora', 'headlamp', 'lamp', 'light', 'torch'] }
];

/* Sample order book. Dates are relative to the demo week of Dec 21, 2026. */
window.TT_ORDERS = {
  '1029': { name: 'Alex N.', emailHint: 'a•••@gmail.com', placed: 'Thu, Dec 17',
    items: 'Aurora 400 Headlamp ×2, Wool Trek Socks (3-Pack) ×1', total: '$112.00',
    status: 'out_for_delivery', carrier: 'UPS', tracking: '1Z-TNT-102955',
    detail: 'Out for delivery today (Mon, Dec 21) — it should arrive by the end of the day. Your UPS tracking number is 1Z-TNT-102955.' },
  '1037': { name: 'Jordan L.', emailHint: 'j•••@outlook.com', placed: 'Mon, Dec 14',
    items: 'Summit 2P Tent ×1', total: '$289.00',
    status: 'delivered', carrier: 'UPS', tracking: '1Z-TNT-103714',
    detail: 'Delivered on Fri, Dec 19 — left at the front door. If it is not where you expect, check with anyone else at home first, then tell me and I will get a human on it right away.' },
  '1042': { name: 'Maya R.', emailHint: 'm•••@gmail.com', placed: 'Wed, Dec 16',
    items: 'Ridgeline 65L Backpack ×1, Ember Down Jacket (M) ×1', total: '$346.00',
    status: 'in_transit', carrier: 'UPS', tracking: '1Z-TNT-104208',
    detail: 'Shipped Thu, Dec 18 and in transit — currently showing an arrival estimate of Tue, Dec 23. Your UPS tracking number is 1Z-TNT-104208 if you want to follow it live.' },
  '1051': { name: 'Sam C.', emailHint: 's•••@yahoo.com', placed: 'Sat, Dec 19',
    items: 'Meridian Trail Boots (10.5) ×1', total: '$176.00',
    status: 'processing', carrier: null, tracking: null,
    detail: 'Still processing at our Portland warehouse — it has not shipped yet. Orders placed by 2 PM PT ship the same business day; this one came in on a Saturday, so it is packed and scheduled to ship Mon, Dec 21, and your tracking number will be emailed the moment it does.' }
};
