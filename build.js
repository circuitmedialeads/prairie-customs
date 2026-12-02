// Builds the Prairie Customs preview landing pages. Run: node build.js
// PREVIEW ONLY: noindex, banner on top, form does not send anything until the client approves going live.
const fs = require("fs"), path = require("path");
const PHONE = "403-527-7955";

const CSS = `:root{--bg:#0b0b0c;--panel:#161618;--line:#2a2a2e;--ink:#f2f2f4;--muted:#a3a3ab;--pink:#e91d8f;--pink2:#cf147d;--chrome:linear-gradient(180deg,#f5f5f6,#9b9ca1 55%,#d6d7da)}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Montserrat",system-ui,-apple-system,"Segoe UI",sans-serif}
img{max-width:100%;display:block}a{color:inherit}
.wrap{max-width:1080px;margin:0 auto;padding:0 20px}
.preview{background:#ffd60a;color:#111;font-size:.8em;font-weight:700;text-align:center;padding:8px 16px}
header{position:sticky;top:0;z-index:5;background:rgba(11,11,12,.92);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
header .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-block:10px}
header img{height:44px;width:auto}
.call{font-weight:700;text-decoration:none;border:1px solid var(--line);border-radius:999px;padding:9px 14px;font-size:.9em;white-space:nowrap}
.hero{position:relative;min-height:78vh;display:grid;align-items:end;background:#000}
.hero>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.72}
.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.15) 0%,rgba(0,0,0,.35) 45%,#0b0b0c 100%)}
.hero .wrap{position:relative;z-index:1;padding-block:48px 40px}
.eyebrow{color:var(--pink);font-weight:800;font-size:.78em;letter-spacing:.18em;text-transform:uppercase}
h1{font-size:clamp(2rem,6vw,3.6rem);line-height:1.05;margin:.3em 0 .35em;font-weight:900;letter-spacing:-.01em;max-width:18ch}
h2{font-size:clamp(1.5rem,3.6vw,2.2rem);line-height:1.15;margin:0 0 .6em;font-weight:800}
.sub{font-size:1.12em;color:#e3e3e7;max-width:40ch;margin:0 0 22px}
.btn{display:inline-block;background:var(--pink);color:#fff;font-weight:800;text-decoration:none;border:0;border-radius:999px;padding:16px 26px;font-size:1.05em;cursor:pointer;transition:transform .12s,background .15s;font-family:inherit}
.btn:hover{background:var(--pink2)}.btn:active{transform:scale(.97)}
.trust{display:flex;flex-wrap:wrap;gap:10px 18px;margin-top:22px;align-items:center;color:var(--muted);font-size:.88em;font-weight:600}
.trust img{height:30px;width:auto}
section{padding-block:56px}
.grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))}
.card{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:20px}
.card b{display:block;font-size:1.05em;margin-bottom:4px}.card p{margin:0;color:var(--muted)}
.steps{counter-reset:s;display:grid;gap:12px}
.step{display:grid;grid-template-columns:44px 1fr;gap:14px;align-items:start;background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:16px}
.step:before{counter-increment:s;content:counter(s);width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--pink);font-weight:900}
.step p{margin:2px 0 0;color:var(--muted)}
.photos{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.photos img{aspect-ratio:4/3;object-fit:cover;border-radius:14px;width:100%}
.price{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))}
.price .card strong{font-size:2.2em;font-weight:900;display:block;line-height:1.1}
.offer{border-color:var(--pink);background:linear-gradient(135deg,#2a0f1e,#161618)}
details{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin-bottom:10px}
summary{font-weight:700;cursor:pointer}details p{color:var(--muted);margin:.6em 0 0}
form{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:22px;display:grid;gap:14px;max-width:560px}
label{display:grid;gap:6px;font-weight:700;font-size:.92em}
input,select{font:inherit;color:var(--ink);background:#0f0f11;border:1px solid var(--line);border-radius:12px;padding:14px;width:100%}
input:focus,select:focus{outline:2px solid var(--pink);border-color:transparent}
.check{display:flex;gap:10px;align-items:flex-start;font-weight:500;color:var(--muted);font-size:.85em}.check input{width:22px;height:22px;flex:none;margin-top:2px}
.ok{display:none;background:#10291c;border:1px solid #1f6b43;border-radius:14px;padding:16px;color:#c9f2db}
.small{font-size:.82em;color:var(--muted)}
footer{border-top:1px solid var(--line);padding-block:28px;color:var(--muted);font-size:.85em}
.sticky{position:fixed;left:0;right:0;bottom:0;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(11,11,12,.94);border-top:1px solid var(--line);display:none;z-index:6}
.sticky .btn{width:100%;text-align:center;padding:14px}
@media (max-width:700px){.sticky{display:block}body{padding-bottom:76px}header img{height:36px}.hero{min-height:88vh}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.btn{transition:none}}`;

