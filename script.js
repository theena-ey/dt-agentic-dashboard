/* =================== TOWER DATA =================== */
const TOWERS = [
  { id:1, cat:'compliance', type:'Returns', title:'GSTR 1 — Outward Supplies', cur:8, ag:6, hitl:2, ben:75,
    agentSteps:['Sales Register validation: customer status, tax rate, HSN, POS','Reconciliation of E-invoice and sales register for IRN generation','Classification: Taxable, B2B/B2C, Exempt, Zero-rated SEZ/Export','Reconciliation: Sales Register vs Income GL & Trial Balance','Outward liability vs Payable GL','Invoice series prep · Advance received/adjusted/refund working','API push of final data to ASP'],
    hitlSteps:['Review AI Agent classification — decide if changes required','Review reconciliation discrepancies','Draft return review and file on GSTIN portal via DSC'],
    hotlSteps:['Review of GL reconciliation backup','Manual adjustments via upload functionality','Coordination with O2C & BU F&A for rectification in SAP'] },
  { id:2, cat:'compliance', type:'Returns', title:'GSTR 3B — Inward Supplies', cur:19, ag:13, hitl:6, ben:68,
    agentSteps:['Classification of transactions: Import of Goods/Services, RCM, Domestic Credit/ISD','ITC eligibility & validation, bifurcation of Direct and Common','ITC Register sanctity check (Contra/Reversal)','Reversal: Rule 37 (180 Days), Rule 42, 43, 37A','GL Reconciliation: ITC receivable GL with ITC register','Table 4 as per Circular 170','Final GSTR 3B output & Rule 86B compliance'],
    hitlSteps:['Review and decide if changes required per Reconciliation','Review output file and decide changes','Draft Return review and file on GSTIN portal via DSC'],
    hotlSteps:['Change in SAP','Fund requirement for GST Payment','Challan approval on Bank site'] },
  { id:3, cat:'compliance', type:'Returns', title:'GSTR 6 — ISD Return', cur:6, ag:4, hitl:2, ben:67,
    agentSteps:['Match ISD Receivable GL with ITC Register and provide reason for variances','Identification of eligible and ineligible credits','Additional Recon analysis of ISD Credit Register with GSTR-6A','Generate final GSTR 6 return & distribution invoices','Auto vendor mail for rectification if required'],
    hitlSteps:['Review reconciliation and determine if rectification required','Upload changes on Agentic AI and generate revised output','Team to validate & review final output'],
    hotlSteps:['Change in ERP','Posting of accounting entries for distribution of ITC'] },
  { id:4, cat:'compliance', type:'Returns', title:'GSTR 9 / 9C — Annual Return', cur:12, ag:8, hitl:4, ben:67,
    agentSteps:['Outward Reconciliation (Table 4 & 5): Segregate Taxable, Exempt, Nil, Zero-rated','GSTR 1 vs GSTR 3B reconciliation','Inward Reconciliation (Table 6, 7 & 8): Bifurcation of ITC & RCM','Rate-wise, HSN-level bifurcation (17 & 18)','Tax Paid & Payable, Refund/Demand, Composition, Late Fees','GSTR 9 & 9C Output in prescribed format'],
    hitlSteps:['Review reconciliations, GSTR 9 & 9C output','Upload changes and generate revised output','Check if additional payment required','Draft Return review and file via DSC'],
    hotlSteps:['Change in ERP','BU/GCC to approve the payment'] },
  { id:5, cat:'compliance', type:'Reconciliation', title:'GSTR 2B Reconciliation', cur:10, ag:7, hitl:3, ben:70,
    agentSteps:['Validate PO and Non-PO: bifurcation of taxable/non-taxable/RCM','Update missing details (GSTINs, PO text, etc.)','Extract GSTR 2B reconciliation from ASP to EDL','Invoice-level reconciliation: Booking pending, GSTR 2B pending, GSTR 3B filing pending','Identify Short/Excess tax mismatches, GSTIN mismatches','Final GSTR 2B reconciliation file with Annexures'],
    hitlSteps:['Review validated PO and Non-PO for correct data flow in ASP','Review AI generated output & GSTR 2B reconciliation report','Upload changes to AI'],
    hotlSteps:['Rectification in SAP','Review and take action on pending items','Finalisation of Hold for Non-Compliant vendors'] },
  { id:6, cat:'compliance', type:'Reconciliation', title:'GST TDS / TCS Reconciliation', cur:3, ag:2, hitl:1, ben:67,
    agentSteps:['Invoice-level reconciliation of GST TDS receivable data as per GL vs GSTN portal','Mapping of TDN against GSTIN/TAN at master level','Reconciliation Action: Not in SAP / Not at GSTN / TDS credit mismatch','Exact Match processing'],
    hitlSteps:['Review AI reconciliation and decide if changes required','Take action on GSTN portal for acceptance of GST TDS credit','Verify GST TDS credit in cash ledger and post entries in SAP'],
    hotlSteps:['Action on pending points & confirmation','Filing of refund for accumulated ITC companies'] },
  { id:7, cat:'compliance', type:'Reconciliation', title:'E-Way Bill Reconciliation', cur:3, ag:2, hitl:1, ben:67,
    agentSteps:['Reconciliation of Sales Register with E-way Bill data','Reconciliation Action: Sales – No E-way bill / E-way Bill – Not in Sales / Value mismatches','Updated reconciliation post user action'],
    hitlSteps:['Review AI reconciliation and decide if changes required','Review comments/documents and take actions'],
    hotlSteps:['Action/Remarks on pending transactions','MOM and closure for open transactions'] },
  { id:8, cat:'compliance', type:'Returns', title:'GST Refunds', cur:3, ag:1, hitl:2, ben:33,
    agentSteps:['Reconciliation of extracted data with filed returns','Classification into Import of Goods/Services, RCM','Rule 89 eligibility validation','Draft RFD-01 & Utility Preparation','Tracking of refund status, notices and payment'],
    hitlSteps:['FOB Value Mapping & CAPEX Validation','Shipping Bill & EGM Data Maintenance','Review final draft and file on portal via DSC'],
    hotlSteps:['Categorisation of Transaction (Capex/Inverted Purchase/Input/FOB)','Grounds of Refund & Statement of Facts'] },
  { id:9, cat:'litigation', type:'Litigation', title:'Notice & Litigation Management', cur:8, ag:3, hitl:5, ben:38,
    agentSteps:['Tracking of receipt of communication/Notice from GST Dept','Analysis of data ask/points raised in notice','Classification: Data driven vs Factual driven observations','Extract relevant data from database (2A/2B, PO, Sales, GL, etc.)','Draft response/submission preparation','Notice/litigation tracker with due dates and alerts'],
    hitlSteps:['Review analysis/classification and make changes','Review draft response and data','Upload changes on Agentic Platform','Document-level submission (invoices, agreements)','Final draft reply for submission on GST Portal'],
    hotlSteps:['CATO/BU team to review'] },
  { id:10, cat:'litigation', type:'Litigation', title:'GST Audit & Assessment', cur:16, ag:7, hitl:9, ben:44,
    agentSteps:['Extraction of requirements/observations from notice','Classification into data driven and fact driven observations','Data extraction: GSTR-1, 3B, 2B, Trial Balance, Sales/ITC Register','Inter-reconciliations of returns (GSTR 1, 3B, 9/9C, ITC, E-invoice/E-way Bill)','Draft reply along with supporting annexures'],
    hitlSteps:['Review analysis and classification of points','Document-level submission (Invoices, Statements, Ledgers)','Review and validate data and replies','Stakeholder coordination, site visits, hearings','Submission of Final reply at GSTIN Portal via DSC'],
    hotlSteps:['BU to arrange agreements','CATO to review submissions','Receipt of final order and payment/litigation decision'] },
  { id:11, cat:'governance', type:'Governance', title:'MIS & Governance', cur:6, ag:3, hitl:3, ben:50,
    agentSteps:['Compliance Calendar and Due Date tracking','Payment tracker','Accumulated ITC MIS','E-way Bill MIS & GST Audit Status','GSTR 2B reconciliation summary & Top vendors','Refund Tracker & Unpaid vendor tracking','Vertical level BU governance deck'],
    hitlSteps:['Review AI Agent MIS and Dashboard','Circulate to respective stakeholders','Vertical level review of AI output'],
    hotlSteps:['Action/decision on MIS data','Action/decision on vertical specific data'] },
];

