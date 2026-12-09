/* =====================================================================
   Co-Branded Offer Page — template engine (zero dependencies)
   ---------------------------------------------------------------------
   render(data) returns a complete HTML document following Esteban's
   LOCKED structure (13 sections, fixed order). Only the visual layer and
   the per-prospect content live here; the structure never changes.

   Content strings may contain inline HTML (e.g. <em>, <b>, &ndash;):
   they are RL-authored and passed through as-is. See prospects/*.json
   for the data shape and README.md for the workflow.
   ===================================================================== */

const CSS = `
:root{
  --ink:#1C0A24;--ink-2:#5B4A66;--paper:#FBF7F3;--paper-2:#F2EAF0;
  --aubergine:#230733;--royal:#4A0A6E;--purple:#8A1CC0;--magenta:#DB0154;
  --line:rgba(28,10,36,.14);--line-soft:rgba(28,10,36,.08);
  --line-on-dark:rgba(255,255,255,.16);--ink-on-dark:#F4ECF4;--ink-2-on-dark:#C6B2CE;--ok:#1F7A54;
  --font-display:"Instrument Serif",Georgia,"Times New Roman",serif;
  --font-body:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  color-scheme:light;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--font-body);font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
.wrap{max-width:1080px;margin:0 auto;padding:0 24px}
.narrow{max-width:760px}
section{padding:88px 0}
h1,h2,h3{text-wrap:balance;margin:0;font-weight:400}
p{margin:0}
a{color:inherit}
.display{font-family:var(--font-display);font-weight:400;line-height:1.04;letter-spacing:-.01em}
.display em{font-style:italic}
.eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:12.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--magenta);margin-bottom:22px}
.eyebrow::before{content:"";width:26px;height:1.5px;background:var(--magenta);display:inline-block}
.eyebrow .num{color:var(--ink-2);font-variant-numeric:tabular-nums}
.on-dark .eyebrow{color:#FF6FA3}
.on-dark .eyebrow::before{background:#FF6FA3}
.on-dark .eyebrow .num{color:var(--ink-2-on-dark)}
.h-lead{font-size:clamp(34px,5vw,58px)}
.h-sec{font-size:clamp(30px,4.2vw,46px);margin-bottom:18px}
.sub{color:var(--ink-2);font-size:19px;max-width:56ch}
.on-dark{background:var(--aubergine);color:var(--ink-on-dark)}
.on-dark .sub{color:var(--ink-2-on-dark)}
.btn{display:inline-flex;align-items:center;gap:9px;font-weight:600;font-size:15.5px;letter-spacing:.01em;padding:15px 26px;border-radius:2px;text-decoration:none;transition:transform .15s ease,background .15s ease,border-color .15s ease;border:1.5px solid transparent;cursor:pointer}
.btn:hover{transform:translateY(-1px)}
.btn-primary{background:var(--purple);color:#fff}
.btn-primary:hover{background:#9B2DD6}
.btn-ghost{background:transparent;border-color:var(--line-on-dark);color:var(--ink-on-dark)}
.btn-ghost:hover{border-color:var(--ink-on-dark)}
.btn-dark{background:var(--ink);color:var(--paper)}
.btn-dark:hover{background:#34123F}
.btn-arrow{font-size:1.1em;line-height:1}
:focus-visible{outline:2.5px solid var(--purple);outline-offset:3px;border-radius:2px}
.topbar{position:sticky;top:0;z-index:50;background:rgba(251,247,243,.86);backdrop-filter:saturate(1.3) blur(10px);border-bottom:1px solid var(--line-soft)}
.topbar .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:66px;flex-wrap:wrap;padding-top:10px;padding-bottom:10px}
.cobrand{display:flex;align-items:center;gap:16px;font-weight:600}
.mark{display:flex;align-items:center;gap:9px}
.mono-r{width:30px;height:30px;border-radius:50%;color:#fff;display:grid;place-items:center;font-family:var(--font-display);font-size:20px;line-height:1;background:linear-gradient(135deg,#8A1CC0,#4A0A6E)}
.wordmark{font-size:15px;letter-spacing:.01em;white-space:nowrap}
.wordmark small{display:block;font-weight:500;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-2)}
.cross{color:var(--ink-2);font-size:15px}
.client-mark{font-size:15px;letter-spacing:.02em;white-space:nowrap}
.client-mark b{font-weight:700}
.call-pill{display:inline-flex;align-items:center;gap:8px;text-decoration:none;border:1.5px solid var(--line);border-radius:100px;padding:8px 15px;font-size:13.5px;font-weight:600;color:var(--ink);white-space:nowrap}
.call-pill .dot{width:7px;height:7px;border-radius:50%;background:var(--magenta)}
.call-pill:hover{border-color:var(--purple)}
.hero{padding:76px 0 92px}
.hero .prep{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-2-on-dark);margin-bottom:26px}
.hero-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:54px;align-items:start}
.hero h1{margin-bottom:22px}
.hero .sub{font-size:20px;margin-bottom:26px}
.callline{font-size:14.5px;color:var(--ink-2-on-dark);margin-bottom:28px}
.callline b{color:var(--ink-on-dark);font-weight:600}
.cta-row{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:34px}
.checklist{list-style:none;padding:0;margin:0 0 30px;display:grid;gap:13px}
.checklist li{display:flex;gap:13px;align-items:flex-start;font-size:15.5px;color:var(--ink-on-dark)}
.checklist .ck{flex:none;width:21px;height:21px;border-radius:50%;border:1.5px solid #FF6FA3;color:#FF6FA3;display:grid;place-items:center;font-size:12px;margin-top:2px}
.priceline{font-size:14px;color:var(--ink-2-on-dark);border-top:1px solid var(--line-on-dark);padding-top:22px;max-width:46ch}
.priceline b{color:var(--ink-on-dark);font-weight:600}
.leak{background:var(--paper);color:var(--ink);border-radius:4px;overflow:hidden;box-shadow:0 30px 70px -40px rgba(0,0,0,.6)}
.leak-head{padding:22px 26px;border-bottom:1px solid var(--line)}
.leak-badge{display:inline-block;font-size:11px;font-weight:600;letter-spacing:.13em;text-transform:uppercase;color:var(--magenta);margin-bottom:9px}
.leak-head h3{font-family:var(--font-display);font-size:26px}
.leak-rows{padding:8px 26px 10px}
.leak-row{display:flex;justify-content:space-between;align-items:baseline;gap:18px;padding:13px 0;border-bottom:1px solid var(--line-soft)}
.leak-row:last-child{border-bottom:none}
.leak-row .lbl{color:var(--ink-2);font-size:14.5px;max-width:60%}
.leak-row .val{font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.leak-row.hl{margin:4px -26px 0;padding:16px 26px;background:var(--ink);color:var(--ink-on-dark);border:none}
.leak-row.hl .lbl{color:var(--ink-2-on-dark)}
.leak-row.hl .val{font-family:var(--font-display);font-size:26px;color:#fff}
.leak-foot{padding:16px 26px 20px;font-size:12.5px;color:var(--ink-2);line-height:1.5}
.stats{background:var(--paper-2);padding:52px 0}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:28px}
.stat .n{font-family:var(--font-display);font-size:clamp(38px,4.5vw,54px);line-height:1;color:var(--royal)}
.stat .l{font-size:14px;color:var(--ink-2);margin-top:8px;max-width:20ch}
.stats-grid .stat{position:relative;padding-left:26px}
.stats-grid .stat::before{content:"";position:absolute;left:0;top:4px;bottom:4px;width:2px;background:var(--purple);opacity:.45}
.intro-line{font-size:19px;color:var(--ink-2);max-width:62ch;margin-bottom:46px}
.pain-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line-soft);border:1px solid var(--line-soft)}
.pain{background:var(--paper);padding:28px 26px}
.pain h3{font-family:var(--font-display);font-size:24px;margin-bottom:9px;line-height:1.08}
.pain p{font-size:15px;color:var(--ink-2)}
.goal{margin-top:34px;background:var(--ink);color:var(--ink-on-dark);padding:30px 34px;border-radius:4px;display:flex;gap:28px;align-items:center;flex-wrap:wrap}
.goal .eyebrow{color:#FF6FA3;margin:0}
.goal .eyebrow::before{background:#FF6FA3}
.goal p{font-family:var(--font-display);font-size:clamp(22px,3vw,30px);line-height:1.12;flex:1;min-width:280px}
.matrix{display:grid;gap:14px}
.mrow{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border:1px solid var(--line);border-radius:4px;overflow:hidden;background:var(--paper)}
.mcell{padding:20px 22px;border-right:1px solid var(--line-soft)}
.mcell:last-child{border-right:none}
.mcell .cap{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-2);margin-bottom:9px}
.mcell.today .cap{color:var(--magenta)}
.mcell.promise{background:var(--paper-2)}
.mcell p{font-size:14.5px}
.mcell.promise p{font-weight:500}
.scope{display:inline-block;margin-top:14px;font-size:11.5px;font-weight:600;letter-spacing:.04em;padding:4px 11px;border-radius:100px;border:1px solid var(--line)}
.scope.both{color:var(--royal);border-color:rgba(74,10,110,.3);background:rgba(74,10,110,.06)}
.scope.managed{color:var(--magenta);border-color:rgba(219,1,84,.3);background:rgba(219,1,84,.06)}
.seat{display:grid;grid-template-columns:.9fr 1.1fr;gap:48px;align-items:start}
.seat-card{border:1px solid var(--line);border-radius:4px;background:var(--paper);overflow:hidden}
.seat-card .sc-head{padding:24px 26px;border-bottom:1px solid var(--line);background:var(--paper-2)}
.seat-card .sc-head h3{font-family:var(--font-display);font-size:28px;line-height:1.05}
.seat-card .sc-head .meta{font-size:13.5px;color:var(--ink-2);margin-top:8px;letter-spacing:.01em}
.sc-block{padding:20px 26px;border-bottom:1px solid var(--line-soft)}
.sc-block:last-child{border-bottom:none}
.sc-block .k{font-size:11.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--magenta);margin-bottom:11px}
.sc-block p{font-size:15px;color:var(--ink-2)}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{font-size:13px;font-weight:500;padding:6px 12px;border:1px solid var(--line);border-radius:100px;background:var(--paper)}
.day{list-style:none;margin:0;padding:0}
.day li{display:grid;grid-template-columns:120px 1fr;gap:18px;padding:14px 0;border-bottom:1px solid var(--line-soft)}
.day li:last-child{border-bottom:none}
.day .t{font-variant-numeric:tabular-nums;font-weight:600;font-size:14.5px;color:var(--royal)}
.day .d{font-size:15px;color:var(--ink-2)}
.day .d b{color:var(--ink);font-weight:600}
.foot-note{font-size:13px;color:var(--ink-2);margin-top:18px;font-style:italic}
.stories{background:var(--paper-2)}
.story-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;margin-top:8px}
.story{background:var(--paper);border:1px solid var(--line);border-radius:4px;padding:28px 28px 24px;display:flex;flex-direction:column}
.story .worry{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-2);margin-bottom:16px}
.story .quote{font-family:var(--font-display);font-size:29px;line-height:1.1;margin-bottom:16px}
.story .quote::before{content:"\\201C"}
.story .quote::after{content:"\\201D"}
.story .body{font-size:14.5px;color:var(--ink-2);margin-bottom:18px;flex:1}
.story .who{font-weight:600;font-size:14.5px}
.story .who span{color:var(--ink-2);font-weight:400}
.story-stats{display:flex;gap:22px;margin:16px 0 4px;flex-wrap:wrap}
.story-stats div .sn{font-family:var(--font-display);font-size:26px;color:var(--royal);line-height:1}
.story-stats div .sl{font-size:12px;color:var(--ink-2)}
.story .link{margin-top:16px;font-size:14px;font-weight:600;color:var(--purple);text-decoration:none;display:inline-flex;gap:7px;align-items:center}
.story .link:hover{text-decoration:underline}
.coach{margin-top:22px;border:1px solid var(--line);border-radius:4px;padding:22px 26px;background:var(--paper);display:flex;gap:16px;align-items:baseline;flex-wrap:wrap}
.coach .k{font-size:11.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--magenta);white-space:nowrap}
.coach p{font-size:15px;color:var(--ink-2)}
.plans{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;margin-top:10px}
.plan{border:1px solid var(--line);border-radius:4px;background:var(--paper);padding:30px 30px 34px;display:flex;flex-direction:column;position:relative}
.plan.feat{border-color:var(--royal);box-shadow:0 24px 60px -45px rgba(74,10,110,.8)}
.plan .tag{position:absolute;top:-12px;left:28px;font-size:11.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;background:var(--magenta);color:#fff;padding:5px 13px;border-radius:100px}
.plan h3{font-family:var(--font-display);font-size:30px;line-height:1.04;margin-bottom:8px}
.plan .psum{font-size:14.5px;color:var(--ink-2);margin-bottom:22px;min-height:44px}
.plan .price{display:flex;align-items:baseline;gap:8px;border-top:1px solid var(--line-soft);padding-top:20px}
.plan .price .amt{font-family:var(--font-display);font-size:42px;line-height:1;color:var(--ink)}
.plan .price .per{font-size:15px;color:var(--ink-2)}
.plan .pnote{font-size:13px;color:var(--ink-2);margin-top:10px;line-height:1.5}
.plan .pnote b{color:var(--ink);font-weight:600}
.plan .btn{margin:22px 0 24px;justify-content:center}
.feats{list-style:none;margin:0;padding:0;display:grid;gap:11px}
.feats li{display:flex;gap:11px;font-size:14.5px;align-items:flex-start}
.feats .ck{flex:none;width:19px;height:19px;border-radius:50%;background:rgba(31,122,84,.12);color:var(--ok);display:grid;place-items:center;font-size:11px;margin-top:2px}
.feats .no{flex:none;width:19px;height:19px;border-radius:50%;background:rgba(28,10,36,.07);color:var(--ink-2);display:grid;place-items:center;font-size:11px;margin-top:2px}
.feats li.excl{color:var(--ink-2)}
.addon{margin-top:20px;background:var(--ink);color:var(--ink-on-dark);border-radius:4px;padding:32px 34px}
.addon-top{display:flex;justify-content:space-between;align-items:baseline;gap:20px;flex-wrap:wrap;margin-bottom:8px}
.addon-top h3{font-family:var(--font-display);font-size:28px}
.addon-price{white-space:nowrap}
.addon-price .was{text-decoration:line-through;color:var(--ink-2-on-dark);font-size:17px;margin-right:8px}
.addon-price .now{font-family:var(--font-display);font-size:32px}
.addon-price .per{font-size:13px;color:var(--ink-2-on-dark)}
.addon>p{color:var(--ink-2-on-dark);font-size:14.5px;max-width:70ch;margin-bottom:22px}
.agents{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line-on-dark);border:1px solid var(--line-on-dark);border-radius:3px;overflow:hidden}
.agent{background:var(--aubergine);padding:18px 18px}
.agent .an{font-weight:600;font-size:14.5px;margin-bottom:7px;color:#fff}
.agent .ad{font-size:13px;color:var(--ink-2-on-dark);line-height:1.45}
.addon .pnote{font-size:12.5px;color:var(--ink-2-on-dark);margin-top:16px;font-style:italic}
.tablewrap{overflow-x:auto;border:1px solid var(--line);border-radius:4px}
table.cost{width:100%;border-collapse:collapse;min-width:720px;background:var(--paper)}
table.cost th,table.cost td{text-align:left;padding:17px 20px;border-bottom:1px solid var(--line-soft);font-size:14.5px;vertical-align:top}
table.cost thead th{background:var(--paper-2);font-size:13px;font-weight:600;letter-spacing:.02em}
table.cost thead th.feat{color:var(--royal)}
table.cost tbody th{font-weight:600;color:var(--ink-2);font-size:13px;letter-spacing:.02em;width:150px;background:var(--paper-2)}
table.cost td.feat{background:rgba(74,10,110,.045);font-weight:600;color:var(--ink)}
table.cost tr:last-child th,table.cost tr:last-child td{border-bottom:none}
.tfoot-note{font-size:13px;color:var(--ink-2);margin-top:16px;line-height:1.55}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--line-soft);border:1px solid var(--line-soft)}
.step{background:var(--paper);padding:28px 24px}
.step .sn{font-family:var(--font-display);font-size:40px;color:var(--purple);line-height:1;margin-bottom:14px}
.step h3{font-size:17px;font-weight:600;margin-bottom:8px}
.step p{font-size:14.5px;color:var(--ink-2)}
.why{background:var(--paper-2)}
.why-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:54px;align-items:start}
.why-body p{font-size:17px;color:var(--ink-2);margin-bottom:18px}
.why-body p b{color:var(--ink);font-weight:600}
.faq{display:grid;gap:0;border-top:1px solid var(--line)}
.faq details{border-bottom:1px solid var(--line)}
.faq summary{list-style:none;cursor:pointer;padding:19px 0;font-weight:600;font-size:16px;display:flex;justify-content:space-between;gap:16px;align-items:center}
.faq summary::-webkit-details-marker{display:none}
.faq summary .ic{flex:none;width:22px;height:22px;position:relative;transition:transform .2s}
.faq summary .ic::before,.faq summary .ic::after{content:"";position:absolute;background:var(--purple);transition:opacity .2s}
.faq summary .ic::before{top:10px;left:3px;right:3px;height:2px}
.faq summary .ic::after{left:10px;top:3px;bottom:3px;width:2px}
.faq details[open] summary .ic::after{opacity:0}
.faq details[open] summary .ic{transform:rotate(180deg)}
.faq .ans{padding:0 0 22px;font-size:15.5px;color:var(--ink-2);max-width:68ch}
.final{text-align:center}
.final h2{font-size:clamp(34px,5vw,56px);margin-bottom:20px}
.final p{font-size:19px;color:var(--ink-2-on-dark);max-width:60ch;margin:0 auto 32px}
.final .cta-row{justify-content:center;margin-bottom:24px}
.final .sched{font-size:14.5px}
.final .sched a{color:#FF6FA3;font-weight:600}
.final .email{font-size:14.5px;color:var(--ink-2-on-dark);margin-top:10px}
.final .email a{color:var(--ink-on-dark);font-weight:600}
footer{background:var(--aubergine);color:var(--ink-2-on-dark);padding:48px 0 54px;border-top:1px solid var(--line-on-dark)}
.foot-grid{display:flex;justify-content:space-between;gap:32px;flex-wrap:wrap;align-items:flex-start}
.foot-cobrand{display:flex;align-items:center;gap:14px;color:var(--ink-on-dark);font-weight:600}
.foot-cobrand .mono-r{width:28px;height:28px;font-size:18px}
.foot-meta{font-size:13.5px;line-height:1.7;text-align:right}
.foot-meta a{color:var(--ink-on-dark);font-weight:600;text-decoration:none}
.disclaimer{margin-top:36px;padding-top:22px;border-top:1px solid var(--line-on-dark);font-size:12px;color:var(--ink-2-on-dark);line-height:1.6}
@media (max-width:900px){
  .hero-grid,.seat,.why-grid{grid-template-columns:1fr;gap:40px}
  .stats-grid{grid-template-columns:repeat(2,1fr);gap:28px 20px}
  .pain-grid,.steps{grid-template-columns:repeat(2,1fr)}
  .story-grid,.plans{grid-template-columns:1fr}
  .agents{grid-template-columns:repeat(2,1fr)}
  .mrow{grid-template-columns:1fr 1fr}
  .mcell{border-bottom:1px solid var(--line-soft)}
  .foot-meta{text-align:left}
}
@media (max-width:560px){
  section{padding:62px 0}
  .wrap{padding:0 18px}
  .pain-grid,.steps,.stats-grid,.agents{grid-template-columns:1fr}
  .mrow{grid-template-columns:1fr}
  .mcell{border-right:none}
  .day li{grid-template-columns:1fr;gap:3px}
  .foot-grid{flex-direction:column}
}
`;