const head = (title, desc) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow"><title>${title}</title><meta name="description" content="${desc}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>
<div class="preview">PREVIEW for Prairie Customs, not live yet. The form doesn't send anything.</div>
<header><div class="wrap"><a href="../"><img src="../img/logo.png" alt="Prairie Customs"></a><a class="call" href="tel:4035277955">Call ${PHONE}</a></div></header>`;

const form = (id, extra, btn) => `<form id="quote" onsubmit="event.preventDefault();this.querySelector('.ok').style.display='block';this.querySelector('button').style.display='none'">
 <label>First name<input name="name" autocomplete="given-name" required></label>
 <label>Mobile number<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required placeholder="403-"></label>
 <label>Vehicle<input name="vehicle" required placeholder="e.g. 2025 Ford F-150"></label>
 ${extra}
 <label class="check"><input type="checkbox" required><span>Yes, Prairie Customs can text me about my quote. Reply STOP any time to stop.</span></label>
 <button class="btn" type="submit">${btn}</button>
 <div class="ok"><b>Thanks! This is the preview.</b><br>In the live version, you'd get a text from ${PHONE} within a minute to book a time.</div>
 <p class="small">We only use your details to answer your request. No spam.</p></form>`;

const foot = `<footer><div class="wrap">Prairie Customs · Medicine Hat, Alberta · <a href="tel:4035277955">${PHONE}</a><br>Ceramic Pro Elite dealer. Offer terms to be confirmed by Prairie Customs before launch.</div></footer>`;

const ceramic = head("Ceramic Pro Gold + free Rain glass coating | Prairie Customs, Medicine Hat", "Ceramic Pro Gold coating from $2,400 with free Ceramic Pro Rain glass coating. Ceramic Pro Elite dealer in Medicine Hat.") + `
<section class="hero"><img src="../img/beading.jpg" alt="Water beading on a coated hood at Prairie Customs"><div class="wrap">
 <div class="eyebrow">// Medicine Hat · Ceramic Pro Elite dealer</div>
 <h1>Free Ceramic Pro Rain glass coating with Ceramic Pro Gold</h1>
 <p class="sub">Gold from $2,400. A free 15-minute paint check before we quote, so you know the exact price.</p>
 <a class="btn" href="#get">Get my free quote</a>
 <div class="trust"><img src="../img/elite.png" alt="Ceramic Pro Elite Dealer"><span>Warranty-backed</span><span>Texted back in about a minute</span></div>
</div></section>
<section><div class="wrap"><h2>What you get</h2><div class="grid">
 <div class="card"><b>Deep gloss that lasts</b><p>A hard ceramic layer over all your paint keeps that new-vehicle shine.</p></div>
 <div class="card"><b>Winter washes in half the time</b><p>Salt, slush and grime rinse off instead of sticking.</p></div>
 <div class="card"><b>A Ceramic Pro warranty</b><p>Keep it active with a yearly check-up, which is free.</p></div>
 <div class="card offer"><b>Free: Ceramic Pro Rain</b><p>A glass coating for your windshield, so rain and slush bead up and roll off.</p></div>