const NOT_COVERED = {
  title:'Excluded from the Agentic Framework',
  tagline:'Process Tower 12 · Not Covered',
  cur:7,
  intro:'These processes sit outside the current agentic scope. They are low-frequency, highly manual, jurisdiction-specific or legacy matters — planned for onboarding in a subsequent phase.',
  manual:[
    'Registration — PAN, Aadhaar, lease documentation, portal applications, departmental queries, amendments',
    'GSTR 8 (TCS) & ITC-04 (Job workers return)',
    'Overseas entity compliance — Australia & Dubai VAT return filing and payments',
    'Cancellation of Registration & Final Return (GSTR 10)',
    'Pre-GST Compliance — Commercial Tax & Excise returns, legacy litigation',
    'Ad hoc matters — M&A, change in law, judicial pronouncements, group guideline updates',
    'Pre-Agentic era compliances — Notice management & audit assessment up to FY 26'
  ],
  why:[
    'Low-frequency, event-driven tasks where ROI on automation is limited',
    'Overseas jurisdictions with distinct regulatory systems outside the Indian GST scope',
    'Legacy pre-GST matters',
    'Pre-agentic-era notice & audit cycles (up to FY 26) continue on the existing operating model'
  ]
};

const ROADMAP = {
  1: [
    { n:'01', win:'1 JUN 2026 → 31 DEC 2026 · 7 MONTHS', title:'Core Compliance Rollout',
      copy:'We pick one process at a time, perfect it on one server, then roll it out to all 14 servers in parallel before moving to the next.',
      items:[ ['30 JUN 2026','GSTR 3B Inward Supplies'],['31 AUG 2026','GSTR 1 Outward Supplies'],['31 OCT 2026','GSTR 2B Reco · ITC'],['31 DEC 2026','GSTR 6 · TDS · E-Way Bill'] ], servers:14 },
    { n:'02', win:'1 JAN 2027 → 31 MAR 2027 · 3 MONTHS', title:'Litigation, Audit & Refunds',
      copy:'With routine compliance running, focus shifts to higher-judgement processes — notice management, audit response and refund workflows — each rolled out across all 14 servers.',
      items:[ ['PT 09','Notice & Litigation Management'],['PT 10','GST Audit & Assessment'],['PT 08','GST Refunds'] ], servers:14 },
    { n:'03', win:'1 APR 2027 → 31 MAY 2027 · 2 MONTHS', title:'Annual Return · Northstar Achieved',
      copy:'The annual return closes the loop. Once GSTR 9/9C is under the agentic mesh across all 14 servers, every process in scope is live — the Northstar.',
      items:[ ['PT 04','GSTR 9 / 9C · Annual Return'],['PT 11','Governance & MIS'],['★','All 14 servers · Northstar reached'] ], servers:14 },
  ],
  2: [
    { n:'01', win:'1 JUN 2026 → 30 SEP 2026 · 4 MONTHS', title:'Pilot Servers End-to-End',
      copy:'A small cohort of servers goes fully agentic across every in-scope process before scaling sideways.',
      items:[ ['Servers 1–4','All compliance processes live'],['Servers 1–4','Notice + Audit beta'],['Servers 1–4','Governance baseline'] ], servers:4 },
    { n:'02', win:'1 OCT 2026 → 28 FEB 2027 · 5 MONTHS', title:'Wave Rollout Across the Estate',
      copy:'Successive waves replicate the proven server template across the remaining estate.',
      items:[ ['Wave A','Servers 5–9 end-to-end'],['Wave B','Servers 10–14 end-to-end'],['Cross-wave','Hardening & exception tuning'] ], servers:9 },
    { n:'03', win:'1 MAR 2027 → 31 MAY 2027 · 3 MONTHS', title:'Stabilise · Optimise · Northstar',
      copy:'Final stabilisation across all 14 servers with optimisation cycles and the annual return live everywhere.',
      items:[ ['Optimisation','Latency, accuracy, cost'],['PT 04','GSTR 9 / 9C across estate'],['★','All 14 servers · Northstar reached'] ], servers:14 },
  ]
};