/* -------- small render helpers -------- */
const list = (arr, fn) => (arr || []).map(fn).join("\n");

function renderStats(stats) {
  return list(stats, s => `      <div class="stat"><div class="n">${s.n}</div><div class="l">${s.l}</div></div>`);
}
function renderPains(pains) {
  return list(pains, p => `      <div class="pain"><h3>${p.h}</h3><p>${p.p}</p></div>`);
}
function renderMatrix(rows) {
  return list(rows, r => {
    const scopeClass = r.scope === "managed" ? "managed" : "both";
    const scopeLabel = r.scope === "managed" ? "Managed only" : "Both options";
    return `      <div class="mrow">
        <div class="mcell today"><div class="cap">Today</div><p>${r.today}</p></div>
        <div class="mcell"><div class="cap">What you want</div><p>${r.want}</p></div>
        <div class="mcell"><div class="cap">What we do</div><p>${r.do}</p><span class="scope ${scopeClass}">${scopeLabel}</span></div>
        <div class="mcell promise"><div class="cap">Our promise</div><p>${r.promise}</p></div>
      </div>`;
  });
}
const chips = arr => list(arr, c => `<span class="chip">${c}</span>`);
function renderDay(day) {
  return list(day, b => `          <li><span class="t">${b.t}</span><span class="d">${b.d}</span></li>`);
}
function renderStories(items) {
  return list(items, s => {
    const stats = (s.stats && s.stats.length)
      ? `        <div class="story-stats">${s.stats.map(x => `<div><div class="sn">${x.sn}</div><div class="sl">${x.sl}</div></div>`).join("")}</div>`
      : "";
    return `      <div class="story">
        <div class="worry">${s.worry}</div>
        <div class="quote display">${s.quote}</div>
        <p class="body">${s.body}</p>
${stats}
        <div class="who">${s.who} <span>&middot; ${s.whoSub}</span></div>
        <a class="link" href="${s.link.href}">${s.link.label} <span>&rarr;</span></a>
      </div>`;
  });
}
function renderPlan(p) {
  const tag = p.tag ? `<span class="tag">${p.tag}</span>` : "";
  const btnClass = p.btnStyle === "dark" ? "btn-dark" : "btn-primary";
  const feats = list(p.feats, f =>
    f.type === "no"
      ? `          <li class="excl"><span class="no">&times;</span> ${f.text}</li>`
      : `          <li><span class="ck">&check;</span> ${f.text}</li>`);
  return `      <div class="plan${p.feat ? " feat" : ""}">
        ${tag}
        <h3 class="display">${p.title}</h3>
        <p class="psum">${p.sum}</p>
        <div class="price"><span class="amt">${p.amt}</span><span class="per">${p.per}</span></div>
        <p class="pnote">${p.note}</p>
        <a class="btn ${btnClass}" href="#next">${p.btn}</a>
        <ul class="feats">
${feats}
        </ul>
      </div>`;
}
function renderAgents(agents) {
  return list(agents, a => `        <div class="agent"><div class="an">${a.an}</div><div class="ad">${a.ad}</div></div>`);
}
function renderCost(cost) {
  const head = cost.cols.map((c, i) =>
    `<th${i === cost.featCol ? ' class="feat"' : ""}>${c}</th>`).join("");
  const body = list(cost.rows, row => {
    const cells = row.map((cell, i) => {
      if (i === 0) return `            <th>${cell}</th>`;
      return `            <td${i === cost.featCol ? ' class="feat"' : ""}>${cell}</td>`;
    }).join("\n");
    return `          <tr>\n${cells}\n          </tr>`;
  });
  return { head, body };
}
function renderSteps(steps) {
  return list(steps, (s, i) =>
    `      <div class="step"><div class="sn">${i + 1}</div><h3>${s.h}</h3><p>${s.p}</p></div>`);
}
function renderFaq(faq) {
  return list(faq, (f, i) =>
    `        <details${i === 0 ? " open" : ""}>
          <summary>${f.q} <span class="ic"></span></summary>
          <div class="ans">${f.a}</div>
        </details>`);
}