</div></div></section>
<section><div class="wrap"><h2>How it works</h2><div class="steps">
 <div class="step"><div><b>Tell us your vehicle</b><p>Takes 20 seconds. We text you back in about a minute.</p></div></div>
 <div class="step"><div><b>Free 15-minute paint check</b><p>We look at your paint and give you an exact price. No pressure.</p></div></div>
 <div class="step"><div><b>We do the work</b><p>Paint prep, Ceramic Pro Gold and Rain on the glass. Most vehicles take about 2 days.</p></div></div>
</div></div></section>
<section><div class="wrap"><h2>Work from our shop</h2><div class="photos">
 <img src="../img/black-suv.jpg" alt="Black SUV in the Prairie Customs bay" loading="lazy"><img src="../img/red-wrx.jpg" alt="Red sedan in the Prairie Customs bay" loading="lazy"><img src="../img/corvette.jpg" alt="Grey sports car in the Prairie Customs bay" loading="lazy"><img src="../img/film-install.jpg" alt="Installer applying paint protection film" loading="lazy">
</div></div></section>
<section><div class="wrap"><h2>Price</h2><div class="price">
 <div class="card"><span class="small">Ceramic Pro Gold</span><strong>From $2,400</strong><p>Exact price after the free paint check. It depends on your vehicle's size and paint.</p></div>
 <div class="card offer"><span class="small">Included with Gold</span><strong>Rain: free</strong><p>Ceramic Pro Rain glass coating on your windshield.</p></div>
</div></div></section>
<section><div class="wrap"><h2>Questions</h2>
 <details><summary>How long does it take?</summary><p>Most vehicles take about 2 days, including paint prep.</p></details>
 <details><summary>Will it affect my factory warranty?</summary><p>No. It goes on top of the factory paint.</p></details>
 <details><summary>Should I add paint protection film too?</summary><p>If you drive a lot of gravel, film on the front end stops rock chips. We'll show you options at the paint check.</p></details>
</div></section>
<section id="get"><div class="wrap"><h2>Get your free quote</h2>${form("c", `<label>When are you thinking?<select name="when"><option>This month</option><option>Next month</option><option>Just pricing for now</option></select></label>`, "Get my free quote")}</div></section>
${foot}<div class="sticky"><a class="btn" href="#get">Get my free quote</a></div></body></html>`;

const chip = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Windshield with a small chip" style="width:100%;height:100%"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4a5c"/><stop offset="1" stop-color="#0b0b0c"/></linearGradient><radialGradient id="c" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#cfe3ff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="400" height="300" fill="url(#g)"/><path d="M0 250 Q200 180 400 250" stroke="#8fa3b8" stroke-opacity=".25" stroke-width="2" fill="none"/><circle cx="215" cy="62" r="20" fill="url(#c)"/><g stroke="#fff" stroke-opacity=".85" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M215 62l26-8M215 62l-22-13M215 62l5 25M215 62l-25 9M215 62l16 19M215 62l3-27"/></g></svg>`;