/* =================== TOWER RENDER =================== */
const towersGrid = document.getElementById('towersGrid');
function renderTowers(filter='all'){
  towersGrid.innerHTML = '';
  TOWERS.filter(t => filter==='all' || t.cat===filter).forEach((t,i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'tower';
    el.dataset.cat = t.cat;
    el.style.animationDelay = (i*0.04)+'s';
    el.innerHTML = `
      <div class="tower-num">PROCESS TOWER ${t.id}</div>
      <span class="tower-arrow">↗</span>
      <h4>${t.title}</h4>
      <div class="tower-stats">
        <div><span>Current</span><b>${t.cur}</b></div>
        <div><span>Agentic</span><b>${t.ag}</b></div>
        <div><span>HITL</span><b>${t.hitl}</b></div>
        <div><span>FTE Benefit</span><b class="b-benefit">${t.ben}%</b></div>
      </div>
      <div class="tower-prog"><i style="width:${t.ben}%"></i></div>`;
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left)+'px');
      el.style.setProperty('--my', (e.clientY - r.top)+'px');
    });
    el.addEventListener('click', e => { spawnRipple(e, el); openTowerModal(t.id); });
    towersGrid.appendChild(el);
  });
}
renderTowers();
document.querySelectorAll('[data-filter]').forEach(b=>{
  b.addEventListener('click', ()=>{
    document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    renderTowers(b.dataset.filter);
  });
});

