/* ==========================================================================
   greenmath — Copilot navigation prototype
   Purely a navigation / interaction prototype. No real persistence.
   ========================================================================== */

/* ------------------------------------------------------------------ icons */
const I = {
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
  vad:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2 4 7v10l8 5 8-5V7z"/><path d="M12 2v20"/></svg>',
  data:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>',
  tmpl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  proj:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="9" rx="1.5"/></svg>',
  settings:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-2.7-1.1l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 4.6 15H4.5a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.1-2.7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H11a1.6 1.6 0 0 0 1-1.5V4a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V11a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4z"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5 4 4M20 20l-1-1M19 5l1-1M4 20l1-1"/></svg>',
  building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-4h6v4"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  chevd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/></svg>',
  filter:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 5h18l-7 8v5l-4 2v-7z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7"/><circle cx="12" cy="12" r="3"/></svg>',
  edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
  wrench:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 18v3h3l6.5-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.3-2.3z"/></svg>',
  link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/></svg>',
  bot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="13" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="13" r="1.2" fill="currentColor" stroke="none"/></svg>',
  spark:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6z"/><path d="M18 14l.9 2.6L21.5 18l-2.6.8L18 21l-.9-2.2L14.5 18l2.6-.8z" opacity=".7"/></svg>',
  send:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m20 6-11 11-5-5"/></svg>',
  arrowr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  gov:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/><path d="M11 8v6M8 11h6"/></svg>',
  screen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
  minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>',
  layers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m12 2 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></svg>',
  people:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.4c2.6.3 4.5 2.1 4.5 4.6"/></svg>',
  flow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><path d="M9 6h6a3 3 0 0 1 3 3v6"/></svg>',
};

/* ------------------------------------------------------------------ data model
   Each record carries an `origin`: 'manual' | 'copilot'.
   SEED data is what a few example records would look like (kept for reference /
   demo reset). By default the live store starts EMPTY — records only appear
   once created (via the Copilot side panel or the autonomous build).          */
const SEED = {
  vads:[
    {name:'Embodied Carbon Reduction by lower material input', cat:'Environmental Impact', dim:'Avoided Carbon Tax / Credit Revenue ($)', unit:'US Dollar ($)', origin:'manual'},
    {name:'Increased Factory Uptime', cat:'Operational Efficiency', dim:'Annual Production Increase', unit:'US Dollar ($)', origin:'manual'},
    {name:'Reduced Maintenance Costs due to Predictive Analytics', cat:'Operational Efficiency', dim:'Annual Maintenance Savings ($)', unit:'US Dollar ($)', origin:'copilot'},
  ],
  datapoints:[
    {name:'DP to test number constant', type:'Numeric Constant', kind:'NUMBER', origin:'manual'},
    {name:'Annual Energy Consumption (kWh)', type:'GM Platform Table', kind:'TABLE', origin:'copilot'},
  ],
  templates:[
    {name:'HVAC for Data Centres', desc:'HVAC systems for data centres are specialized environmental control infrastructures designed to manage the extreme heat loads generated by dense server racks.', tags:['Datacentre','Commercial','HVAC'], more:1, origin:'manual'},
    {name:'HVAC system for clean rooms', desc:'Cleanroom HVAC systems are specialized environmental control solutions designed primarily to manage airborne particulates and pressure.', tags:['Commercial','Labs','AHC'], more:0, origin:'copilot'},
  ],
  projects:[
    {name:'Acies Telecom — HVAC Retrofit', desc:'Data-centre cooling value case', created:'August 12, 2026', expire:'—', pub:false, status:'Not Published', origin:'manual'},
  ],
};

/* live store — EMPTY by default. Toggle window.PREFILL=true before load to seed. */
const DATA = { vads:[], datapoints:[], templates:[], projects:[] };
if (window.PREFILL) { for(const k in SEED) DATA[k]=SEED[k].map(x=>({...x})); }


/* ==========================================================================
   PERSONAS — one Co-Pilot, responds differently by who is signed in.
   Sales starts a request; Products & Solutions get notified and approve.
   ========================================================================== */
const PERSONAS = {
  sales:{ name:'Admin Sales · Sales', short:'Sales', tone:'sales' },
  products:{ name:'Admin Prod · Products', short:'Products', tone:'products' },
  solutions:{ name:'Admin Sol · Solutions', short:'Solutions', tone:'solutions' },
};

/* ------------------------------------------------------------------ process pipeline
   Reimagined as a clean series of stages (Zapier-style), NOT team language.
   Each stage: label, the artifact it yields, whether it needs a human approval,
   and a short neutral status line. Team names are intentionally absent. */
const STAGES = [
  {key:'intent',   label:'Intent',            micro:'Understanding the request',           yields:null,   approve:false},
  {key:'kpis',     label:'KPIs',              micro:'Discovering relevant KPIs',           yields:null,   approve:'kpis'},
  {key:'value',    label:'Value Modelling',   micro:'Modelling Value Accrual Drivers',     yields:'vad',  approve:'vads'},
  {key:'template', label:'Template',          micro:'Assembling the template',             yields:'tmpl', approve:false},
  {key:'builder',  label:'Experience Builder',micro:'Building the end-use app',            yields:'proj', approve:'website'},
  {key:'app',      label:'End-Use App',       micro:'Delivered to Sales',                  yields:null,   approve:false},
];

/* what each approval card shows — neutral, action-first wording */
const APPROVALS = {
  kpis:{
    title:'KPIs ready for review',
    line:'View the KPIs discovered for this request and approve to continue.',
    items:['Fuel cost per shipment','Fleet utilisation rate','CO₂e per tonne-km','Idle-time reduction'],
    kind:'KPI', cta:'Approve KPIs'
  },
  vads:{
    title:'Value Accrual Drivers ready',
    line:'View the VADs modelled from the approved KPIs and approve to continue.',
    items:['Reduced Fuel Spend from Route Optimisation','Avoided Carbon Tax / Credit Revenue','Lower Idle-Time Cost'],
    kind:'VAD', cta:'Approve VADs'
  },
  website:{
    title:'End-use app ready for review',
    line:'Review the built app (Home · Input · Results) and approve to deliver.',
    items:['Home screen','Input screen','Results screen'],
    kind:'Screen', cta:'Approve & deliver'
  },
};

/* ------------------------------------------------------------------ manual side-panel scripts
   Used ONLY when a persona opens Co-Pilot on a library page to create ONE
   thing by hand-guided chat (VAD / data point / template / project).       */
