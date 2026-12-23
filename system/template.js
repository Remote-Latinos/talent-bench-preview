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
  /* Talent Hunt Pro brand (Esteban): plum display, purple pill buttons,
     pink as a small accent only, lavender / white grounds. The old dark
     tokens now point at light values, so every former dark band is light. */
  --ink:#2B0F3A;--ink-2:#5F5269;--paper:#FFFFFF;--paper-2:#F9F2FB;
  --aubergine:#F9F2FB;--royal:#480068;--purple:#7E00B0;--magenta:#DB0154;
  --line:rgba(72,0,104,.14);--line-soft:rgba(72,0,104,.08);
  --line-on-dark:rgba(72,0,104,.14);--ink-on-dark:#2B0F3A;--ink-2-on-dark:#5F5269;--ok:#1F7A54;
  --font-display:"Trebuchet MS","Lucida Grande","Segoe UI",sans-serif;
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
.checklist .ck{flex:none;width:21px;height:21px;border-radius:50%;border:1.5px solid var(--magenta);color:var(--magenta);display:grid;place-items:center;font-size:12px;margin-top:2px}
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
.hero-grid.solo{grid-template-columns:1fr;max-width:820px}
.seat.solo,.why-grid.solo{grid-template-columns:1fr}
.cand-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px 18px;margin-top:8px}
.cand{background:var(--paper);border:1px solid var(--line);border-radius:4px;padding:30px 24px 24px;display:flex;flex-direction:column;gap:14px;position:relative}
.cand.vip{border-color:var(--royal);box-shadow:0 24px 60px -48px rgba(74,10,110,.8)}
.cand .badge{position:absolute;top:-11px;left:22px;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;background:var(--magenta);color:#fff;padding:4px 11px;border-radius:100px}
.cand-top{display:flex;gap:14px;align-items:center}
.cand-av{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-family:var(--font-display);font-size:19px;color:#fff;background:linear-gradient(135deg,#8A1CC0,#4A0A6E)}
.cand h3{font-family:var(--font-display);font-size:26px;line-height:1.05}
.cand-role{font-size:13.5px;color:var(--ink-2);margin-top:4px}
.cand-facts{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13px;font-weight:600;color:var(--royal)}
.cand-sum{font-size:14.5px;color:var(--ink-2);flex:1}
.cand .link{font-size:14px;font-weight:600;color:var(--purple);text-decoration:none;display:inline-flex;gap:7px;align-items:center}
.cand .link:hover{text-decoration:underline}
.more{margin-top:26px;border:1px solid var(--line);border-radius:4px;padding:22px 26px;background:var(--paper-2)}
.more .k{display:block;font-size:11.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--magenta);margin-bottom:14px}
.more-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px 24px}
.more-item{font-size:14.5px;line-height:1.5}
.more-item b{font-weight:600}
.more-item span{color:var(--ink-2)}
/* ---- Talent Hunt Pro theme overrides ---- */
.display{font-weight:700;color:var(--royal);line-height:1.12;letter-spacing:-.005em}
.display em{font-style:normal;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:7px}
.h-lead{font-size:clamp(32px,4.6vw,50px)}
.h-sec{font-size:clamp(27px,3.6vw,40px)}
.on-dark .eyebrow,.goal .eyebrow{color:var(--magenta)}
.on-dark .eyebrow::before,.goal .eyebrow::before{background:var(--magenta)}
.btn{border-radius:100px;font-size:16px;padding:15px 30px}
.btn-primary:hover{background:#6A0096}
.btn-ghost{border-color:var(--royal);color:var(--royal)}
.btn-ghost:hover{border-color:var(--royal);background:rgba(72,0,104,.05)}
.btn-dark{background:var(--purple);color:#fff}
.btn-dark:hover{background:#6A0096}
:focus-visible{border-radius:8px}
.topbar{background:var(--paper-2);border-bottom:none;backdrop-filter:none;-webkit-backdrop-filter:none;padding-top:14px}
.topbar .wrap{background:#fff;border:1px solid var(--line-soft);border-radius:100px;box-shadow:0 14px 34px -22px rgba(72,0,104,.45);min-height:74px;padding:10px 12px 10px 26px}
.rl-logo{height:40px;width:auto;display:block}
.client-mark b{font-family:var(--font-display);font-weight:700;font-size:17px;color:var(--royal)}
.client-logo{height:38px;width:auto;max-width:170px;object-fit:contain;display:block}
.call-pill{background:var(--purple);color:#fff;border:none;padding:13px 24px;font-size:15px}
.call-pill .dot{background:#fff}
.call-pill:hover{background:#6A0096}
.mono-r{background:var(--purple);font-family:var(--font-body);font-weight:700;font-size:15px}
.hero .prep{display:inline-flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--line);border-radius:100px;padding:9px 18px;color:var(--royal);letter-spacing:.08em;font-size:12.5px;font-weight:700}
.hero .prep::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--magenta);flex:none}
.callline{display:inline-flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--line);border-radius:100px;padding:11px 20px;font-size:15.5px;color:var(--ink)}
.callline::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--magenta);flex:none}
.callline b{color:var(--ink)}
.checklist li{color:var(--ink)}
.checklist .ck{border:none;width:auto;height:auto;color:var(--purple);font-size:16px;font-weight:700;margin-top:1px}
.priceline{border-top:none;padding-top:0;color:var(--ink-2)}
.priceline b{color:var(--ink)}
.leak{border-radius:20px;border:1px solid var(--line-soft);box-shadow:0 26px 60px -38px rgba(72,0,104,.4);overflow:visible;position:relative}
.leak-head{padding:30px 26px 18px}
.leak-badge{position:absolute;top:-17px;right:18px;margin:0;background:var(--magenta);color:#fff;border-radius:100px;padding:9px 17px;font-size:13.5px;font-weight:700;letter-spacing:0;text-transform:none;box-shadow:0 10px 22px -12px rgba(219,1,84,.6)}
.leak-head h3{font-weight:700;font-size:21px;color:var(--royal)}
.leak-row .lbl{color:var(--ink-2);font-size:15.5px}
.leak-row .val{font-weight:700;font-size:17px;color:var(--royal)}
.leak-row.hl{background:transparent;border-top:1px solid var(--line-soft);margin:0;padding:13px 0}
.leak-row.hl .lbl{color:var(--ink-2)}
.leak-row.hl .val{font-family:var(--font-body);font-size:17px;color:var(--magenta)}
.stats{background:#fff}
.stat .n{font-weight:700;color:var(--royal);font-size:clamp(30px,3.6vw,44px)}
.pain-grid,.steps{border-radius:18px;overflow:hidden}
.mrow,.seat-card,.story,.plan,.coach,.tablewrap,.cand,.more{border-radius:18px}
.pain h3{font-weight:700;font-size:19px;color:var(--royal)}
.goal{background:var(--paper-2);color:var(--ink);border:1px solid var(--line-soft);border-radius:18px}
.goal p{font-weight:700;font-size:clamp(19px,2.4vw,24px);color:var(--royal)}
.seat-card .sc-head h3{font-weight:700;font-size:22px;color:var(--royal)}
.story .quote{font-weight:700;font-size:21px;color:var(--royal)}
.story-stats div .sn,.plan .price .amt,.addon-price .now,.step .sn{font-weight:700;color:var(--royal)}
.story-stats div .sn{font-size:22px}
.plan h3{font-weight:700;font-size:23px;color:var(--royal)}
.plan .price .amt{font-size:34px}
.addon{background:var(--paper-2);color:var(--ink);border:1px solid var(--line-soft);border-radius:18px}
.addon-top h3{font-weight:700;font-size:22px;color:var(--royal)}
.addon-price .now{font-size:26px}
.agent{background:#fff}
.agent .an{color:var(--royal)}
.step .sn{font-size:32px;color:var(--purple)}
.chip{background:var(--paper-2);border-color:transparent;color:var(--royal)}
.cand.vip{border-color:rgba(126,0,176,.35);box-shadow:0 24px 54px -42px rgba(72,0,104,.55)}
.cand-av{background:var(--purple);font-family:var(--font-body);font-weight:700;font-size:16px}
.cand h3{font-weight:700;font-size:20px;color:var(--royal)}
.cand-facts{color:var(--purple)}
.final .sched a{color:var(--magenta)}
.final .email a{color:var(--royal)}
footer .foot-meta a{color:var(--royal)}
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
@media (max-width:900px){.cand-grid,.more-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:560px){.cand-grid,.more-grid{grid-template-columns:1fr}}
@media (max-width:640px){
  .topbar{padding-top:10px}
  .topbar .wrap{border-radius:24px;padding:10px 14px;min-height:0;gap:10px;margin:0 10px;width:auto}
  .cobrand{gap:10px;min-width:0;max-width:100%}
  .rl-logo{height:30px}
  .client-mark{min-width:0;overflow:hidden;text-overflow:ellipsis;font-size:13px}
  .client-mark b{font-size:14.5px}
  .client-logo{height:30px;max-width:120px}
  .call-pill{width:100%;justify-content:center;padding:10px 16px;font-size:13.5px}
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
        <div class="who">${s.who} <span>&middot; ${s.whoSub}</span></div>${s.link && s.link.href ? `
        <a class="link" href="${s.link.href}">${s.link.label} <span>&rarr;</span></a>` : ""}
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

/* -------- safety + small utilities -------- */
// Plain-text escape. Used for fields that come from outside RL (GHL booking
// form): in the lean layout they are text, never HTML.
const esc = s => String(s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
// Joins the non-empty pieces with newlines (drops "", null, undefined, false, 0).
const L = (...xs) => xs.filter(Boolean).join("\n");
const has = arr => Array.isArray(arr) && arr.length > 0;

function normalizeUrl(u) {
  let s = String(u || "").trim();
  if (!s) return null;
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try {
    const url = new URL(s);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    return url;
  } catch (e) {
    return null;
  }
}

/* -------- call time: derive the three labels from an ISO start -------- */
// GHL gives the appointment as a timestamp. If call.start is set and the
// labels are not, build "Tue, Dec 22" / "4:30 PM ET" / "Tuesday, Dec 22 · 4:30 PM ET".
const TZ_ABBR = {
  "America/New_York": "ET", "America/Detroit": "ET", "America/Chicago": "CT",
  "America/Denver": "MT", "America/Phoenix": "MT", "America/Los_Angeles": "PT",
};
function deriveCall(call) {
  if (!call || !call.start || call.dayLabel) return call;
  const dt = new Date(call.start);
  if (isNaN(dt)) throw new Error(`call.start is not a valid date: "${call.start}"`);
  const tz = call.timeZone || "America/New_York";
  const f = o => new Intl.DateTimeFormat("en-US", Object.assign({ timeZone: tz }, o)).format(dt);
  const abbr = TZ_ABBR[tz] || f({ timeZoneName: "short" }).split(" ").pop();
  const time = `${f({ hour: "numeric", minute: "2-digit" })} ${abbr}`;
  return Object.assign({}, call, {
    dayLabel: f({ weekday: "short", month: "short", day: "numeric" }),
    time,
    longLabel: `${f({ weekday: "long", month: "short", day: "numeric" })} &middot; ${time}`,
  });
}

/* -------- lean layout: defaults derived from the booking -------- */
// Applies only when "layout": "lean". The prospect JSON carries just the
// booking basics + hand-picked bench examples; everything else below is
// generic RL copy built from the company name and role.
// DRAFT COPY — lock Esteban's exact wording before client use.
const LEAN_STATS = [
  { n: "2,000+", l: "companies served" },
  { n: "1,300+", l: "applicants vetted every month" },
  { n: "7&ndash;10 days", l: "to a hire at work" },
  { n: "Under 4 days", l: "to your shortlist" },
];
const LEAN_STEPS = [
  { h: "Our call", p: "We walk through these examples and what the right hire looks like for you." },
  { h: "Kickoff interview", p: "We learn your business and write the playbook for the seat." },
  { h: "The hunt", p: "3&ndash;5 finalists, each with a recorded video. You interview the ones you like." },
  { h: "Launch", p: "Onboarding, a 30/60/90 plan, and your hire at work in 7&ndash;10 days." },
];
const LEAN_WHY = [
  "Our first client was <b>HighLevel</b> &mdash; we placed its 37th employee. Since then, we've served <b>2,000+ companies.</b>",
  "Every finalist is screened for near-native English &mdash; a written test, a recorded video and a live interview &mdash; before you meet them.",
];

function applyLean(src) {
  const d = JSON.parse(JSON.stringify(src));
  // Booking fields are untrusted plain text: escape once, here.
  d.client = d.client || {};
  d.client.name = esc(d.client.name || "");
  d.client.short = d.client.short ? esc(d.client.short) : d.client.name;
  if (d.client.suffix) d.client.suffix = esc(d.client.suffix);
  if (d.client.address) d.client.address = esc(d.client.address);
  const site = normalizeUrl(d.client.website);
  d.client.website = site ? site.href : "";
  if (d.contact && d.contact.name) d.contact.name = esc(d.contact.name);
  d.seat = d.seat || {};
  d.seat.roleTitle = esc(d.seat.roleTitle || "");

  const co = d.client.short;
  const role = d.seat.roleTitle;
  const call = d.call && d.call.longLabel;

  // bench.mix comes from fillBenchFromMatchEngine: "direct" (all cards match
  // the role), "mixed", or "illustrative" (none do: examples from other seats).
  // Never title other-seat profiles as a fit for the requested role.
  const mix = (d.bench && d.bench.mix) || "direct";
  const allOther = mix === "illustrative";

  d.hero = Object.assign({
    headlineHtml: allOther
      ? `The caliber of <em>talent</em> we&rsquo;d bring to ${co}.`
      : `The caliber of <em>${role}</em> we&rsquo;d bring to ${co}.`,
    subHtml: allOther
      ? `Before we talk about your ${role} seat, meet a few people from our bench &mdash; near-native English, vetted, and pre-approved by our team. They show the level we hire at for ${co}.`
      : `Before we talk, meet a few people from our bench who fit this seat &mdash; near-native English, vetted, and pre-approved by our team. They show what &ldquo;great&rdquo; looks like for ${co}.`,
    cta1: { label: "See the examples", href: "#bench" },
    cta2: { label: call ? "About our call" : "Book a call", href: "#next" },
    checklist: [
      allOther ? "Hand-picked examples of the caliber we hire" : "Hand-picked examples of fit for this seat",
      "Near-native English, screened before you meet anyone",
      "A hire at work in 7&ndash;10 days",
    ],
  }, d.hero);
  d.stats = d.stats || LEAN_STATS;
  d.bench = Object.assign({
    title: allOther ? "The caliber we hire, from our bench." : `People who fit your ${role} seat.`,
    intro: allOther
      ? `Pre-approved people from other seats on our bench. They show the English, polish and vetting you can expect &mdash; your ${role} is hunted for your seat after our call. Examples of caliber, not a promise that these specific people are available.`
      : mix === "mixed"
        ? "Hand-picked from our bench and pre-approved by our team. Cards marked &ldquo;other seat&rdquo; come from other roles, to show the caliber we hire. Examples, not a promise that these specific people are available."
        : "Hand-picked from our bench and pre-approved by our team. They are examples of fit &mdash; so you can see the caliber we hire &mdash; not a promise that these specific people are available.",
    note: "Names shortened for privacy. Your finalists are hunted for your seat after the call.",
  }, d.bench);
  d.steps = d.steps || LEAN_STEPS;
  d.stepsTitle = d.stepsTitle || "Four steps from this page to a hire at work.";
  d.why = d.why || { bodyHtml: LEAN_WHY };
  d.finalCta = Object.assign({
    title: `Let&rsquo;s find your ${role}.`,
    body: call
      ? `See you ${call}. We&rsquo;ll walk through these examples and what the right hire looks like for ${co}. Bring your questions.`
      : `Pick a time and we&rsquo;ll walk through these examples and what the right hire looks like for ${co}.`,
    btn: call ? "Confirm our call" : "Book a call",
  }, d.finalCta);
  d.disclaimer = d.disclaimer ||
    `${co} is a trademark of its owner. Remote Latinos is not affiliated with ${co}. Profiles shown are examples of fit from our bench, not a commitment that these specific people are available.`;
  return d;
}

/* -------- Match Engine candidates → bench cards --------
   Make stores the Match Engine response untouched in "matchEngine". build.js
   calls this before validation. It fills bench.vip (and bench.more) only where
   no hand-picked cards exist: a vip list that is missing, empty, or still all
   [[placeholders]]. Hand-picked cards always win.
   Candidate data comes from outside the repo, so everything is plain text,
   escaped here; links must be http(s); names are cut to "First L." for privacy.
   Expected shape (to confirm with the AI Studio change):
     matchEngine.candidates[] = { name, role, country, city?, englishLevel,
       yearsExperience, summary, skills[], videoUrl?, illustrative }
   illustrative: true = pre-approved but from another seat (Match Engine fills
   with these when the role has too few). Older files without it = direct.   */
const VIP_MAX = 5, MORE_MAX = 6;
const isHole = v => typeof v === "string" && /\[\[.*?\]\]/.test(v);
const onlyHoles = cards => !has(cards) || cards.every(c => !c || isHole(c.name));

function shortName(full) {
  const parts = String(full || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  return parts.length === 1 ? parts[0] : `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
}

function candidateToCard(c) {
  const txt = v => (v == null || v === "" ? "" : esc(String(v).trim()));
  const yrs = c.yearsExperience != null && c.yearsExperience !== "" ? Number(c.yearsExperience) : NaN;
  const video = normalizeUrl(c.videoUrl);
  const card = {
    name: esc(shortName(c.name)),
    role: txt(c.role),
    location: [c.city, c.country].filter(Boolean).map(txt).join(", "),
    years: Number.isFinite(yrs) && yrs > 0 ? `${yrs} yr${yrs === 1 ? "" : "s"} experience` : "",
    english: txt(c.englishLevel),
    summary: txt(c.summary),
    skills: (Array.isArray(c.skills) ? c.skills : []).filter(Boolean).slice(0, 6).map(txt),
    badge: "From our bench",
  };
  if (video && c.videoUrl) card.link = { label: "Watch the intro video", href: esc(video.href) };
  return card;
}

function fillBenchFromMatchEngine(d) {
  const cands = d.matchEngine && Array.isArray(d.matchEngine.candidates)
    ? d.matchEngine.candidates.filter(c => c && shortName(c.name)) : [];
  if (!cands.length) return { used: 0 };
  d.bench = d.bench || {};
  let used = 0;
  if (onlyHoles(d.bench.vip)) {
    // "illustrative" (Match Engine) = pre-approved, but from another seat.
    const other = c => c.illustrative === true;
    const ordered = cands.filter(c => !other(c)).concat(cands.filter(other));
    const vip = ordered.slice(0, VIP_MAX);
    d.bench.vip = vip.map(c => {
      const card = candidateToCard(c);
      if (other(c)) card.badge = "Example &middot; other seat";
      return card;
    });
    used = vip.length;
    const nOther = vip.filter(other).length;
    d.bench.mix = nOther === 0 ? "direct" : nOther === used ? "illustrative" : "mixed";
    const rest = ordered.slice(VIP_MAX, VIP_MAX + MORE_MAX);
    if (onlyHoles(d.bench.more))
      d.bench.more = rest.map(c => ({ name: esc(shortName(c.name)), role: c.role ? esc(String(c.role)) : "" }));
  }
  return { used, mix: d.bench.mix };
}

/* -------- validation (build.js calls this before rendering) -------- */
function validate(d) {
  const errors = [], warnings = [];
  if (!d.slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d.slug))
    errors.push(`"slug" must be lowercase letters, digits and dashes (got "${d.slug || ""}")`);
  if (!d.client || !d.client.name) errors.push(`missing "client.name"`);
  if (!d.scheduleUrl) errors.push(`missing "scheduleUrl"`);
  if (!d.finalCta && d.layout !== "lean") errors.push(`missing "finalCta"`);
  if (d.layout === "lean") {
    if (!d.seat || !d.seat.roleTitle) errors.push(`missing "seat.roleTitle" (the role from the booking)`);
    if (d.client && d.client.website && !normalizeUrl(d.client.website))
      errors.push(`"client.website" is not a valid http(s) URL: "${d.client.website}"`);
    const n = d.bench && Array.isArray(d.bench.vip) ? d.bench.vip.length : 0;
    if (n === 0) errors.push(`"bench.vip" needs at least one example card (3-5 recommended)`);
    else if (n < 3 || n > 5) warnings.push(`"bench.vip" has ${n} card(s); 3-5 recommended`);
  }
  if (d.review && d.review.approvedAt && !/^\d{4}-\d{2}-\d{2}$/.test(d.review.approvedAt))
    errors.push(`"review.approvedAt" must be a date like 2026-12-17 (got "${d.review.approvedAt}")`);
  if (d.call && d.call.start && !d.call.dayLabel && isNaN(new Date(d.call.start)))
    errors.push(`"call.start" is not a valid date: "${d.call.start}"`);
  return { errors, warnings };
}

/* -------- bench examples -------- */
function initials(name) {
  return String(name).replace(/<[^>]*>|&[^;]+;/g, "").split(/\s+/).filter(Boolean)
    .slice(0, 2).map(w => w[0].toUpperCase()).join("");
}
function renderBenchCard(c) {
  const facts = [c.location, c.years, c.english].filter(Boolean).map(x => `<span>${x}</span>`).join("");
  return L(
    `      <article class="cand vip">`,
    `        <span class="badge">${c.badge || "Pre-approved"}</span>`,
    `        <div class="cand-top">`,
    `          <div class="cand-av" aria-hidden="true">${initials(c.name)}</div>`,
    `          <div><h3>${c.name}</h3>${c.role ? `<div class="cand-role">${c.role}</div>` : ""}</div>`,
    `        </div>`,
    facts && `        <div class="cand-facts">${facts}</div>`,
    c.summary && `        <p class="cand-sum">${c.summary}</p>`,
    has(c.skills) && `        <div class="chips">${chips(c.skills)}</div>`,
    c.link && c.link.href && `        <a class="link" href="${c.link.href}">${c.link.label || "Watch the intro video"} <span>&rarr;</span></a>`,
    `      </article>`);
}
function renderBenchMore(more) {
  return list(more, m => `          <div class="more-item"><b>${m.name}</b>${m.role ? ` <span>&middot; ${m.role}</span>` : ""}${m.note ? `<br><span>${m.note}</span>` : ""}</div>`);
}

/* -------- sections (each returns "" when its data is absent) -------- */
const eyebrow = (n, label) => `    <span class="eyebrow"><span class="num">${n}</span> ${label}</span>`;
const preparedFor = (d, sep) =>
  d.contact && d.contact.name ? `${d.contact.name}${sep}${d.client.name}` : d.client.name;

// Real Remote Latinos logo, embedded so each page is a single self-contained file.
const RL_LOGO = (() => {
  try {
    const b = require("fs").readFileSync(require("path").join(__dirname, "assets", "rl-logo.webp"));
    return "data:image/webp;base64," + b.toString("base64");
  } catch (e) { return ""; }
})();

function rlMark() {
  return RL_LOGO
    ? `<img class="rl-logo" src="${RL_LOGO}" alt="Remote Latinos">`
    : `<span class="mono-r">R</span><span class="wordmark">Remote Latinos<small>Talent Hunt</small></span>`;
}

function clientMark(d) {
  const logo = d.client.logo;
  if (logo && /^https:\/\/[^\s"'<>]+$/i.test(logo)) {
    return `<img class="client-logo" src="${logo}" alt="${d.client.name}">`;
  }
  return `<b>${d.client.short}</b>${d.client.suffix ? " " + d.client.suffix : ""}`;
}

function sectionHeader(d) {
  const pill = d.call && d.call.dayLabel
    ? `\n    <a class="call-pill" href="#next"><span class="dot"></span> ${d.call.dayLabel} &middot; ${d.call.time}</a>`
    : "";
  return `<header class="topbar">
  <div class="wrap">
    <div class="cobrand">
      <span class="mark">${rlMark()}</span>
      <span class="cross">&times;</span>
      <span class="client-mark">${clientMark(d)}</span>
    </div>${pill}
  </div>
</header>`;
}

function sectionHero(d) {
  const h = d.hero || {};
  const r = d.roi;
  const ctas = [
    h.cta1 && `          <a class="btn btn-primary" href="${h.cta1.href}">${h.cta1.label} <span class="btn-arrow">&rarr;</span></a>`,
    h.cta2 && `          <a class="btn btn-ghost" href="${h.cta2.href}">${h.cta2.label}</a>`,
  ].filter(Boolean);
  const aside = r && L(
    `      <aside class="leak">`,
    `        <div class="leak-head">`,
    r.badge && `          <span class="leak-badge">${r.badge}</span>`,
    r.title && `          <h3 class="display">${r.title}</h3>`,
    `        </div>`,
    `        <div class="leak-rows">`,
    list(r.rows, x => `          <div class="leak-row"><span class="lbl">${x.lbl}</span><span class="val">${x.val}</span></div>`),
    r.highlight && `          <div class="leak-row hl"><span class="lbl">${r.highlight.lbl}</span><span class="val">${r.highlight.val}</span></div>`,
    `        </div>`,
    r.foot && `        <p class="leak-foot">${r.foot}</p>`,
    `      </aside>`);
  return L(
`<section class="hero on-dark">
  <div class="wrap">
    <p class="prep">Prepared for ${preparedFor(d, " &middot; ")}</p>
    <div class="hero-grid${r ? "" : " solo"}">
      <div>`,
    h.headlineHtml && `        <h1 class="display h-lead">${h.headlineHtml}</h1>`,
    h.subHtml && `        <p class="sub">${h.subHtml}</p>`,
    d.call && d.call.longLabel && `        <p class="callline">Our follow-up call: <b>${d.call.longLabel}</b></p>`,
    ctas.length && L(`        <div class="cta-row">`, ...ctas, `        </div>`),
    has(h.checklist) && L(`        <ul class="checklist">`,
      list(h.checklist, c => `          <li><span class="ck">&check;</span> ${c}</li>`),
      `        </ul>`),
    h.priceLineHtml && `        <p class="priceline">${h.priceLineHtml}</p>`,
    `      </div>`,
    aside,
`    </div>
  </div>
</section>`);
}

function sectionStats(d) {
  if (!has(d.stats)) return "";
  return `<section class="stats">
  <div class="wrap">
    <div class="stats-grid">
${renderStats(d.stats)}
    </div>
  </div>
</section>`;
}

function sectionBench(d, num) {
  const b = d.bench;
  if (!b || !has(b.vip)) return "";
  return L(
`<section id="bench">
  <div class="wrap">`,
    eyebrow(num(), "Examples of fit"),
    b.title && `    <h2 class="display h-sec">${b.title}</h2>`,
    b.intro && `    <p class="intro-line">${b.intro}</p>`,
    `    <div class="cand-grid">`,
    list(b.vip, renderBenchCard),
    `    </div>`,
    has(b.more) && L(`    <div class="more">`,
      `      <span class="k">${b.moreTitle || "More from the bench"}</span>`,
      `      <div class="more-grid">`, renderBenchMore(b.more), `      </div>`,
      `    </div>`),
    b.note && `    <p class="foot-note">${b.note}</p>`,
`  </div>
</section>`);
}

function sectionDiagnosis(d, num) {
  const x = d.diagnosis;
  if (!x || !has(x.pains)) return "";
  return L(
`<section>
  <div class="wrap">`,
    eyebrow(num(), "What you told us"),
    x.title && `    <h2 class="display h-sec">${x.title}</h2>`,
    x.intro && `    <p class="intro-line">${x.intro}</p>`,
`    <div class="pain-grid">
${renderPains(x.pains)}
    </div>`,
    x.goal && `    <div class="goal">
      <span class="eyebrow">Your goal</span>
      <p class="display">${x.goal}</p>
    </div>`,
`  </div>
</section>`);
}

function sectionMatrix(d, num) {
  const x = d.matrix;
  if (!x || !has(x.rows)) return "";
  return L(
`<section style="background:var(--paper-2)">
  <div class="wrap">`,
    eyebrow(num(), "Problem to promise"),
    `    <h2 class="display h-sec">Every problem you named, matched to what we do about it.</h2>`,
    x.intro && `    <p class="intro-line">${x.intro}</p>`,
`    <div class="matrix">
${renderMatrix(x.rows)}
    </div>
  </div>
</section>`);
}

function sectionSeat(d, num) {
  const s = d.seat;
  if (!s || !s.title) return ""; // lean pages carry only seat.roleTitle: no seat section
  const day = has(s.day) && L(
    `      <div>`,
    `        <span class="eyebrow" style="color:var(--royal)">A sample day (Eastern)</span>`,
    `        <ul class="day">`, renderDay(s.day), `        </ul>`,
    s.dayNote && `        <p class="foot-note">${s.dayNote}</p>`,
    `      </div>`);
  return L(
`<section>
  <div class="wrap">`,
    eyebrow(num(), "The seat"),
    `    <h2 class="display h-sec">${s.title}</h2>`,
    s.intro && `    <p class="intro-line">${s.intro}</p>`,
    `    <div class="seat${day ? "" : " solo"}">`,
    `      <div class="seat-card">`,
    `        <div class="sc-head">`,
    `          <h3 class="display">${s.roleTitle}</h3>`,
    s.meta && `          <div class="meta">${s.meta}</div>`,
    `        </div>`,
    s.owns && `        <div class="sc-block"><div class="k">Owns</div><p>${s.owns}</p></div>`,
    has(s.worksIn) && `        <div class="sc-block"><div class="k">Works in</div><div class="chips">${chips(s.worksIn)}</div></div>`,
    has(s.sells) && `        <div class="sc-block"><div class="k">${s.sellsLabel || "Sells what you print"}</div><div class="chips">${chips(s.sells)}</div></div>`,
    has(s.hireFor) && `        <div class="sc-block"><div class="k">We hire for</div><div class="chips">${chips(s.hireFor)}</div></div>`,
    `      </div>`,
    day,
`    </div>
  </div>
</section>`);
}

function sectionStories(d, num) {
  const x = d.stories;
  if (!x || !has(x.items)) return "";
  return L(
`<section class="stories" id="stories">
  <div class="wrap">`,
    eyebrow(num(), "Owners like you"),
    `    <h2 class="display h-sec">They had your problems. Here's what happened.</h2>`,
    x.intro && `    <p class="intro-line">${x.intro}</p>`,
    `    <div class="story-grid">`,
    renderStories(x.items),
    x.coach && `      <div class="coach">
        <span class="k">Who coaches your specialist</span>
        <p>${x.coach}</p>
      </div>`,
`    </div>
  </div>
</section>`);
}

function sectionOptions(d, num) {
  const o = d.options;
  if (!o || !has(o.plans)) return "";
  const a = o.addon;
  return L(
`<section id="options">
  <div class="wrap">`,
    eyebrow(num(), "Your two options"),
    `    <h2 class="display h-sec">Pick how much you want off your plate.</h2>`,
    o.intro && `    <p class="intro-line">${o.intro}</p>`,
`    <div class="plans">
${list(o.plans, renderPlan)}
    </div>`,
    a && `    <div class="addon">
      <div class="addon-top">
        <h3 class="display">${a.title}</h3>
        <span class="addon-price"><span class="was">${a.was}</span><span class="now">${a.now}</span> <span class="per">${a.per}</span></span>
      </div>
      <p>${a.sum}</p>
      <div class="agents">
${renderAgents(a.agents)}
      </div>
      <p class="pnote">${a.note}</p>
    </div>`,
`  </div>
</section>`);
}

function sectionCost(d, num) {
  if (!d.cost || !has(d.cost.rows)) return "";
  const cost = renderCost(d.cost);
  return L(
`<section style="background:var(--paper-2)">
  <div class="wrap">`,
    eyebrow(num(), "Year one, side by side"),
    `    <h2 class="display h-sec">${d.cost.title}</h2>`,
`    <div class="tablewrap">
      <table class="cost">
        <thead><tr>${cost.head}</tr></thead>
        <tbody>
${cost.body}
        </tbody>
      </table>
    </div>`,
    d.cost.foot && `    <p class="tfoot-note">${d.cost.foot}</p>`,
`  </div>
</section>`);
}

function sectionSteps(d, num) {
  if (!has(d.steps)) return "";
  return L(
`<section>
  <div class="wrap">`,
    eyebrow(num(), "How we start"),
    `    <h2 class="display h-sec">${d.stepsTitle || "Four steps from this page to a specialist on your phones."}</h2>`,
`    <div class="steps">
${renderSteps(d.steps)}
    </div>
  </div>
</section>`);
}

function sectionWhy(d, num) {
  const w = d.why;
  if (!w || (!has(w.bodyHtml) && !has(w.faq))) return "";
  return L(
`<section class="why">
  <div class="wrap">`,
    eyebrow(num(), "Why Remote Latinos"),
    `    <h2 class="display h-sec">We've done this before.</h2>`,
    `    <div class="why-grid${has(w.faq) ? "" : " solo"}">`,
    has(w.bodyHtml) && L(`      <div class="why-body">`, list(w.bodyHtml, p => `        <p>${p}</p>`), `      </div>`),
    has(w.faq) && L(`      <div class="faq">`, renderFaq(w.faq), `      </div>`),
`    </div>
  </div>
</section>`);
}

function sectionFinal(d) {
  const f = d.finalCta;
  if (!f) return "";
  return L(
`<section class="final on-dark" id="next">
  <div class="wrap narrow">`,
    f.title && `    <h2 class="display">${f.title}</h2>`,
    f.body && `    <p>${f.body}</p>`,
`    <div class="cta-row">
      <a class="btn btn-primary" href="${d.scheduleUrl}">${f.btn} <span class="btn-arrow">&rarr;</span></a>
    </div>`,
    d.call && d.call.longLabel && `    <p class="sched">Need a different time? <a href="${d.scheduleUrl}">Pick one here.</a></p>`,
    d.email && `    <p class="email">Questions before then: <a href="mailto:${d.email}">${d.email}</a></p>`,
`  </div>
</section>`);
}

function sectionFooter(d) {
  const site = normalizeUrl(d.client.website);
  const meta = [
    `Prepared for ${preparedFor(d, ", ")}`,
    [d.client.address, d.preparedDate].filter(Boolean).join(" &middot; "),
    site && `<a href="${esc(site.href)}">${esc(site.hostname.replace(/^www\./, ""))}</a>`,
    d.email && `<a href="mailto:${d.email}">${d.email}</a>`,
  ].filter(Boolean).join("<br>\n        ");
  return L(
`<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-cobrand"><span class="mono-r">R</span> Remote Latinos <span class="cross" style="color:var(--ink-2-on-dark)">&times;</span> ${d.client.short}</div>
      <div class="foot-meta">
        ${meta}
      </div>
    </div>`,
    d.disclaimer && `    <p class="disclaimer">${d.disclaimer}</p>`,
`  </div>
</footer>`);
}

/* -------- main render -------- */
// Two layouts share one template:
//   full (default) — the call-notes page; every section renders if its data is present.
//   lean ("layout": "lean") — booking basics + bench examples; see applyLean().
// Sections without data are left out and the numbered eyebrows renumber.
// opts.draft: unapproved preview: adds a DRAFT banner (build.js --preview only).
// Every page is noindex: each one names a real prospect and is meant only for
// people who have the link, never for search results.
function render(input, opts = {}) {
  let d = Object.assign({}, input, { call: deriveCall(input.call) });
  if (d.layout === "lean") d = applyLean(d);
  if (!d.client.short) d.client = Object.assign({}, d.client, { short: d.client.name });

  let k = 0;
  const num = () => String(++k).padStart(2, "0");
  const body = [
    sectionHeader(d),
    sectionHero(d),
    sectionStats(d),
    sectionBench(d, num),
    sectionDiagnosis(d, num),
    sectionMatrix(d, num),
    sectionSeat(d, num),
    sectionStories(d, num),
    sectionOptions(d, num),
    sectionCost(d, num),
    sectionSteps(d, num),
    sectionWhy(d, num),
    sectionFinal(d),
    sectionFooter(d),
  ].filter(Boolean).join("\n\n");

  const forWhom = d.contact && d.contact.name ? `${d.contact.name} at ${d.client.name}` : d.client.name;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<title>${opts.draft ? "[DRAFT] " : ""}${d.client.short} × Remote Latinos</title>
<meta name="description" content="A co-branded offer page prepared for ${forWhom} by Remote Latinos, ahead of a scheduled call." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>${CSS}</style>
</head>
<body>
${opts.draft ? '\n<div style="position:sticky;top:0;z-index:100;background:#DB0154;color:#fff;text-align:center;font:600 13px/1.4 Inter,sans-serif;letter-spacing:.06em;padding:9px 16px">DRAFT &mdash; NOT APPROVED. Internal preview only. Do not send.</div>\n' : ""}
${body}

</body>
</html>
`;
}

module.exports = { render, validate, fillBenchFromMatchEngine };