/* -------- main render -------- */
function render(d) {
  const cost = renderCost(d.cost);
  const heroChecklist = list(d.hero.checklist, c => `          <li><span class="ck">&check;</span> ${c}</li>`);
  const roiRows = list(d.roi.rows, r => `          <div class="leak-row"><span class="lbl">${r.lbl}</span><span class="val">${r.val}</span></div>`);
  const whyBody = list(d.why.bodyHtml, p => `        <p>${p}</p>`);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${d.client.short} × Remote Latinos</title>
<meta name="description" content="A co-branded offer page prepared for ${d.contact.name} at ${d.client.name} by Remote Latinos, ahead of a scheduled call." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>${CSS}</style>
</head>
<body>

<header class="topbar">
  <div class="wrap">
    <div class="cobrand">
      <span class="mark"><span class="mono-r">R</span><span class="wordmark">Remote Latinos<small>Talent Hunt</small></span></span>
      <span class="cross">&times;</span>
      <span class="client-mark"><b>${d.client.short}</b>${d.client.suffix ? " " + d.client.suffix : ""}</span>
    </div>
    <a class="call-pill" href="#next"><span class="dot"></span> ${d.call.dayLabel} &middot; ${d.call.time}</a>
  </div>
</header>

<section class="hero on-dark">
  <div class="wrap">
    <p class="prep">Prepared for ${d.contact.name} &middot; ${d.client.name}</p>
    <div class="hero-grid">
      <div>
        <h1 class="display h-lead">${d.hero.headlineHtml}</h1>
        <p class="sub">${d.hero.subHtml}</p>
        <p class="callline">Our follow-up call: <b>${d.call.longLabel}</b></p>
        <div class="cta-row">
          <a class="btn btn-primary" href="${d.hero.cta1.href}">${d.hero.cta1.label} <span class="btn-arrow">&rarr;</span></a>
          <a class="btn btn-ghost" href="${d.hero.cta2.href}">${d.hero.cta2.label}</a>
        </div>
        <ul class="checklist">
${heroChecklist}
        </ul>
        <p class="priceline">${d.hero.priceLineHtml}</p>
      </div>
      <aside class="leak">
        <div class="leak-head">
          <span class="leak-badge">${d.roi.badge}</span>
          <h3 class="display">${d.roi.title}</h3>
        </div>
        <div class="leak-rows">
${roiRows}
          <div class="leak-row hl"><span class="lbl">${d.roi.highlight.lbl}</span><span class="val">${d.roi.highlight.val}</span></div>
        </div>
        <p class="leak-foot">${d.roi.foot}</p>
      </aside>
    </div>
  </div>
</section>

<section class="stats">
  <div class="wrap">
    <div class="stats-grid">
${renderStats(d.stats)}
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <span class="eyebrow"><span class="num">01</span> What you told us</span>
    <h2 class="display h-sec">${d.diagnosis.title}</h2>
    <p class="intro-line">${d.diagnosis.intro}</p>
    <div class="pain-grid">
${renderPains(d.diagnosis.pains)}
    </div>
    <div class="goal">
      <span class="eyebrow">Your goal</span>
      <p class="display">${d.diagnosis.goal}</p>
    </div>
  </div>
</section>

<section style="background:var(--paper-2)">
  <div class="wrap">
    <span class="eyebrow"><span class="num">02</span> Problem to promise</span>
    <h2 class="display h-sec">Every problem you named, matched to what we do about it.</h2>
    <p class="intro-line">${d.matrix.intro}</p>
    <div class="matrix">
${renderMatrix(d.matrix.rows)}
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <span class="eyebrow"><span class="num">03</span> The seat</span>
    <h2 class="display h-sec">${d.seat.title}</h2>
    <p class="intro-line">${d.seat.intro}</p>
    <div class="seat">
      <div class="seat-card">
        <div class="sc-head">
          <h3 class="display">${d.seat.roleTitle}</h3>
          <div class="meta">${d.seat.meta}</div>
        </div>
        <div class="sc-block"><div class="k">Owns</div><p>${d.seat.owns}</p></div>
        <div class="sc-block"><div class="k">Works in</div><div class="chips">${chips(d.seat.worksIn)}</div></div>
        <div class="sc-block"><div class="k">${d.seat.sellsLabel || "Sells what you print"}</div><div class="chips">${chips(d.seat.sells)}</div></div>
        <div class="sc-block"><div class="k">We hire for</div><div class="chips">${chips(d.seat.hireFor)}</div></div>
      </div>
      <div>
        <span class="eyebrow" style="color:var(--royal)">A sample day (Eastern)</span>
        <ul class="day">
${renderDay(d.seat.day)}
        </ul>
        <p class="foot-note">${d.seat.dayNote}</p>
      </div>
    </div>
  </div>
</section>

<section class="stories" id="stories">
  <div class="wrap">
    <span class="eyebrow"><span class="num">04</span> Owners like you</span>
    <h2 class="display h-sec">They had your problems. Here's what happened.</h2>
    <p class="intro-line">${d.stories.intro}</p>
    <div class="story-grid">
${renderStories(d.stories.items)}
      <div class="coach">
        <span class="k">Who coaches your specialist</span>
        <p>${d.stories.coach}</p>
      </div>
    </div>
  </div>
</section>

<section id="options">
  <div class="wrap">
    <span class="eyebrow"><span class="num">05</span> Your two options</span>
    <h2 class="display h-sec">Pick how much you want off your plate.</h2>
    <p class="intro-line">${d.options.intro}</p>
    <div class="plans">
${list(d.options.plans, renderPlan)}
    </div>
    <div class="addon">
      <div class="addon-top">
        <h3 class="display">${d.options.addon.title}</h3>
        <span class="addon-price"><span class="was">${d.options.addon.was}</span><span class="now">${d.options.addon.now}</span> <span class="per">${d.options.addon.per}</span></span>
      </div>
      <p>${d.options.addon.sum}</p>
      <div class="agents">
${renderAgents(d.options.addon.agents)}
      </div>
      <p class="pnote">${d.options.addon.note}</p>
    </div>
  </div>
</section>

<section style="background:var(--paper-2)">
  <div class="wrap">
    <span class="eyebrow"><span class="num">06</span> Year one, side by side</span>
    <h2 class="display h-sec">${d.cost.title}</h2>
    <div class="tablewrap">
      <table class="cost">
        <thead><tr>${cost.head}</tr></thead>
        <tbody>
${cost.body}
        </tbody>
      </table>
    </div>
    <p class="tfoot-note">${d.cost.foot}</p>
  </div>
</section>

<section>
  <div class="wrap">
    <span class="eyebrow"><span class="num">07</span> How we start</span>
    <h2 class="display h-sec">Four steps from this page to a specialist on your phones.</h2>
    <div class="steps">
${renderSteps(d.steps)}
    </div>
  </div>
</section>

<section class="why">
  <div class="wrap">
    <span class="eyebrow"><span class="num">08</span> Why Remote Latinos</span>
    <h2 class="display h-sec">We've done this before.</h2>
    <div class="why-grid">
      <div class="why-body">
${whyBody}
      </div>
      <div class="faq">
${renderFaq(d.why.faq)}
      </div>
    </div>
  </div>
</section>

<section class="final on-dark" id="next">
  <div class="wrap narrow">
    <h2 class="display">${d.finalCta.title}</h2>
    <p>${d.finalCta.body}</p>
    <div class="cta-row">
      <a class="btn btn-primary" href="${d.scheduleUrl}">${d.finalCta.btn} <span class="btn-arrow">&rarr;</span></a>
    </div>
    <p class="sched">Need a different time? <a href="${d.scheduleUrl}">Pick one here.</a></p>
    <p class="email">Questions before then: <a href="mailto:${d.email}">${d.email}</a></p>
  </div>
</section>

<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-cobrand"><span class="mono-r">R</span> Remote Latinos <span class="cross" style="color:var(--ink-2-on-dark)">&times;</span> ${d.client.short}</div>
      <div class="foot-meta">
        Prepared for ${d.contact.name}, ${d.client.name}<br>
        ${d.client.address} &middot; ${d.preparedDate}<br>
        <a href="mailto:${d.email}">${d.email}</a>
      </div>
    </div>
    <p class="disclaimer">${d.disclaimer}</p>
  </div>
</footer>

</body>
</html>
`;
}

module.exports = { render };