const CP_SCRIPT = {
  vad:{ title:'Create a Value Accrual Driver',
    intro:"I'll help you define a Value Accrual Driver — how an effort converts into quantified value.",
    steps:[
      {q:'What category of value does this driver capture?', chips:['Operational Efficiency','Environmental Impact','Circular Economy Yield','Resource Consumption']},
      {q:'Which value dimension should we measure?', chips:['Annual Cost Savings ($)','Avoided Carbon Tax ($)','Annual Production Increase']},
      {q:'Which data points feed the formula?', chips:['HVAC Runtime Hours','Grid Emission Factor','Annual Energy Consumption','+ Add new']},
    ],
    done:'Here is the drafted VAD. Approve to add it to the VAD Library.',
    summary:['Category — Operational Efficiency','Value dimension — Annual Cost Savings ($)','Unit — US Dollar ($)','Data points — HVAC Runtime Hours, Grid Emission Factor'], cta:'Create VAD' },
  data:{ title:'Create a Data Point',
    intro:"Let's set up a data point — the raw input VAD formulas are built from.",
    steps:[
      {q:'What type of data point is this?', chips:['Numeric Constant','GM Platform Table','End-customer Input','Formula']},
      {q:'Where does the value come from?', chips:['Manual entry','GM Platform Table','Benchmark','Sensor feed']},
      {q:'Suggested variable identifier?', chips:['hvac_runtime_hours','grid_emission_factor','annual_energy_kwh']},
    ],
    done:'Here is the drafted data point. Approve to save it.',
    summary:['Name — HVAC Runtime Hours','Type — Numeric Constant','Variable — hvac_runtime_hours','Source — Manual entry'], cta:'Save Data Point' },
  tmpl:{ title:'Create a Template',
    intro:"A template groups approved VADs for a repeatable use case.",
    steps:[
      {q:'What environment is this template for?', chips:['Data Centre','Clean Room','Auditorium','Office Space']},
      {q:'Which tags describe it?', chips:['Commercial','HVAC','AHC','Datacentre']},
      {q:'Which VADs should it include?', chips:['Reduced Electricity Consumption','Increased Factory Uptime','Embodied Carbon Reduction','+ Browse library']},
    ],
    done:'Here is the template draft. Approve to publish it to the Template Library.',
    summary:['Name — HVAC for Server Rooms','Tags — Datacentre, Commercial, HVAC','VADs — 3 selected','Use case — High-density cooling'], cta:'Create Template' },
  proj:{ title:'Create a Project',
    intro:"A project pairs a template with a customer use case to produce a value story.",
    steps:[
      {q:'Which customer is this for?', chips:['Acies Telecom','New customer…','Internal demo']},
      {q:'Which template should we start from?', chips:['HVAC for Data Centres','HVAC for clean rooms','HVAC for office spaces']},
      {q:'What is the primary use case?', chips:['Cost reduction story','Carbon compliance','Board presentation']},
    ],
    done:'Here is the project draft. Approve to create it.',
    summary:['Customer — Acies Telecom','Template — HVAC for Data Centres','Use case — Cost reduction story','Expiry — 30 days'], cta:'Create Project' },
};

/* ------------------------------------------------------------------ state */
const state = {
  page:'home',
  persona:'sales',
  cpScreen:false,          // is the full Copilot screen open
  cpMode:null,             // null | 'request' (sales flow) | 'vad'/'data'/'tmpl'/'proj' (manual create)
  activeRequest:null,      // { id, name, product, brand, useCase, stageIdx, pending:{persona,type} }
};

/* helpers */
const $ = (s,r=document)=>r.querySelector(s);
const el = (html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstChild;};

/* origin tag — same violet family for both; label + tooltip differ */
function originTag(origin){
  const spark = `<span style="width:12px;height:12px;display:inline-flex">${I.spark}</span>`;
  return origin==='copilot'
    ? `<span class="origin copilot" data-tip="Created using Copilot">${spark}AI</span>`
    : `<span class="origin manual" data-tip="Created manually">${spark}Manual</span>`;
}

/* fresh-flash tracking */
window.__fresh = new Set();
function isFresh(name){ return window.__fresh.has(name); }
function addRecord(scope, rec){
  rec.origin = rec.origin || 'copilot';
  const key = {vad:'vads',data:'datapoints',tmpl:'templates',proj:'projects'}[scope];
  DATA[key].unshift(rec);
  window.__fresh.add(rec.name);
  if(state.page===scope) renderPage();
  paintRailCounts();
}

/* manual-create record factory (side panel) */
function buildRecordFor(scope){
  if(scope==='vad') return {name:'Reduced Electricity Consumption from HVAC Operation', cat:'Operational Efficiency', dim:'Annual Cost Savings ($)', unit:'US Dollar ($)', origin:'copilot'};
  if(scope==='data') return {name:'HVAC Runtime Hours', type:'Numeric Constant', kind:'NUMBER', origin:'copilot'};
  if(scope==='tmpl') return {name:'HVAC for Server Rooms', desc:'Copilot-generated template for high-density cooling environments, grouping HVAC efficiency and carbon-avoidance VADs.', tags:['Datacentre','Commercial','HVAC'], more:0, origin:'copilot'};
  if(scope==='proj') return {name:'Acies Telecom — Cost Story', desc:'Cost reduction value case', created:'August 16, 2026', expire:'30', pub:false, status:'Not Published', origin:'copilot'};
}

/* nav config */
const NAV = [
  {id:'home', icon:I.home, label:'Home'},
  {id:'vad',  icon:I.vad,  label:'Value Accrual Drivers'},
  {id:'data', icon:I.data, label:'Data Points'},
  {id:'tmpl', icon:I.tmpl, label:'Templates'},
  {id:'proj', icon:I.proj, label:'Projects'},
];
const COUNT_KEY = {vad:'vads',data:'datapoints',tmpl:'templates',proj:'projects'};

/* ==========================================================================
   SHELL — top bar (with persona switcher), rail, main, docked Co-Pilot
   ========================================================================== */