/* =================== ROADMAP RENDER =================== */
const tlEl = document.getElementById('timeline');
function renderRoadmap(approach=1){
  tlEl.innerHTML = '';
  ROADMAP[approach].forEach((c,i)=>{
    const card = document.createElement('div');
    card.className = 'tl-card';
    card.style.animationDelay = (i*0.08)+'s';
    let dots = '';
    for(let s=1;s<=14;s++) dots += `<i class="${s<=c.servers?'on':''}">${String(s).padStart(2,'0')}</i>`;
    card.innerHTML = `
      <span class="tl-num">${c.n}</span>
      <h3>${c.title}</h3>
      <div class="tl-window">${c.win}</div>
      <p>${c.copy}</p>
      <ul class="tl-list">${c.items.map(([k,v])=>`<li><b>${v}</b><span>${k}</span></li>`).join('')}</ul>
      <div class="servers" title="${c.servers}/14 servers">${dots}</div>`;
    tlEl.appendChild(card);
  });
}
renderRoadmap(1);
document.querySelectorAll('[data-approach]').forEach(b=>{
  b.addEventListener('click', ()=>{
    document.querySelectorAll('[data-approach]').forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    renderRoadmap(+b.dataset.approach);
  });
});

/* =================== MODAL =================== */
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

function openModal(html){
  modalBody.innerHTML = html;
  modalBody.scrollTop = 0;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if(e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

function openTowerModal(id){
  const t = TOWERS.find(x=>x.id===id);
  if(!t) return;
  const html = `
    <div class="m-head">
      <div class="m-tag">Process Tower ${t.id}</div>
      <h2>${t.title}</h2>
      <span class="m-cat">${t.type}</span>
    </div>
    <div class="m-stats">
      <div class="m-stat"><span>Current FTE</span><b>${t.cur}</b></div>
      <div class="m-stat green"><span>Agentic Saved</span><b>${t.ag}</b></div>
      <div class="m-stat blue"><span>HITL Retained</span><b>${t.hitl}</b></div>
    </div>

    <div class="m-section-title agent">AI Agent · Activities Performed</div>
    <ul class="m-list">${t.agentSteps.map(s=>`<li>${s}</li>`).join('')}</ul>

    <div class="m-roles">
      <div class="m-role agent"><span>IDT AI Agent</span><h5>Autonomous Execution</h5><p>Data extraction, classification, reconciliation and draft generation — without human intervention.</p></div>
      <div class="m-role hitl"><span>ABEX — HITL</span><h5>Active Approvers</h5><p>Review AI Agent output — decide if changes required. Review reconciliation discrepancies.</p></div>
      <div class="m-role hotl"><span>GCC / BU — HOTL</span><h5>Strategic Oversight</h5><p>${t.hotlSteps[0] || 'Exception-based monitoring and approval.'}</p></div>
    </div>

    <div class="m-section-title hitl">HITL · Review Steps</div>
    <ul class="m-list hitl">${t.hitlSteps.map(s=>`<li>${s}</li>`).join('')}</ul>

    <div class="m-section-title hotl">HOTL · Strategic Oversight</div>
    <ul class="m-list hotl">${t.hotlSteps.map(s=>`<li>${s}</li>`).join('')}</ul>

    <div class="m-note"><strong style="color:var(--accent)">FTE Benefit · ${t.ben}%</strong> — ${t.ag} of ${t.cur} FTEs liberated by AI agents; ${t.hitl} retained for review &amp; approval.</div>
  `;
  openModal(html);
}

function openNotCoveredModal(){
  const n = NOT_COVERED;
  const html = `
    <div class="m-head">
      <div class="m-tag danger">${n.tagline}</div>
      <h2>${n.title}</h2>
      <span class="m-cat danger">Manual · ${n.cur} FTE</span>
    </div>
    <div class="m-stats">
      <div class="m-stat"><span>Current FTE</span><b style="color:var(--bad)">${n.cur}</b></div>
      <div class="m-stat dim"><span>Agentic</span><b>0</b></div>
      <div class="m-stat dim"><span>Automation</span><b>0%</b></div>
    </div>
    <p class="muted" style="font-size:14px;line-height:1.7;margin:0 0 16px">${n.intro}</p>

    <div class="m-section-title hitl">Activities currently handled manually</div>
    <ul class="m-list hitl">${n.manual.map(s=>`<li>${s}</li>`).join('')}</ul>

    <div class="m-section-title danger">Why these are excluded today</div>
    <ul class="m-list danger">${n.why.map(s=>`<li>${s}</li>`).join('')}</ul>
  `;
  openModal(html);
}

document.getElementById('notCoveredBtn').addEventListener('click', e=>{
  spawnRipple(e, e.currentTarget);
  openNotCoveredModal();
});

/* =================== AGENT MESH (Orchestrator → Domain → Workers → Tools) =================== */
const stage = document.getElementById('meshStage');
const meshHint = document.getElementById('meshHint');
const meshSvg = document.getElementById('meshEdges');
const SVG_NS = 'http://www.w3.org/2000/svg';
const orchNode = stage.querySelector('[data-node="orch"]');
const compNode = stage.querySelector('[data-node="compliance"]');
const litNode  = stage.querySelector('[data-node="litigation"]');
const rowL1 = stage.querySelector('.mesh-row[data-level="1"]');
const rowL2 = stage.querySelector('.mesh-row[data-level="2"]');
const rowL3 = stage.querySelector('.mesh-row[data-level="3"]');
const compBranch = stage.querySelector('.mesh-branch[data-parent="compliance"]');
const litBranch  = stage.querySelector('.mesh-branch[data-parent="litigation"]');
const toolNode   = stage.querySelector('.mnode.tool');

function setOpen(node, open){
  node.classList.toggle('open', open);
  node.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function updateMesh(){
  const orchOpen = orchNode.classList.contains('open');
  const compOpen = compNode.classList.contains('open');
  const litOpen  = litNode.classList.contains('open');

  rowL1.classList.toggle('hidden', !orchOpen);

  if(!orchOpen){
    setOpen(compNode,false); setOpen(litNode,false);
  }
  const anyDomain = compNode.classList.contains('open') || litNode.classList.contains('open');
  rowL2.classList.toggle('hidden', !orchOpen || !anyDomain);

  compBranch.classList.toggle('collapsed', !compNode.classList.contains('open'));
  litBranch.classList.toggle('collapsed',  !litNode.classList.contains('open'));

  rowL3.classList.toggle('hidden', !orchOpen || !anyDomain);

  if(!orchOpen){
    meshHint.innerHTML = '<span>▾ Click the Orchestrator to reveal the agentic layer ↓</span>';
    meshHint.classList.remove('hide');
  } else if(!compNode.classList.contains('open') && !litNode.classList.contains('open')){
    meshHint.innerHTML = '<span>▾ Click a Domain Router to see its specialist agents ↓</span>';
    meshHint.classList.remove('hide');
  } else {
    meshHint.classList.add('hide');
  }

  setTimeout(drawEdges, 60);
  setTimeout(drawEdges, 480);
}

function drawEdges(){
  meshSvg.innerHTML = '';
  const box = stage.getBoundingClientRect();
  meshSvg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);

  function edge(from, to, color){
    if(!from || !to) return;
    const f = from.getBoundingClientRect();
    const t = to.getBoundingClientRect();
    const x1 = f.left + f.width/2 - box.left;
    const y1 = f.bottom - box.top;
    const x2 = t.left + t.width/2 - box.left;
    const y2 = t.top - box.top;
    if(y2 < y1) return;
    const my = (y1 + y2) / 2;
    const path = document.createElementNS(SVG_NS,'path');
    path.setAttribute('d', `M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${y2}`);
    path.setAttribute('stroke', color);
    path.setAttribute('stroke-width','1.4');
    path.setAttribute('fill','none');
    path.setAttribute('opacity','.55');
    path.setAttribute('stroke-linecap','round');
    meshSvg.appendChild(path);
    const dot = document.createElementNS(SVG_NS,'circle');
    dot.setAttribute('cx', x2); dot.setAttribute('cy', y2);
    dot.setAttribute('r', '3'); dot.setAttribute('fill', color);
    meshSvg.appendChild(dot);
  }

  if(orchNode.classList.contains('open') && !rowL1.classList.contains('hidden')){
    edge(orchNode, compNode, '#ffe600');
    edge(orchNode, litNode,  '#b794ff');
  }
  if(compNode.classList.contains('open')){
    compBranch.querySelectorAll('.mnode.worker').forEach(w => edge(compNode, w, '#ffe600'));
  }
  if(litNode.classList.contains('open')){
    litBranch.querySelectorAll('.mnode.worker').forEach(w => edge(litNode, w, '#b794ff'));
  }
  if(!rowL3.classList.contains('hidden') && toolNode){
    stage.querySelectorAll('.mesh-branch:not(.collapsed) .mnode.worker').forEach(w => {
      const color = w.dataset.group === 'litigation' ? '#b794ff' : '#ffe600';
      edge(w, toolNode, color);
    });
  }
}

[orchNode, compNode, litNode].forEach(n=>{
  n.addEventListener('click', e=>{
    spawnRipple(e, n);
    setOpen(n, !n.classList.contains('open'));
    updateMesh();
  });
});

window.addEventListener('resize', drawEdges);
let scrollDrawTimer;
window.addEventListener('scroll', ()=>{
  clearTimeout(scrollDrawTimer);
  scrollDrawTimer = setTimeout(drawEdges, 80);
}, { passive:true });
setTimeout(drawEdges, 300);
setTimeout(drawEdges, 900);

/* =================== ROI =================== */
const fmtCr = v => '₹ ' + v.toFixed(2) + ' Cr';
const ids = ['Fte','Cost','Plat','Run'];
const inputs = {}, outputs = {};
ids.forEach(k => { inputs[k] = document.getElementById('i'+k); outputs[k] = document.getElementById('o'+k); });
function recalc(){
  const fte = +inputs.Fte.value, cost = +inputs.Cost.value, plat = +inputs.Plat.value, run = +inputs.Run.value;
  outputs.Fte.value = fte; outputs.Cost.value = cost; outputs.Plat.value = plat; outputs.Run.value = run;
  const gross = (fte * cost) / 100;
  const net = gross - run;
  const payback = net > 0 ? (plat/net)*12 : Infinity;
  const roi3 = plat > 0 ? ((net*3 - plat)/plat)*100 : 0;
  document.getElementById('kGross').textContent = fmtCr(gross);
  document.getElementById('kLess').textContent  = fmtCr(run);
  document.getElementById('kNet').textContent   = fmtCr(net);
  document.getElementById('kPay').textContent   = isFinite(payback) ? payback.toFixed(1) + ' months' : '∞ months';
  document.getElementById('kRoi').textContent   = roi3.toFixed(0) + '%';
}
Object.values(inputs).forEach(i => i.addEventListener('input', recalc));
recalc();

/* =================== REVEAL + COUNTERS + BARS =================== */
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
}, { threshold:.12 });
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const counterIO = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    const dur = 1200; const start = performance.now();
    const tick = now =>{
      const p = Math.min((now-start)/dur, 1);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = Math.round(target*eased);
      if(p<1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterIO.unobserve(el);
  });
}, { threshold:.4 });
document.querySelectorAll('[data-count]').forEach(el=>counterIO.observe(el));