const glass = head("Windshield chip repair in 30 minutes | Prairie Customs, Medicine Hat", "Windshield chip fixed in about 30 minutes. Often $0 with insurance, or $60. Prairie Customs, Medicine Hat.") + `
<section class="hero"><div style="position:absolute;inset:0;opacity:.85">${chip}</div><div class="wrap">
 <div class="eyebrow">// Medicine Hat · while you wait</div>
 <h1>Windshield chip fixed in 30 minutes</h1>
 <p class="sub">Often $0 with insurance, or $60. Fix it before the cold turns it into a crack.</p>
 <a class="btn" href="#get">Book my repair</a>
 <div class="trust"><span>About 30 minutes</span><span>We help with the insurance claim</span><span>Texted back in about a minute</span></div>
</div></section>
<section><div class="wrap"><h2>Why fix it now</h2><div class="grid">
 <div class="card"><b>Chips can spread</b><p>Cold nights, bumps and the defroster can turn a small chip into a crack.</p></div>
 <div class="card"><b>A repair costs less than a new windshield</b><p>A chip repair is $60. A replacement starts at $350.</p></div>
 <div class="card"><b>Often free with insurance</b><p>Many Alberta plans cover chip repair. Bring your policy number and we'll help with the claim.</p></div>
</div></div></section>
<section><div class="wrap"><h2>How it works</h2><div class="steps">
 <div class="step"><div><b>Book in 20 seconds</b><p>We text you back in about a minute with open times.</p></div></div>
 <div class="step"><div><b>Bring your policy number</b><p>If you have insurance, we help with the claim. No insurance? It's $60.</p></div></div>
 <div class="step"><div><b>Done in about 30 minutes</b><p>Grab a coffee and you're back on the road.</p></div></div>
</div></div></section>
<section><div class="wrap"><h2>Price</h2><div class="price">
 <div class="card"><span class="small">Chip repair</span><strong>$60</strong><p>Often $0 with insurance. Check your policy.</p></div>
 <div class="card"><span class="small">Already cracked?</span><strong>From $350</strong><p>Windshield replacement. We'll check it and quote you.</p></div>
 <div class="card offer"><span class="small">While you're here</span><strong>Ask about Rain</strong><p>Ceramic Pro Rain makes rain and slush roll off your glass.</p></div>
</div></div></section>
<section><div class="wrap"><h2>Our shop</h2><div class="photos">
 <img src="../img/truck.jpg" alt="Truck in the Prairie Customs bay" loading="lazy"><img src="../img/black-suv.jpg" alt="Black SUV in the Prairie Customs bay" loading="lazy"><img src="../img/film-install.jpg" alt="Prairie Customs installer at work" loading="lazy">
</div></div></section>
<section><div class="wrap"><h2>Questions</h2>
 <details><summary>Will the chip disappear completely?</summary><p>A repair stops it from spreading and makes it much less visible. A small mark can remain.</p></details>
 <details><summary>Does my insurance cover it?</summary><p>Many comprehensive plans cover chip repair. Bring your policy number and we'll help check.</p></details>
 <details><summary>What if it's already cracked?</summary><p>We'll look at it. If it can't be repaired, replacement starts at $350.</p></details>
</div></section>
<section id="get"><div class="wrap"><h2>Book your repair</h2>${form("g", `<label>Do you have insurance?<select name="ins"><option>Yes</option><option>No</option><option>Not sure</option></select></label>`, "Book my repair")}</div></section>
${foot}<div class="sticky"><a class="btn" href="#get">Book my repair</a></div></body></html>`;

const index = head("Prairie Customs landing pages (preview)", "Preview landing pages.").replace('href="../"', 'href="./"').replace(/\.\.\/img\//g, "img/") + `
<section><div class="wrap"><h2>Preview landing pages</h2><div class="grid">
 <a class="card" href="ceramic/" style="text-decoration:none"><b>Ceramic Pro Gold + free Rain</b><p>For the coating video and still.</p></a>
 <a class="card" href="windshield/" style="text-decoration:none"><b>Windshield chip repair</b><p>For the windshield video and still.</p></a>
</div></div></section>${foot}</body></html>`;

const out = __dirname;
fs.mkdirSync(path.join(out, "ceramic"), { recursive: true });
fs.mkdirSync(path.join(out, "windshield"), { recursive: true });
fs.writeFileSync(path.join(out, "ceramic", "index.html"), ceramic);
fs.writeFileSync(path.join(out, "windshield", "index.html"), glass);
fs.writeFileSync(path.join(out, "index.html"), index);
fs.writeFileSync(path.join(out, "robots.txt"), "User-agent: *\nDisallow: /\n");
fs.writeFileSync(path.join(out, ".nojekyll"), "");
console.log("built");