function renderShell(){
  const app = $('#app');
  const per = PERSONAS[state.persona];
  app.innerHTML = `
    <div class="appbar">
      <div class="brand"><span class="mark">gm</span><span class="green">green</span><span class="math">math</span></div>
      <div class="appbar-right">
        <button class="iconbtn">${I.sun}</button>
        <div class="appbar-chip">${I.building}<span>Acies Telecom</span>${I.chevd}</div>
        <div class="persona-switch" id="personaSwitch" title="Switch persona (demo)">
          ${I.people}<span>${per.short}</span>${I.chevd}
        </div>
        <div class="appbar-chip">${I.user}<span>${per.name}</span></div>
      </div>
    </div>
    <div class="shell">
      <nav class="rail" id="rail"></nav>
      <div class="main" id="main"><div class="page" id="page"></div></div>
    </div>`;

  // rail
  const rail = $('#rail');
  NAV.forEach(n=>{
    const b = el(`<button class="${state.page===n.id?'on':''}" title="${n.label}">${n.icon}</button>`);
    b.onclick = ()=>go(n.id);
    rail.appendChild(b);
  });
  rail.appendChild(el('<div class="sp"></div>'));
  rail.appendChild(el(`<button title="Settings">${I.settings}</button>`));

  // persona switcher menu
  $('#personaSwitch').onclick = togglePersonaMenu;

  renderPage();
  mountLauncher();        // single Co-Pilot launcher; opens the full Copilot screen
}

function go(id){ state.page=id; renderShell(); }

function paintRailCounts(){
  // nav rail no longer shows item-count badges (kept as a no-op so
  // existing addRecord() calls elsewhere don't need to change).
}

/* persona switch dropdown */
function togglePersonaMenu(e){
  e.stopPropagation();
  closePersonaMenu();
  const anchor = e.currentTarget;
  const menu = el(`<div class="persona-menu" id="personaMenu"></div>`);
  Object.entries(PERSONAS).forEach(([k,p])=>{
    const it = el(`<button class="pm-item ${k===state.persona?'on':''}">${I.people}<div><b>${p.short}</b><small>${p.name}</small></div>${k===state.persona?I.check:''}</button>`);
    it.onclick = ()=>{ switchPersona(k); closePersonaMenu(); };
    menu.appendChild(it);
  });
  document.body.appendChild(menu);
  const r = anchor.getBoundingClientRect();
  menu.style.top = (r.bottom+8)+'px';
  menu.style.right = (window.innerWidth - r.right)+'px';
  setTimeout(()=>document.addEventListener('click', closePersonaMenu, {once:true}),0);
}
function closePersonaMenu(){ const m=$('#personaMenu'); if(m) m.remove(); }

/* switch the signed-in persona everywhere — including inside an already-open
   Copilot screen, so people are never stuck with no way to reach the next
   approver. */
function switchPersona(k){
  state.persona = k;
  renderShell();
  if(state.cpScreen){
    const label = $('#cpsPersonaLabel'); if(label) label.textContent = PERSONAS[k].short;
    state.cpMode = null;         // leaving a manual-create flow when switching who's signed in
    drawScreen(false);
  }
}

/* copilot header button used on the 4 library pages (manual create) */
function cpButton(scope){
  const b = el(`<button class="btn btn-cp"><span style="width:18px;height:18px;display:inline-flex">${I.spark}</span> Copilot</button>`);
  b.onclick = ()=>openCopilot(scope);
  return b;
}

/* ==========================================================================
   PAGES
   ========================================================================== */
function renderPage(){
  const p = $('#page');
  p.innerHTML='';
  ({home:pgHome, vad:pgVad, data:pgData, tmpl:pgTmpl, proj:pgProj}[state.page])(p);
  if(window.__fresh.size) setTimeout(()=>window.__fresh.clear(), 1800);
}

/* ---------- HOME ---------- */
function pgHome(p){
  const feats = [
    {icon:I.chart, h:'Real-Time Value Articulation', d:'Leverage operational data to compute and showcase value to stakeholders.'},
    {icon:I.gov, h:'Clear Governance & Oversight', d:'Standardized value logic across the organization with centralized templates and secure access.'},
    {icon:I.screen, h:'Customizable Value Estimation Apps', d:'Rapidly build, preview & publish client-specific interactive apps using reusable templates.'},
    {icon:I.chart, h:'Frontline Enablement', d:'Provides sales and customer teams with ready-to-share impact insights.'},
  ];
  p.appendChild(el(`
    <div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:24px">
        <span style="width:34px;height:34px;border-radius:50%;background:var(--gm-green-8);display:flex;align-items:center;justify-content:center">${I.building.replace(/currentColor/g,'#fff')}</span>
        <b style="font-size:18px">Acies Telecom</b>
      </div>
      <div class="hero-welcome">Welcome to <span class="g">greenmath</span> eVal</div>
      <div class="ask-row">
        <div class="ask-bot">${I.bot}</div>
        <div class="searchbar" style="max-width:none;flex:1"><input class="input" placeholder="Ask greenmath…">${I.search}</div>
      </div>
    </div>`));
  const hero = el(`<div class="hero"></div>`);
  hero.appendChild(el(`
    <div>
      <h1>Translate <span class="g">Sustainability Efforts</span> into Business Value</h1>
      <p class="lede">A unified engine to capture your IP, quantify intangible benefits, and articulate credible, bottom-line metrics to consumers and stakeholders.</p>
      ${state.persona==='sales'?`<button class="btn btn-cp lg" id="homeStart" style="margin-top:8px"><span style="width:18px;height:18px;display:inline-flex">${I.spark}</span> Start a value project</button>`:''}
    </div>`));
  const right = el('<div></div>');
  feats.forEach(f=>right.appendChild(el(`
    <div class="feature-card"><div class="fi">${f.icon.replace(/currentColor/g,'#fff')}</div>
      <div><h5>${f.h}</h5><p>${f.d}</p></div></div>`)));
  hero.appendChild(right);
  p.appendChild(hero);
  const hs = $('#homeStart'); if(hs) hs.onclick = ()=>openCopilot('request');
}

/* ---------- VAD ---------- */
function pgVad(p){
  const head = el(`<div class="page-head"><div><h1 class="page-title">Value Accrual Drivers Library</h1></div><div class="head-actions"></div></div>`);
  head.querySelector('.head-actions').appendChild(cpButton('vad'));
  head.querySelector('.head-actions').appendChild(el(`<button class="btn btn-primary">${I.plus} Add Value Accrual Driver</button>`));
  p.appendChild(head);
  if(!DATA.vads.length){ p.appendChild(emptyState('vad', I.vad)); return; }
  p.appendChild(el(`<div class="toolbar"><div class="searchbar"><input class="input" placeholder="Search by Name …">${I.search}</div><button class="filterbtn">${I.filter}</button></div>`));
  const rows = DATA.vads.map(v=>`<tr class="${isFresh(v.name)?'fresh':''}">
      <td><span class="name-wrap">${originTag(v.origin)}<span class="nm">${v.name}</span></span></td>
      <td>${v.cat}</td><td>${v.dim}</td><td>${v.unit}</td>
      <td><button class="iconbtn">${I.eye}</button><button class="iconbtn">${I.edit}</button><button class="iconbtn">${I.trash}</button></td>
    </tr>`).join('');
  p.appendChild(el(`<table class="dt"><thead><tr><th>Name <span class="sortarrow">↕</span></th><th>Category <span class="sortarrow">↕</span></th><th>Dimension <span class="sortarrow">↕</span></th><th>Unit <span class="sortarrow">↕</span></th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table>`));
}