const barIO = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    e.target.style.width = e.target.dataset.pct + '%';
    barIO.unobserve(e.target);
  });
}, { threshold:.4 });
document.querySelectorAll('.bar-fill').forEach(el=>barIO.observe(el));

/* =================== NAV PROGRESS + ACTIVE LINK =================== */
const progress = document.getElementById('navProgress');
const navLinks = document.querySelectorAll('.nav-link');
const sections = [...navLinks].map(a => document.querySelector(a.getAttribute('href')));
window.addEventListener('scroll', ()=>{
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  progress.style.width = pct + '%';
  const y = window.scrollY + 140;
  let idx = 0;
  sections.forEach((s,i)=>{ if(s && s.offsetTop <= y) idx = i; });
  navLinks.forEach((a,i)=>a.classList.toggle('active', i===idx));
}, { passive:true });

/* =================== RIPPLE =================== */
function spawnRipple(e, el){
  const r = el.getBoundingClientRect();
  const size = Math.max(r.width, r.height);
  const x = (e.clientX || (r.left + r.width/2)) - r.left - size/2;
  const y = (e.clientY || (r.top  + r.height/2)) - r.top  - size/2;
  const span = document.createElement('span');
  span.className = 'ripple';
  span.style.width = span.style.height = size + 'px';
  span.style.left = x + 'px'; span.style.top = y + 'px';
  el.appendChild(span);
  setTimeout(()=>span.remove(), 700);
}
// global ripple on chips & ghosts & cta
document.querySelectorAll('.chip, .ghost, .cta').forEach(el=>{
  el.addEventListener('click', e=>spawnRipple(e, el));
});