/* ---------- DATA POINTS ---------- */
function pgData(p){
  const head = el(`<div class="page-head"><div><h1 class="page-title">Data Points</h1></div><div class="head-actions"></div></div>`);
  head.querySelector('.head-actions').appendChild(cpButton('data'));
  head.querySelector('.head-actions').appendChild(el(`<button class="btn btn-primary">${I.plus} Add Data Point</button>`));
  p.appendChild(head);
  if(!DATA.datapoints.length){ p.appendChild(emptyState('data', I.data)); return; }
  p.appendChild(el(`<div class="toolbar"><div class="searchbar"><input class="input" placeholder="Search by name">${I.search}</div><button class="filterbtn">${I.filter}</button></div>`));
  const list = el('<div style="display:flex;flex-direction:column;gap:14px"></div>');
  DATA.datapoints.forEach(d=>list.appendChild(el(`
    <div class="dp-card ${isFresh(d.name)?'fresh':''}">
      <div class="dp-main"><div class="dp-name name-wrap">${originTag(d.origin)} ${d.name}</div>
        <div class="dp-type">${d.type==='Numeric Constant'?'123':'▦'} ${d.type}</div></div>
      <span class="type-badge">${d.kind}</span>
      <button class="iconbtn">${I.edit}</button><button class="iconbtn">${I.trash}</button></div>`)));
  p.appendChild(list);
}

/* ---------- TEMPLATES ---------- */
function pgTmpl(p){
  const head = el(`<div class="page-head"><div><h1 class="page-title">Template Library</h1></div><div class="head-actions"></div></div>`);
  head.querySelector('.head-actions').appendChild(cpButton('tmpl'));
  head.querySelector('.head-actions').appendChild(el(`<button class="btn btn-primary">${I.plus} Add Template</button>`));
  p.appendChild(head);
  if(!DATA.templates.length){ p.appendChild(emptyState('tmpl', I.tmpl)); return; }
  p.appendChild(el(`<div class="toolbar"><div class="searchbar" style="max-width:520px"><input class="input" placeholder="Search by Template and Tags">${I.search}</div></div>`));
  const grid = el('<div class="grid3"></div>');
  DATA.templates.forEach(t=>{
    const tags = t.tags.map(x=>`<span class="tag-pill">${x}</span>`).join('') + (t.more?`<span class="st-muted" style="font-size:12px">+${t.more} more</span>`:'');
    grid.appendChild(el(`<div class="libcard ${isFresh(t.name)?'fresh':''}">
      <h4><span class="name-wrap">${originTag(t.origin)} ${t.name}</span></h4>
      <p>${t.desc}</p>
      <div class="tags"><span class="st-muted" style="font-weight:700;margin-right:4px">Tags:</span>${tags}</div></div>`));
  });
  p.appendChild(grid);
}

/* ---------- PROJECTS ---------- */
function pgProj(p){
  const head = el(`<div class="page-head"><div><h1 class="page-title">Project Library</h1><p class="page-sub">Select a design to start creating a project</p></div><div class="head-actions"></div></div>`);
  head.querySelector('.head-actions').appendChild(cpButton('proj'));
  head.querySelector('.head-actions').appendChild(el(`<div class="searchbar"><input class="input" placeholder="Search by Project Name …">${I.search}</div>`));
  p.appendChild(head);
  const newCard = el(`<div style="width:300px;height:210px;border:1.5px dashed var(--gm-border-strong);border-radius:var(--gm-radius-lg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;cursor:pointer;margin-bottom:32px;background:var(--gm-surface)"><span style="width:40px;height:40px;color:var(--gm-accent)">${I.plus}</span><b style="font-size:18px">New Project</b></div>`);
  p.appendChild(newCard);
  if(!DATA.projects.length){
    p.appendChild(el(`<div class="empty" style="padding:48px 24px"><div class="ei">${I.proj}</div><h4>No projects yet</h4><p>Start a project from the card above, or let Copilot build one from a use case.</p><div class="hint-cp">${I.spark} Projects show whether they were created manually or by Copilot</div></div>`));
    return;
  }
  const rows = DATA.projects.map(pr=>`<tr class="${isFresh(pr.name)?'fresh':''}">
      <td><span class="name-wrap">${originTag(pr.origin)}<span class="nm">${pr.name}</span></span></td>
      <td>${pr.desc}</td><td>${pr.created}</td>
      <td>${pr.expire==='Expired'?'<span class="st-red">Expired</span>':pr.expire}</td>
      <td><button class="switch ${pr.pub?'on':''}"></button></td>
      <td>${pr.status==='Expired'?'<span class="st-red">Expired</span>':'<span class="st-muted">'+pr.status+'</span>'}</td>
      <td><button class="iconbtn">${I.edit}</button><button class="iconbtn">${I.wrench}</button><button class="iconbtn">${I.eye}</button><button class="iconbtn">${I.link}</button><button class="iconbtn">${I.trash}</button></td>
    </tr>`).join('');
  p.appendChild(el(`<table class="dt"><thead><tr><th>Project Name</th><th>Description</th><th>Created Date</th><th>Days to expire</th><th>Publish</th><th>Link Status</th><th>Actions</th></tr></thead><tbody>${rows}</tbody></table>`));
}

/* empty state */
function emptyState(scope, icon){
  const label = {vad:'Value Accrual Drivers',data:'Data Points',tmpl:'Templates',proj:'Projects'}[scope];
  const wrap = el(`<div class="empty"><div class="ei">${icon}</div><h4>No ${label.toLowerCase()} yet</h4>
    <p>Create your first ${label.replace(/s$/,'').toLowerCase()} manually, or let Copilot generate it for you.</p>
    <div style="display:flex;gap:12px"></div>
    <div class="hint-cp" style="margin-top:18px">${I.spark} New records are tagged by how they were created</div></div>`);
  const cp = el(`<button class="btn btn-cp"><span style="width:18px;height:18px;display:inline-flex">${I.spark}</span> Create with Copilot</button>`);
  cp.onclick = ()=>openCopilot(scope);
  wrap.querySelector('div[style*="gap:12px"]').appendChild(cp);
  return wrap;
}

/* ==========================================================================
   THE CO-PILOT — a single, full-screen experience (Zapier-style).
   Launcher (bottom-right) expands into a full screen: left conversation
   column + right visual canvas where the pipeline builds as connected nodes.
   One Copilot, persona-aware. Everything runs here — the Sales request flow
   AND the manual "Create with Copilot" from library pages.
   ========================================================================== */

/* node metadata for the canvas (icon + accent per stage/type) */
const NODE_META = {
  intent:   {icon:I.bot,    tint:'ai'},
  kpis:     {icon:I.chart,  tint:'ai'},
  value:    {icon:I.vad,    tint:'vad'},
  template: {icon:I.tmpl,   tint:'tmpl'},
  builder:  {icon:I.screen, tint:'proj'},
  app:      {icon:I.check,  tint:'proj'},
};

function mountLauncher(){
  let launcher = $('#cpLauncher');
  if(!launcher){
    launcher = el(`<button id="cpLauncher" title="Co-Pilot"><span class="cpOrb-glow"></span>${I.spark}<span class="cpOrb-label">Copilot</span><span class="cp-note" id="cpNote"></span></button>`);
    launcher.onclick = ()=> openCopilot();
    document.body.appendChild(launcher);
  }
  refreshCpNote();
}

/* pending-approval badge on the launcher for the current persona */
function refreshCpNote(){
  const note = $('#cpNote'); if(!note) return;
  const pend = pendingForPersona();
  note.textContent = pend ? '1' : '';
  note.style.display = pend ? 'flex' : 'none';
}
function pendingForPersona(){
  const r = state.activeRequest;
  if(!r || !r.pending) return null;
  return r.pending.persona===state.persona ? r.pending : null;
}

/* inline chat button that switches persona in place — used on every handoff
   message so the flow is never a dead end waiting on a person to find the
   switcher themselves. */
function switchButton(personaKey){
  const b = el(`<button class="btn btn-cp-soft sm" style="margin-top:10px">${I.arrowr} Switch to ${PERSONAS[personaKey].short}</button>`);
  b.onclick = ()=>switchPersona(personaKey);
  return b;
}
/* inline chat button that jumps to a library page — used after Copilot adds
   something to a library, so people can see it land in place. */
function goToButton(scope){
  const label = {vad:'VAD Library',data:'Data Points',tmpl:'Template Library',proj:'Project Library'}[scope];
  const b = el(`<button class="btn btn-cp-soft sm" style="margin-top:10px">${I.arrowr} Go to ${label}</button>`);
  b.onclick = ()=>{ closeCopilot(); go(scope); };
  return b;
}

/* ---------------------------------------------------------------- open/close */
function openCopilot(mode){
  state.cpScreen = true;
  state.cpMode = mode || null;
  drawScreen(true);
}
function closeCopilot(){
  state.cpScreen = false;
  const scr = $('#cpScreen');
  const orb = $('#cpLauncher');
  if(scr){
    scr.classList.remove('in');
    setTimeout(()=>scr.remove(),340);
  }
  if(orb) orb.classList.remove('hidden');
  refreshCpNote();
}

function drawScreen(animateFrom){
  let scr = $('#cpScreen');
  if(!scr){
    scr = el(`<div class="cp-screen" id="cpScreen">
      <header class="cps-bar">
        <div class="cps-brand"><span class="cp-avatar lg">${I.spark}</span>
          <div><b>greenmath Copilot</b><span id="cpsSub"></span></div></div>
        <div class="cps-bar-r">
          <div class="cps-persona" id="cpsPersona" title="Switch persona (demo)">${I.people}<span id="cpsPersonaLabel">${PERSONAS[state.persona].short}</span>${I.chevd}</div>
          <button class="btn btn-cp-ghost sm" id="cpsClose">${I.close} Close</button>
        </div>
      </header>
      <div class="cps-body">
        <div class="cps-chat-col">
          <div class="cps-chat" id="cpChat"></div>
          <div class="cps-inputwrap"><input class="input cps-input" id="cpInput" placeholder="Message Copilot…"><button class="cp-send" id="cpSend">${I.send}</button></div>
        </div>
        <div class="cps-canvas" id="cpCanvas">
          <div class="cps-canvas-head"><b id="canvasTitle">Canvas</b><span class="cps-legend" id="canvasLegend"></span></div>
          <div class="cps-canvas-scroll" id="canvasScroll"><div class="cps-canvas-empty" id="canvasEmpty">The build appears here as Copilot works.</div></div>
        </div>
      </div>
    </div>`);
    document.body.appendChild(scr);
    scr.querySelector('#cpsClose').onclick = closeCopilot;
    scr.querySelector('#cpsPersona').onclick = togglePersonaMenu;

    // expand-from-launcher animation
    const orb = $('#cpLauncher');
    if(orb && animateFrom){
      const r = orb.getBoundingClientRect();
      scr.style.setProperty('--ox',(r.left+r.width/2)+'px');
      scr.style.setProperty('--oy',(r.top+r.height/2)+'px');
      orb.classList.add('hidden');
    }
    requestAnimationFrame(()=>scr.classList.add('in'));
  }
  // route to the correct flow
  const sub = $('#cpsSub');
  const chat = $('#cpChat');
  chat.innerHTML='';
  if(state.cpMode && CP_SCRIPT[state.cpMode]){ flowManualCreate(state.cpMode); return; }
  if(state.persona==='sales'){ flowSales(); return; }
  flowApprover();
}

/* ---------------------------------------------------------------- chat helpers */
function chatBubbles(){
  const body = $('#cpChat');
  const bot=(h)=>{const b=el(`<div class="cp-msg bot"><span class="cp-mini">${I.spark}</span><div class="cp-bubble">${h}</div></div>`);body.appendChild(b);body.scrollTop=body.scrollHeight;return b;};
  const me=(t)=>{body.appendChild(el(`<div class="cp-msg me"><div class="cp-bubble">${t}</div></div>`));body.scrollTop=body.scrollHeight;};
  const typing=(cb,ms=650)=>{const t=el(`<div class="cp-msg bot"><span class="cp-mini">${I.spark}</span><div class="cp-bubble cp-typing"><i></i><i></i><i></i></div></div>`);body.appendChild(t);body.scrollTop=body.scrollHeight;setTimeout(()=>{t.remove();cb();},ms);};
  const chips=(list,onPick)=>{const c=el('<div class="cp-chips"></div>');list.forEach(x=>{const b=el(`<button class="cp-chip">${x}</button>`);b.onclick=()=>onPick(x,c);c.appendChild(b);});return c;};
  return {body,bot,me,typing,chips};
}
function wireInput(me){
  const input = $('#cpInput'); if(!input) return;
  const send = ()=>{ if(!input.value.trim())return; me(input.value.trim()); input.value=''; };
  $('#cpSend').onclick = send;
  input.onkeydown = e=>{ if(e.key==='Enter') send(); };
}

/* ==========================================================================
   THE CANVAS — visual node graph (Zapier-style), built as stages complete
   ========================================================================== */
function canvasReset(title){
  $('#canvasTitle').textContent = title || 'Canvas';
  const scroll = $('#canvasScroll');
  scroll.innerHTML = '';
  $('#canvasLegend').innerHTML = '';
}
function canvasLegend(pairs){
  $('#canvasLegend').innerHTML = pairs.map(([c,l])=>`<i class="lg-${c}"></i>${l}`).join('');
}
/* add a node to the canvas; state = 'todo'|'active'|'done'|'gate' */
function canvasNode(id, label, sub, meta, st){
  const scroll = $('#canvasScroll');
  const empty = $('#canvasEmpty'); if(empty) empty.remove();
  // connector from previous node
  if(scroll.querySelector('.cnode')) scroll.appendChild(el(`<div class="cconn" data-for="${id}"></div>`));
  const node = el(`<div class="cnode ${st} tint-${meta.tint}" id="cn-${id}">
      <span class="cnode-ico">${meta.icon}</span>
      <div class="cnode-tx"><b>${label}</b><small>${sub}</small></div>
      <span class="cnode-state"></span>
    </div>`);
  scroll.appendChild(node);
  paintNodeState(node, st);
  scroll.scrollTop = scroll.scrollHeight;
  return node;
}
function paintNodeState(node, st){
  node.className = node.className.replace(/\b(todo|active|done|gate)\b/g,'').trim()+' '+st;
  const badge = node.querySelector('.cnode-state');
  if(st==='active') badge.innerHTML = '<span class="pspin"></span>';
  else if(st==='done') badge.innerHTML = I.check;
  else if(st==='gate') badge.innerHTML = `<span class="gate-tag">approval</span>`;
  else badge.innerHTML = '';
  // connector leading into this node turns solid when done/active
  const conn = document.querySelector(`.cconn[data-for="${node.id.replace('cn-','')}"]`);
  if(conn && (st==='done'||st==='active'||st==='gate')) conn.classList.add('lit');
}
function setNode(id, st){ const n=$('#cn-'+id); if(n) paintNodeState(n, st); }

/* ==========================================================================
   FLOW A — SALES: capture intent → "Send request" → pipeline builds on canvas
   ========================================================================== */
function flowSales(){
  $('#cpsSub').textContent = 'Sales · Start a value project';
  canvasReset('Value pipeline');
  canvasLegend([['ai','Discovery'],['vad','VADs'],['tmpl','Template'],['proj','App']]);
  const {bot,me,typing,chips} = chatBubbles();

  if(state.activeRequest){ rebuildCanvas(); showPipelineNote(); return; }

  const CAP = [
    {q:"Hi Admin. Tell me what you're about to negotiate and I'll take it from there. What product or initiative is this for?", chips:['Logistics optimisation','HVAC efficiency suite','Waste-to-value platform']},
    {q:"Who's the end customer (brand)?", chips:['Maersk','Acies Telecom','New customer…']},
    {q:"What outcome does the deal hinge on?", chips:['Cut fuel spend','Reduce energy cost','Carbon-tax avoidance']},
  ];
  const answers=[]; let step=-1;
  function ask(){
    step++;
    if(step<CAP.length){
      typing(()=>{ const s=CAP[step]; const b=bot(s.q);
        b.querySelector('.cp-bubble').appendChild(chips(s.chips,(v,c)=>{
          me(v);answers[step]=v;c.remove();
          // brand-new customer → grab the couple of details Experience Builder
          // needs to brand the app, instead of silently skipping past it
          if(step===1 && v==='New customer…') askNewCustomerDetails(); else ask();
        })); });
    } else {
      typing(()=>{
        bot("Here's what I understood — correct me before I send:");
        const extra = answers.brandName ? `<li><b>Branding</b> — ${answers.brandSetup}</li>` : '';
        const card = el(`<div class="cp-draft">
          <div class="cp-draft-h">${I.check} Request understood</div>
          <ul><li><b>Product</b> — ${answers[0]||'Logistics optimisation'}</li>
              <li><b>Brand</b> — ${answers.brandName || answers[1] || 'Maersk'}</li>${extra}
              <li><b>Use case</b> — ${answers[2]||'Cut fuel spend'}</li></ul>
          <div class="cp-draft-f"><button class="btn btn-cp-soft sm" id="capEdit">Edit</button>
            <button class="btn btn-cp sm" id="capSend">${I.send} Send request</button></div></div>`);
        $('#cpChat').appendChild(card); $('#cpChat').scrollTop=1e9;
        card.querySelector('#capEdit').onclick=()=>bot("Sure — tell me what to change.");
        card.querySelector('#capSend').onclick=()=>{
          state.activeRequest = {
            id:'PRJ-'+Math.floor(1000+Math.random()*9000),
            name:(answers.brandName||answers[1]||'Maersk')+' — '+(answers[2]||'Fuel spend'),
            product:answers[0]||'Logistics optimisation', brand:answers.brandName||answers[1]||'Maersk',
            brandName:answers.brandName||null, brandSetup:answers.brandSetup||null,
            useCase:answers[2]||'Cut fuel spend', stageIdx:0, pending:null
          };
          card.querySelector('.cp-draft-f').innerHTML=`<span class="cp-created">${I.check} Request sent · ${state.activeRequest.id}</span>`;
          typing(()=>{ bot(`Request <b>${state.activeRequest.id}</b> created. Watch it build on the canvas — I'll pull you back when the app is ready.`); startPipelineCanvas(); },700);
        };
      });
    }
  }
  /* extra branch: only runs when Sales picks "New customer…" — Experience
     Builder needs a company name and something to brand the app with,
     so ask for it here instead of leaving it blank until the build stage. */
  function askNewCustomerDetails(){
    typing(()=>{
      const b = bot("Since they're new to us, I'll need a couple of quick details so Experience Builder can brand the app correctly.");
      b.querySelector('.cp-bubble').appendChild(chips(['Sure, ask away','Skip for now'],(v,c)=>{
        me(v); c.remove();
        if(v==='Skip for now'){ answers.brandName=answers[1]; answers.brandSetup='Not provided — Experience Builder will use platform defaults'; ask(); return; }
        askCompanyName();
      }));
    });
  }
  function askCompanyName(){
    typing(()=>{
      const b = bot("What's the company's name?");
      b.querySelector('.cp-bubble').appendChild(chips(['Nordic Freight Co.','Meridian Manufacturing','Same as brand name above'],(v,c)=>{
        me(v); c.remove();
        answers.brandName = v==='Same as brand name above' ? answers[1] : v;
        askBrandAssets();
      }));
    });
  }
  function askBrandAssets(){
    typing(()=>{
      const b = bot("Do you have their logo or brand colours, or should Experience Builder start from platform defaults?");
      b.querySelector('.cp-bubble').appendChild(chips(['Use platform defaults','Match their website','I\u2019ll share assets later'],(v,c)=>{
        me(v); c.remove(); answers.brandSetup = v; ask();
      }));
    });
  }
  bot("Starting a new value project."); ask(); wireInput(me);
}

/* place the first node and begin advancing */
function startPipelineCanvas(){
  const r = state.activeRequest;
  canvasNode('intent','Intent', r.name, NODE_META.intent, 'done');
  r.stageIdx = 1;
  advancePipeline();
}

/* rebuild the whole canvas from current stageIdx (used when reopening) */
function rebuildCanvas(){
  const r = state.activeRequest;
  canvasReset('Value pipeline');
  canvasLegend([['ai','Discovery'],['vad','VADs'],['tmpl','Template'],['proj','App']]);
  STAGES.forEach((s,i)=>{
    let st = i<r.stageIdx?'done':(i===r.stageIdx? (s.approve?'gate':'active') :'todo');
    canvasNode(s.key, s.label, s.micro, NODE_META[s.key]||NODE_META.intent, st);
  });
}

function showPipelineNote(){
  const {bot} = chatBubbles();
  const r = state.activeRequest;
  if(r.pending){
    const who = PERSONAS[r.pending.persona].short;
    const msg = bot(`This request is waiting for approval at <b>${STAGES[r.stageIdx].label}</b>.`);
    msg.querySelector('.cp-bubble').appendChild(switchButton(r.pending.persona));
  } else if(r.stageIdx>=STAGES.length){
    bot(`This request is complete — the end-use app has been delivered.`);
  } else {
    bot(`Picking up where we left off.`); advancePipeline();
  }
}

/* drive stages; pause at approvals and mark the node as a gate */
function advancePipeline(){
  const r = state.activeRequest;
  const {bot} = chatBubbles();
  function tick(){
    if(r.stageIdx>=STAGES.length){ finishRequest(); return; }
    const stage = STAGES[r.stageIdx];
    // render/activate this node
    if(!$('#cn-'+stage.key)) canvasNode(stage.key, stage.label, stage.micro, NODE_META[stage.key]||NODE_META.intent, stage.approve?'gate':'active');
    else setNode(stage.key, stage.approve?'gate':'active');

    if(stage.approve){
      const map = {kpis:'products', vads:'products', website:'solutions'};
      r.pending = { type:stage.approve, persona:map[stage.approve] };
      const who = PERSONAS[r.pending.persona].short;
      const msg = bot(`Reached <b>${stage.label}</b> — this needs a human check. ${who} has been notified.`);
      msg.querySelector('.cp-bubble').appendChild(switchButton(r.pending.persona));
      refreshCpNote();
      return;
    }
    setTimeout(()=>{ commitStageYield(stage); setNode(stage.key,'done'); r.stageIdx++; tick(); }, 1050);
  }
  setTimeout(tick, 700);
}

/* commit a stage's artifacts to the libraries (AI-tagged) */
function commitStageYield(stage){
  if(stage.yields==='vad'){
    addRecord('vad',{name:'Reduced Fuel Spend from Route Optimisation', cat:'Operational Efficiency', dim:'Annual Fuel Savings ($)', unit:'US Dollar ($)', origin:'copilot'});
    addRecord('vad',{name:'Avoided Carbon Tax / Credit Revenue', cat:'Environmental Impact', dim:'Avoided Carbon Tax ($)', unit:'US Dollar ($)', origin:'copilot'});
    addRecord('data',{name:'Baseline Fuel Cost', type:'End-customer Input', kind:'NUMBER', origin:'copilot'});
    addRecord('data',{name:'Optimisation Rate', type:'Numeric Constant', kind:'NUMBER', origin:'copilot'});
  }
  if(stage.yields==='tmpl'){
    addRecord('tmpl',{name:'Logistics Value Story — Fuel', desc:'Copilot-assembled template ordering fuel-savings and carbon-avoidance VADs for logistics negotiations.', tags:['Logistics','Commercial','Fuel'], more:0, origin:'copilot'});
  }
  if(stage.yields==='proj'){
    addRecord('proj',{name:state.activeRequest.name, desc:state.activeRequest.product, created:'August 16, 2026', expire:'30', pub:true, status:'Delivered', origin:'copilot'});
  }
}

function finishRequest(){
  const {bot} = chatBubbles();
  const r = state.activeRequest;
  setNode('app','done');
  bot(`Your end-use app for <b>${r.name}</b> is built and delivered — it's in the Project Library, ready to run with the customer.`);
  const card = el(`<div class="cp-draft success">
    <div class="cp-draft-h">${I.check} End-use app delivered</div>
    <ul><li><b>Home · Input · Results</b> screens built</li><li>Branded to ${r.brandName||r.brand}${r.brandSetup?` <span class="st-muted" style="font-weight:400">(${r.brandSetup})</span>`:''}</li><li>Status — Delivered</li></ul>
    <div class="cp-draft-f"><button class="btn btn-cp-soft sm" id="frOpen">Open project</button>
      <button class="btn btn-cp sm" id="frNew">${I.spark} New request</button></div></div>`);
  $('#cpChat').appendChild(card); $('#cpChat').scrollTop=1e9;
  card.querySelector('#frOpen').onclick=()=>{ closeCopilot(); go('proj'); };
  card.querySelector('#frNew').onclick=()=>{ state.activeRequest=null; drawScreen(false); };
  refreshCpNote();
}

/* ==========================================================================
   FLOW B — PRODUCTS / SOLUTIONS: notification + neutral approval action card
   ========================================================================== */
function flowApprover(){
  const per = PERSONAS[state.persona];
  $('#cpsSub').textContent = per.short+' · Approvals';
  const {bot} = chatBubbles();

  // canvas shows the live pipeline for context (read-only for approvers)
  if(state.activeRequest){ rebuildCanvas(); } else { canvasReset('Canvas'); }

  const pend = pendingForPersona();
  if(!pend){
    bot(`Hi ${per.name.split(' ')[0]}. Nothing needs your approval right now. When a request reaches your stage, it shows up here as an action card and the matching node lights up on the canvas.`);
    return;
  }
  const a = APPROVALS[pend.type];
  // pulse the gate node
  const r = state.activeRequest;
  setNode(STAGES[r.stageIdx].key, 'gate');

  bot(`A request has reached <b>${STAGES[r.stageIdx].label}</b>.`);
  const card = el(`<div class="cp-action">
    <div class="cp-action-h">${I.spark} ${a.title}</div>
    <p>${a.line}</p>
    <div class="cp-review">${a.items.map(it=>`<label class="rev-row"><input type="checkbox" checked><span>${it}</span><span class="rev-badge">${a.kind}</span></label>`).join('')}</div>
    <div class="cp-action-f"><button class="btn btn-secondary sm" id="apChanges">Request changes</button>
      <button class="btn btn-cp sm" id="apApprove">${I.check} ${a.cta}</button></div></div>`);
  $('#cpChat').appendChild(card); $('#cpChat').scrollTop=1e9;
  card.querySelector('#apChanges').onclick=()=>bot(`Noted — tell me what to change and I'll send it back for revision.`);
  card.querySelector('#apApprove').onclick=()=>{
    card.querySelector('.cp-action-f').innerHTML=`<span class="cp-created">${I.check} Approved</span>`;
    const approvedStage = STAGES[r.stageIdx];
    commitStageYield(approvedStage);
    setNode(approvedStage.key,'done');
    r.pending=null; r.stageIdx++;
    refreshCpNote();
    const {bot:b2}=chatBubbles();
    const tail = r.stageIdx>=STAGES.length ? '.' : ' — I\'ll continue building.';
    const msg = b2(`Approved`+tail);
    if(approvedStage.yields) msg.querySelector('.cp-bubble').appendChild(goToButton(approvedStage.yields));
    setTimeout(()=>continueFromApproval(), 850);
  };
}

/* keep advancing after an approver approves, until next gate / finish */
function continueFromApproval(){
  const r = state.activeRequest; if(!r) return;
  const {bot} = chatBubbles();
  function tick(){
    if(r.stageIdx>=STAGES.length){ finishRequest(); return; }
    const stage = STAGES[r.stageIdx];
    if(!$('#cn-'+stage.key)) canvasNode(stage.key, stage.label, stage.micro, NODE_META[stage.key]||NODE_META.intent, stage.approve?'gate':'active');
    else setNode(stage.key, stage.approve?'gate':'active');

    if(stage.approve){
      const map = {kpis:'products', vads:'products', website:'solutions'};
      r.pending = { type:stage.approve, persona:map[stage.approve] };
      const who = PERSONAS[r.pending.persona].short;
      if(r.pending.persona===state.persona){ bot(`The next step is also yours.`); drawScreen(false); }
      else { const msg = bot(`Handed off to ${who} for the next approval.`); msg.querySelector('.cp-bubble').appendChild(switchButton(r.pending.persona)); }
      refreshCpNote();
      return;
    }
    setTimeout(()=>{ commitStageYield(stage); setNode(stage.key,'done'); r.stageIdx++; tick(); }, 1050);
  }
  setTimeout(tick, 400);
}

/* ==========================================================================
   FLOW C — MANUAL CREATE (guided) — also full-screen; canvas shows the
   single artifact assembling from its parts.
   ========================================================================== */
function flowManualCreate(scope){
  const s = CP_SCRIPT[scope];
  $('#cpsSub').textContent = PERSONAS[state.persona].short+' · '+s.title;
  const tintMap = {vad:'vad', data:'ai', tmpl:'tmpl', proj:'proj'};
  canvasReset(s.title);
  canvasLegend([[tintMap[scope],{vad:'VAD',data:'Data point',tmpl:'Template',proj:'Project'}[scope]]]);
  // root node
  canvasNode('root', {vad:'New VAD',data:'New Data Point',tmpl:'New Template',proj:'New Project'}[scope], 'Assembling from your answers', NODE_META[{vad:'value',data:'kpis',tmpl:'template',proj:'builder'}[scope]], 'active');

  const {bot,me,typing,chips} = chatBubbles();
  let step=-1;
  function ask(){
    step++;
    if(step<s.steps.length){
      typing(()=>{ const st=s.steps[step]; const b=bot(st.q);
        b.querySelector('.cp-bubble').appendChild(chips(st.chips,(v,c)=>{
          me(v); c.remove();
          // each answer drops a child node onto the canvas
          canvasNode('part'+step, v, s.steps[step].q.replace(/\?$/,''), NODE_META.intent, 'done');
          ask();
        }));
      });
    } else {
      setNode('root','gate');
      typing(()=>{
        bot(s.done);
        const card = el(`<div class="cp-draft"><div class="cp-draft-h">${I.check} Draft ready</div>
          <ul>${s.summary.map(x=>`<li>${x}</li>`).join('')}</ul>
          <div class="cp-draft-f"><button class="btn btn-cp-soft sm" id="mcRefine">Refine</button><button class="btn btn-cp sm" id="mcCreate">${s.cta}</button></div></div>`);
        $('#cpChat').appendChild(card); $('#cpChat').scrollTop=1e9;
        card.querySelector('#mcCreate').onclick=()=>{
          card.querySelector('.cp-draft-f').innerHTML=`<span class="cp-created">${I.check} Added to library</span>`;
          setNode('root','done');
          addRecord(scope, buildRecordFor(scope));
          const msg = bot(`Added to your library, tagged as Copilot-created. You can keep chatting here, or jump straight to it.`);
          msg.querySelector('.cp-bubble').appendChild(goToButton(scope));
        };
        card.querySelector('#mcRefine').onclick=()=>{ setNode('root','active'); bot(`Sure — tell me what to adjust.`); };
      });
    }
  }
  bot(s.intro); ask(); wireInput(me);
}

/* ------------------------------------------------------------------ boot */
if(window.__DEBUG){ window.DATA=DATA; window.state=state; window.STAGES=STAGES; }
renderShell();
